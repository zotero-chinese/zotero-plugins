import type { BlacklistEntry } from '../blacklist.js'
import { pluginBlacklist } from '../blacklist.js'

export interface RepositoryIdentity {
  repo: string
  aliases?: string[]
}

interface ReleaseIdentity {
  tagName?: string
  xpiVersion?: string
  customLink?: string
  xpiDownloadUrl?: Record<string, string>
}

const withdrawnVersions = new Map([
  [
    '54yyyu/zotero-mcp',
    ['0.18.1', '0.18.2'],
  ], // Incident tracked in 54yyyu/zotero-mcp#955.
  [
    'mistmoon1004/zotero-bilingual-reflow',
    ['1.1.0'],
  ], // Unsafe HTML rendering in submission #565.
])

export function isWithdrawnStoreRelease(plugin: RepositoryIdentity, release: ReleaseIdentity): boolean {
  const names = [
    plugin.repo,
    ...(plugin.aliases ?? []),
  ]
  const versions = names.flatMap(name => withdrawnVersions.get(name.toLowerCase()) ?? [])
  const candidates = [
    release.tagName ?? '',
    release.xpiVersion ?? '',
    ...[
      release.customLink ?? '',
      ...Object.values(release.xpiDownloadUrl ?? {}),
    ].flatMap(url => url.split(/[/?#]/)),
  ]
  return candidates.some(value => versions.includes(value.replace(/^v/i, '')))
}

export function filterStorePlugins<T extends RepositoryIdentity>(plugins: T[], identities: RepositoryIdentity[] = plugins, blacklist: BlacklistEntry[] = pluginBlacklist): T[] {
  const blocked = new Set(blacklist.flatMap(p => [
    p.repo,
    ...(p.aliases ?? []),
  ]).map(repo => repo.trim().toLowerCase()))
  // Expand connected aliases, including chains of repository transfers.
  let changed = true
  while (changed) {
    changed = false
    for (const plugin of [
      ...identities,
      ...plugins,
    ]) {
      const names = [
        plugin.repo,
        ...(plugin.aliases ?? []),
      ].map(repo => repo.toLowerCase())
      if (names.some(repo => blocked.has(repo))) {
        for (const repo of names) {
          if (!blocked.has(repo)) {
            blocked.add(repo)
            changed = true
          }
        }
      }
    }
  }
  return plugins.filter(p => ![
    p.repo,
    ...(p.aliases ?? []),
  ].some(repo => blocked.has(repo.toLowerCase())))
}
