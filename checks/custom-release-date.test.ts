import type { ReleaseInfo } from '../src/types.js'
import assert from 'node:assert/strict'
import test from 'node:test'
import { setImmediate } from 'node:timers/promises'
import { getCustomReleaseDate, refreshGiteeReleaseDates } from '../src/handler/custom-release-date.js'

test('Gitee dates come from the selected file and branch, normalized to UTC', async () => {
  const date = await getCustomReleaseDate('https://gitee.com/MuiseDestiny/plugins/raw/master/nested/zotero-gpt.xpi', async (request) => {
    const url = new URL(request)
    assert.equal(url.origin + url.pathname, 'https://gitee.com/api/v5/repos/MuiseDestiny/plugins/commits')
    assert.equal(url.searchParams.get('sha'), 'master')
    assert.equal(url.searchParams.get('path'), 'nested/zotero-gpt.xpi')
    assert.equal(url.searchParams.get('per_page'), '1')
    return [
      {
        commit: {
          committer: { date: '2026-10-07T13:01:26+08:00' },
        },
      },
    ]
  })
  assert.equal(date, '2026-10-07T05:01:26.000Z')
})

test('Gitee release dates require the requested tag and matching attachment', async () => {
  const url = 'https://gitee.com/owner/plugin/releases/download/v1%2Bbuild/plugin%20name.xpi'
  const release = {
    tag_name: 'v1+build',
    created_at: '2026-12-29T04:31:04+08:00',
    assets: [
      { name: 'other.xpi', updated_at: '2026-12-29T01:00:00Z' },
      { name: 'plugin name.xpi' },
    ],
  }
  const resolve = (data: typeof release) => getCustomReleaseDate(url, undefined, undefined, undefined, async (request) => {
    assert.equal(request, 'https://gitee.com/api/v5/repos/owner/plugin/releases/tags/v1%2Bbuild')
    return data
  })
  assert.equal(await resolve(release), '2026-12-28T20:31:04.000Z')
  assert.equal(await resolve({
    ...release,
    assets: [
      { name: 'plugin name.xpi', updated_at: '2026-12-29T06:00:00Z' },
    ],
  }), '2026-12-29T06:00:00.000Z')
  await assert.rejects(resolve({ ...release, tag_name: 'v2' }), /update time unavailable/)
  await assert.rejects(resolve({
    ...release,
    assets: [release.assets[0]],
  }), /update time unavailable/)
  await assert.rejects(resolve({ ...release, created_at: 'invalid' }), /update time unavailable/)
})

test('custom GitHub URLs use the matching asset update date for pinned and latest releases', async () => {
  for (const [path, expectedTag] of [
    ['download/v1%2Bbuild/plugin%20name.xpi', 'v1+build'],
    ['latest/download/plugin%20name.xpi', 'latest'],
  ]) {
    const date = await getCustomReleaseDate(`https://github.com/other-owner/actual-repo/releases/${path}`, undefined, async (owner, repo, tag) => {
      assert.deepEqual([owner, repo, tag], ['other-owner', 'actual-repo', expectedTag])
      return {
        assets: [
          { name: 'unrelated.xpi', updated_at: '2026-10-08T00:00:00Z' },
          { name: 'plugin name.xpi', updated_at: '2026-09-03T03:42:28Z' },
        ],
      }
    })
    assert.equal(date, '2026-09-03T03:42:28.000Z')
  }
})

test('missing or invalid source dates fail instead of publishing collection time', async () => {
  const gitee = 'https://gitee.com/owner/plugins/raw/master/plugin.xpi'
  await assert.rejects(getCustomReleaseDate(gitee, async () => []), /update time unavailable/)
  await assert.rejects(getCustomReleaseDate(gitee, async () => [
    {
      commit: {
        committer: { date: 'invalid' },
      },
    },
  ]), /update time unavailable/)
  await assert.rejects(getCustomReleaseDate(gitee, async () => {
    throw new Error('API unavailable')
  }), /API unavailable/)
  await assert.rejects(getCustomReleaseDate('https://github.com/owner/plugin/releases/download/v1/missing.xpi', undefined, async () => ({
    assets: [
      { name: 'other.xpi', updated_at: '2026-01-01T00:00:00Z' },
    ],
  })), /update time unavailable/)
  await assert.rejects(getCustomReleaseDate('http://example.org/plugin.xpi'), /Unsupported custom release date source/)
})

test('a failed Gitee lookup leaves every release unchanged after another date has resolved', async () => {
  const releases = ['gpt', 'style'].map((name): ReleaseInfo => ({
    id: `${name}@zotero`,
    targetZoteroVersion: '10',
    tagName: 'custom',
    xpiVersion: '1.0',
    minZoteroVersion: '10.0',
    maxZoteroVersion: '10.*',
    xpiDownloadUrl: { github: `https://gitee.com/MuiseDestiny/plugins/raw/master/zotero-${name}.xpi` },
    releaseDate: '2026-05-01T22:47:34Z',
    downloadCount: 0,
    assetId: name,
  }))
  const snapshot = structuredClone(releases)
  const pending = Promise.withResolvers<string>()
  const refreshing = refreshGiteeReleaseDates([
    { releases },
  ], async (url) => {
    return url.endsWith('zotero-gpt.xpi')
      ? '2026-10-10T05:57:44.000Z'
      : pending.promise
  })
  await setImmediate()
  assert.deepEqual(releases, snapshot)
  const rejected = assert.rejects(refreshing, /Gitee unavailable/)
  pending.reject(new Error('Gitee unavailable'))
  await rejected
  assert.deepEqual(releases, snapshot)
})

test('raw GitHub packages use the last file commit at the pinned ref', async () => {
  const url = 'https://raw.githubusercontent.com/owner/plugin/v1.0/nested/plugin%20name.xpi'
  const date = await getCustomReleaseDate(url, async (request) => {
    const endpoint = new URL(request)
    assert.equal(endpoint.origin + endpoint.pathname, 'https://api.github.com/repos/owner/plugin/commits')
    assert.equal(endpoint.searchParams.get('sha'), 'v1.0')
    assert.equal(endpoint.searchParams.get('path'), 'nested/plugin name.xpi')
    assert.equal(endpoint.searchParams.get('per_page'), '1')
    return [
      {
        commit: {
          committer: { date: '2026-11-19T00:00:00Z' },
        },
      },
    ]
  })
  assert.equal(date, '2026-11-19T00:00:00.000Z')
  await assert.rejects(getCustomReleaseDate(url, async () => []), /update time unavailable/)
})

test('HTTPS publisher packages use Last-Modified and reject missing or invalid metadata', async () => {
  const url = 'https://publisher.example/downloads/2.3/plugin.xpi'
  const date = await getCustomReleaseDate(url, undefined, undefined, async (request) => {
    assert.equal(request, url)
    return 'Fri, 27 Nov 2026 17:03:32 GMT'
  })
  assert.equal(date, '2026-11-27T17:03:32.000Z')
  for (const value of [null, 'invalid'])
    await assert.rejects(getCustomReleaseDate(url, undefined, undefined, async () => value), /update time unavailable/)
  await assert.rejects(getCustomReleaseDate(url, undefined, undefined, async () => {
    throw new Error('HEAD unavailable')
  }), /HEAD unavailable/)
})
