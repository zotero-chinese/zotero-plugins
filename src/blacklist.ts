export interface BlacklistEntry {
  /** GitHub repository, for example owner/plugin. */
  repo: string
  /** Previous repository names, to keep exclusions after transfers. */
  aliases?: string[]
  reason: string
}

const archivedReason = 'Archived in the discontinued plugins list after the repository and releases became unavailable.'

/** Store exclusions are maintained locally and never overwritten by upstream sync. */
export const pluginBlacklist: BlacklistEntry[] = [
  { repo: 'cislunarspace/bibtex-clean', reason: archivedReason },
  { repo: 'etShaw-zh/zotero-career-tracker', reason: archivedReason },
  { repo: 'Geezer565/zotero-paperdesk', reason: archivedReason },
  { repo: 'understandlxy/mineru-html-parser-zotero', reason: archivedReason },
  { repo: 'wdcpclover/ai4paper', reason: 'Removed from the store at the maintainer’s request.' },
]
