import type { PluginInfo } from '../types.js'
import { env } from 'node:process'
import { ofetch } from 'ofetch'
import { getRelease } from '../utils/github.js'

type FetchCommits = (url: string) => Promise<{ commit?: { committer?: { date?: string } } }[]>
type FetchLastModified = (url: string) => Promise<string | null>
type FindRelease = (owner: string, repo: string, tag: string) => Promise<{ assets: { name: string, updated_at: string }[] } | undefined>

/** Correct external shadow dates only after every Gitee file date has resolved. */
export async function refreshGiteeReleaseDates(plugins: Pick<PluginInfo, 'releases'>[], getDate: (url: string) => Promise<string> = getCustomReleaseDate): Promise<void> {
  const releases = plugins.flatMap(plugin => plugin.releases)
    .filter(release => release.xpiDownloadUrl?.github?.startsWith('https://gitee.com/'))
  const urls = [
    ...new Set(releases.map(release => release.xpiDownloadUrl.github)),
  ]
  const dates = new Map(await Promise.all(urls.map(async url => [url, await getDate(url)] as const)))
  for (const release of releases)
    release.releaseDate = dates.get(release.xpiDownloadUrl.github)!
}

/** Resolve the downloaded file's update time, never the collection time. */
export async function getCustomReleaseDate(
  downloadUrl: string,
  fetchCommits: FetchCommits = url => ofetch(url, {
    timeout: 60000,
    retry: 2,
    headers: new URL(url).hostname === 'api.github.com' && env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` }
      : undefined,
  }),
  findRelease: FindRelease = getRelease,
  fetchLastModified: FetchLastModified = async url => (await ofetch.raw(url, { method: 'HEAD', timeout: 60000, retry: 2 })).headers.get('last-modified'),
): Promise<string> {
  const url = new URL(downloadUrl)
  const gitee = url.pathname.match(/^\/([^/]+)\/([^/]+)\/raw\/([^/]+)\/(.+)$/)
  const github = url.pathname.match(/^\/([^/]+)\/([^/]+)\/releases\/(?:download\/([^/]+)|latest\/download)\/([^/]+)$/)
  let date: string | undefined

  if (url.hostname === 'gitee.com' && gitee) {
    const [, owner, repo, ref, file] = gitee
    const endpoint = new URL(`https://gitee.com/api/v5/repos/${owner}/${repo}/commits`)
    endpoint.searchParams.set('sha', decodeURIComponent(ref))
    endpoint.searchParams.set('path', decodeURIComponent(file))
    endpoint.searchParams.set('per_page', '1')
    const commits = await fetchCommits(endpoint.href)
    date = commits[0]?.commit?.committer?.date
  }
  else if (url.hostname === 'raw.githubusercontent.com') {
    const [, owner, repo, ref, ...segments] = url.pathname.split('/')
    if (!owner || !repo || !ref || !segments.length)
      throw new Error(`Unsupported custom release date source: ${downloadUrl}`)
    const endpoint = new URL(`https://api.github.com/repos/${owner}/${repo}/commits`)
    endpoint.searchParams.set('sha', decodeURIComponent(ref))
    endpoint.searchParams.set('path', decodeURIComponent(segments.join('/')))
    endpoint.searchParams.set('per_page', '1')
    const commits = await fetchCommits(endpoint.href)
    date = commits[0]?.commit?.committer?.date
  }
  else if (url.hostname === 'github.com' && github) {
    const [, owner, repo, tag, file] = github
    const release = await findRelease(decodeURIComponent(owner), decodeURIComponent(repo), tag
      ? decodeURIComponent(tag)
      : 'latest')
    date = release?.assets.find(asset => asset.name === decodeURIComponent(file))?.updated_at
  }
  else if (url.protocol === 'https:') {
    date = await fetchLastModified(downloadUrl) ?? undefined
  }
  else {
    throw new Error(`Unsupported custom release date source: ${downloadUrl}`)
  }

  if (!date || !Number.isFinite(Date.parse(date)))
    throw new Error(`Custom release update time unavailable: ${downloadUrl}`)
  return new Date(date).toISOString()
}
