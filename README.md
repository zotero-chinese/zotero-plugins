# Zotero Plugins Collection

This repository maintains a local Zotero plugin catalog and independently collects repository metadata and XPI compatibility information. Visit [Zotero Chinese](https://zotero-chinese.com/plugins). [中文说明](README-zh.md).

## New plugins and plugin updates

We are accepting new plugin submissions and updates to existing plugin information again. Contributions are welcome through an [issue](https://github.com/zotero-chinese/zotero-plugins/issues/new/choose) or pull request.

[Submission guide and listing badge instructions](https://github.com/zotero-chinese/zotero-plugins/issues/374)

- For a new plugin, include the repository URL, a brief description, a release/download link, the supported Zotero versions, and the source/license and pricing disclosures below. For a pull request, add an entry to `src/plugins.ts` in repository-name order, with `repo`, `tags`, `releases` and `discoverReleases: true`. An empty `releases` array enables discovery of the latest stable release.
- Plugin updates: describe the correction, such as a repository transfer, category, download URL, historical compatibility range, license or pricing model, and include supporting links. Submit an update when licensing, free features or pricing changes.

The collector checks the latest stable release, so ordinary version releases generally require no manual catalog edit. Historical release selectors still need maintenance for older Zotero versions. Reviewed submissions enter the local catalog after merging; store availability depends on publication builds and the website's configured data source.

### Source, license and pricing disclosures

Every new plugin submission must include these three items in its PR or issue body. Submit one plugin per issue form; describe each plugin separately in a batch PR. Open source and free of charge are independent: an open-source plugin may charge for access or features.

| Information | Required disclosure |
| --- | --- |
| Payment forms | Select all that apply: **Free**, **Freemium**, **Subscription**, **One-time purchase**, **Usage-based or credits**, **Other paid model**. Select “Free” on its own. |
| Open-source status | Select **Open source**, **Partially open source** or **Not open source** for the plugin itself. Choose “Not open source” for public code without an open-source license. Link the license or terms in the submission and identify any partially open components or missing license. |
| Plugin pricing notes | Briefly describe free and paid features, trial limits and separate third-party fees. “All features are free” is sufficient for a fully free plugin. |

Payment selection rules:

- **Free**: the plugin and its own features are free of charge. Optional donations do not count as charges; features unlocked by a donation count as paid features.
- **Freemium**: ongoing non-trial free features or recurring free quotas are available alongside paid offerings. Also select the applicable billing models.
- For trial-only access, select the billing models that apply after the trial; do not select “Free” or “Freemium”.

For example, select “Free” for a free plugin whose translation feature requires a paid API key. The pricing note can read “Translation requires your own API key. The provider bills usage separately.” Include official pricing links in the submission for review when charges apply.

For an issue, just fill in the form. For a PR, also add the three fields to the entry’s `disclosure` in `src/plugins.ts`. In table order, the values for `pricing` are `free`, `freemium`, `subscription`, `one-time`, `usage-based` and `other`. The values for `openSource` are `open`, `partial` and `closed`.

```ts
const plugin = {
  repo: 'owner/plugin',
  disclosure: {
    pricing: ['freemium', 'subscription'],
    openSource: 'open',
    pricingNotes: 'Local search is free. Cloud sync requires an annual subscription.',
  },
  releases: [],
  tags: ['reader'],
  discoverReleases: true,
}
```

## Listed badge

Once your plugin appears in the Zotero Chinese plugin store, you can add this badge near the top of its README. The badge links to the plugin store.

[![Listed in Zotero Chinese](https://zotero-chinese.com/badges/listed.svg)](https://zotero-chinese.com/plugins/)

```md
[![Listed in Zotero Chinese](https://zotero-chinese.com/badges/listed.svg)](https://zotero-chinese.com/plugins/)
```

## Collector rollout

The default `shadow` build runs our collector and compares its candidate data with the external scraper. Published `plugins.json` continues to use external data during validation, enriched with locally maintained Chinese names, summaries and search terms. Existing upstream entries retain their versions, compatibility and download URLs by default. If upstream mixes packages from the same repository, `useReviewedReleases: true` publishes locally reviewed releases and prevents upstream sync from importing other release selectors. Reviewed local sources marked `publishInShadow: true` supplement plugins not yet listed upstream, using the collector’s XPI-derived data. A missing required local result stops publication; unrelated collector failures do not block shadow mode. For Gitee raw files, the date comes from the latest file commit. For tagged Gitee releases, the matching attachment’s update time takes precedence over the release creation time. A failed date lookup stops publication. Chart collection remains disabled; published charts are preserved.

1. Merge the changes and inspect `comparison.json` and `collector/fetch-report.json` in the Actions artifact.
2. Check repository coverage, historical releases, compatibility ranges and download URLs. Fetch failures, missing releases and version regressions block promotion.
3. Run CI manually with `collector-mode: primary` to publish independently collected data. Set the repository variable `COLLECTOR_MODE=primary` after validation to retain this mode for scheduled builds. Revert it to `shadow` to publish external data again.
4. The website reads this repository’s published plugin data and update timestamps through `.github/scripts/fetch-data.mjs`. Successful publication triggers a website rebuild.

Unreleased sources absent from the external output are marked pending and do not block promotion. The collector does not create issues or comments. Incomplete candidates remain available for inspection and cannot replace the published catalog in primary mode.

## Source reconciliation

On 2026-10-05 the local catalog was reconciled with upstream's `addons` directory: **337 unique repositories**, compared with **336 published plugins**. See [the reconciliation report](reports/source-reconciliation.json) for additions, duplicates and the unpublished source entry.

`src/plugins.ts` contains active plugins; `src/deprecated.ts` retains legacy plugins. Historical release selectors are combined with the newest stable release from the most recent release page. XPI manifests determine compatible Zotero versions (6–11). `assetName` selects an attachment, `customLink` supports external download sources, and `tags` / `recommended` preserve upstream metadata.

Optional `nameZh`, `summaryZh` and `keywords` fields hold an established Chinese name, a short Chinese purpose statement and search terms. Maintain them in the source catalog; upstream sync preserves them, and both collector and shadow output include them. Omit `nameZh` when the plugin has no established Chinese name. Repository `aliases` remain separate and only identify previous repository names. Set `publishInShadow: true` after reviewing a local plugin’s release and compatibility to publish it before upstream lists it; upstream sync preserves this flag and shadow publication avoids duplicate repositories and aliases.

## Development

Use the pnpm version in package.json and supply `GITHUB_TOKEN` through the environment.

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint:check
pnpm test
COLLECTOR_MODE=shadow pnpm build
pnpm data:compare dist/external-plugins.json dist/collector/plugins.json
pnpm data:sync-source /path/to/scraper-checkout /path/to/addon_infos.json
pnpm lint:fix
```

Use `COLLECTOR_REPOS=owner/repo,owner/other` and `COLLECTOR_DIST=dist/sample` with `pnpm data:info` for a small sample. Review the diff after importing upstream data; local-only repositories are preserved.

XPI files are cached in `.cache/xpi` by asset ID and update time. Custom URLs are refreshed each run. Candidate data is written to `dist/collector`; published JSON is written to `dist` and the legacy `dist/dist` paths.

## Scheduled upstream source sync

`.github/workflows/sync-source.yml` runs daily at 05:45 Asia/Shanghai and supports manual dispatch. It merges syt2's source catalog and latest published snapshot, then creates or updates a PR on `automation/sync-syt2-sources` when the catalog changes. Review and merge the PR to update the collector's sources.

The merge retains local-only plugins, repository aliases, historical selectors, verified compatibility corrections and the active/legacy split. New unpublished sources remain pending. Typecheck, tests and lint run before PR creation; artifacts record the source commit, release metadata and merge report.

PR creation uses `ACCESS_TOKEN` when available, falling back to `GITHUB_TOKEN`. The fallback requires the repository setting allowing Actions to create PRs and does not trigger ordinary PR workflows. The sync job performs validation itself. PRs are not automatically merged, and upstream code is not executed.

## License

MIT. Thanks to Zotero, plugin authors and the external scraper maintainers.
