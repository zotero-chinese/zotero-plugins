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

// Withdraw the releases associated with the incident in 54yyyu/zotero-mcp#955.
export function isWithdrawnStoreRelease(plugin: RepositoryIdentity, release: ReleaseIdentity): boolean {
  const names = [
    plugin.repo,
    ...(plugin.aliases ?? []),
  ]
  if (!names.some(name => name.toLowerCase() === '54yyyu/zotero-mcp'))
    return false
  const version = /^v?0\.18\.[12]$/i
  return version.test(release.tagName ?? '') || version.test(release.xpiVersion ?? '')
    || [
      release.customLink ?? '',
      ...Object.values(release.xpiDownloadUrl ?? {}),
    ]
      .some(url => /\/v?0\.18\.[12](?:[/?#]|$)/i.test(url))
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
