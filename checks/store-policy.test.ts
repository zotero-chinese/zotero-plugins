import type { BlacklistEntry } from '../src/blacklist.js'
import assert from 'node:assert/strict'
import test from 'node:test'
import { pluginBlacklist } from '../src/blacklist.js'
import { canPromote, compareCatalog } from '../src/handler/comparison.js'
import { mergeSourceCatalog } from '../src/handler/source-catalog.js'
import { filterStorePlugins, isWithdrawnStoreRelease } from '../src/handler/store-policy.js'
import { plugins } from '../src/plugins.js'

const blacklist: BlacklistEntry[] = [
  {
    repo: 'Current/Blocked',
    reason: 'Store exclusion',
    aliases: ['original/blocked'],
  },
]
const catalog = [
  {
    repo: 'current/blocked',
    aliases: ['previous/blocked'],
    tags: [],
    releases: [],
  },
  { repo: 'allowed/plugin', tags: [], releases: [] },
]

test('store exclusions match full repository names, ignoring case, across aliases', () => {
  const input = [
    { repo: 'PREVIOUS/BLOCKED' },
    { repo: 'original/blocked' },
    { repo: 'other/blocked' },
    { repo: 'allowed/plugin' },
  ]
  assert.deepEqual(filterStorePlugins(input, catalog, blacklist).map(p => p.repo), ['other/blocked', 'allowed/plugin'])
  assert.deepEqual(filterStorePlugins(input, catalog, []), input)
})

test('store exclusions follow chains of repository transfers', () => {
  const identities = [
    ...catalog,
    {
      repo: 'latest/blocked',
      aliases: ['previous/blocked'],
    },
  ]
  assert.deepEqual(filterStorePlugins([
    { repo: 'latest/blocked' },
  ], identities, blacklist), [])
})

test('both external shadow output and own output apply the same blacklist after upstream sync', () => {
  const external = [
    { repo: 'previous/blocked', releases: [] },
    { repo: 'allowed/plugin', releases: [] },
  ]
  const merged = mergeSourceCatalog(catalog, [
    { repo: 'previous/blocked', tags: [] },
    { repo: 'allowed/plugin', tags: [] },
  ], external)
  assert.equal(merged.length, 2)
  assert.deepEqual(filterStorePlugins(external, merged, blacklist).map(p => p.repo), ['allowed/plugin'])
  assert.deepEqual(filterStorePlugins(merged, merged, blacklist).map(p => p.repo), ['allowed/plugin'])
  assert.deepEqual(filterStorePlugins(merged, merged, []).map(p => p.repo), ['allowed/plugin', 'current/blocked'])
})

test('intentional exclusions are reported without blocking collector promotion', () => {
  const originalLength = pluginBlacklist.length
  pluginBlacklist.push(...blacklist)
  try {
    const report = compareCatalog(catalog.slice(0, 1), [
      {
        repo: 'previous/blocked',
        releases: [
          { targetZoteroVersion: '7', xpiVersion: '1' },
        ],
      },
    ], [])
    assert.deepEqual(report.excludedByBlacklist, ['previous/blocked'])
    assert.equal(report.sourceCount, 0)
    assert.deepEqual(report.missingReleases, [])
    assert.deepEqual(report.missingFromCollector, [])
    assert.equal(canPromote(report, []), true)
  }
  finally {
    pluginBlacklist.splice(originalLength)
  }
})

test('removed plugins stay out of the catalog after upstream sync and publication', () => {
  const removed = [
    'cislunarspace/bibtex-clean',
    'etShaw-zh/zotero-career-tracker',
    'Geezer565/zotero-paperdesk',
    'understandlxy/mineru-html-parser-zotero',
    'WDCPClOVER/AI4Paper',
  ]
  const external = [
    ...removed.map(repo => ({ repo, releases: [] })),
    { repo: 'allowed/plugin', releases: [] },
  ]
  const merged = mergeSourceCatalog([], external.map(p => ({ repo: p.repo, tags: [] })), external)
  for (const repo of removed)
    assert.ok(!plugins.some(p => p.repo.toLowerCase() === repo.toLowerCase()), repo)
  assert.deepEqual(filterStorePlugins(merged).map(p => p.repo), ['allowed/plugin'])
  assert.deepEqual(filterStorePlugins(external).map(p => p.repo), ['allowed/plugin'])
})

test('withdrawn Zotero Agent releases do not return through upstream sync', () => {
  const repo = '54YYyu/Zotero-MCP'
  const rollback = { targetZoteroVersion: '10', tagName: 'v0.18.0' }
  const withdrawn = { targetZoteroVersion: '7', tagName: 'v0.18.2' }
  const [source] = mergeSourceCatalog(
    [
      {
        repo,
        tags: [],
        releases: [rollback, withdrawn],
      },
    ],
    [
      { repo, tags: [] },
    ],
    [
      {
        repo,
        releases: [
          { targetZoteroVersion: '8', tagName: 'latest', xpiVersion: '0.18.1' },
          {
            targetZoteroVersion: '9',
            tagName: 'custom',
            xpiDownloadUrl: { github: 'https://example.org/plugin/v0.18.2/agent.xpi' },
          },
        ],
      },
    ],
  )
  assert.deepEqual(source.releases, [rollback])
  assert.equal(isWithdrawnStoreRelease({ repo: 'someone/other-plugin' }, withdrawn), false)
  assert.equal(isWithdrawnStoreRelease({
    repo: 'someone/moved-plugin',
    aliases: [repo],
  }, withdrawn), true)
})

test('only the affected Bilingual Reflow release is withdrawn from the store', () => {
  const plugin = { repo: 'MistMoon1004/zotero-bilingual-reflow' }
  assert.equal(isWithdrawnStoreRelease(plugin, { tagName: 'v1.1.0' }), true)
  assert.equal(isWithdrawnStoreRelease(plugin, {
    tagName: 'latest',
    xpiDownloadUrl: { github: 'https://github.com/mistmoon1004/zotero-bilingual-reflow/releases/download/v1.1.0/reflow.xpi' },
  }), true)
  assert.equal(isWithdrawnStoreRelease(plugin, { xpiVersion: '1.1.0' }), true)
  assert.equal(isWithdrawnStoreRelease(plugin, { tagName: 'v1.1.1' }), false)
  assert.equal(isWithdrawnStoreRelease({ repo: 'someone/other-plugin' }, { tagName: 'v1.1.0' }), false)
})
