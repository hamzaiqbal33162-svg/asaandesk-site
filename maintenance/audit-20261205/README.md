# Audited runtime repairs — 5 December 2026

This repository contains a static export. These repairs target the active assets
of export `d43a223420a979f09aaf0ae8080dd0ee86890aa5`. They do not claim to rebuild
or update the unavailable original source project.

## Resulting behavior

- The generic file picker consumes a file selected before hydration, using a
  layout effect and the native input's FileList. The runner keeps its latest
  selected files in a ref, so an asynchronous conversion does not use a stale
  empty selection. The SSR run button is hidden (without removing its layout
  space) until the client has initialized its handlers and file state. File
  selection remains available while the tool loads. This also handles keyboard
  access: an unavailable button cannot receive focus until it is ready.
- Uploaded QR images smaller than 720 px get bounded, nearest-neighbor decode
  attempts at several scales, with a white border. Decoding stops after success.
  The existing large-picture and camera paths remain bounded. The audited
  240 px PNG, 720 px PNG and source SVG decode the exact same payload.
- Pure date durations in Polish, Ukrainian and Arabic use CLDR-backed
  `Intl.NumberFormat` unit grammar before the generic result dictionary can
  replace them. The calculation itself is unchanged. Other result sentences
  still use the existing dictionaries. Units supported: years, months, weeks,
  days. Tests include 0, 1, 2, 3, 5, 11 and 21 days.

## Preserve these repairs

Run `python3 scripts/check-release.py .` and
`python3 scripts/apply-audit-fixes.py .` before publishing. Both are read-only.
The release check now rejects changed/missing audited assets, as well as the
existing analytics, redirect and sitemap regressions.

`python3 scripts/apply-audit-fixes.py --apply EXPORT_DIRECTORY` can reapply the
repairs to the **exact recorded export**. It checks every file before any writes,
accepts already-patched files, and refuses unknown builds. Edits use validated
character offsets and SHA-256 hashes. Never blindly apply the old manifest to
new compiled chunks. Port the picker/runner, QR and duration changes into the
original source, rebuild, repeat browser tests, then update this manifest.

The accompanying `regression.cjs` needs Playwright and Chromium. Run with
`AUDIT_BASE=http://localhost:3000 AUDIT_FIXTURES=/path/to/fixtures node
maintenance/audit-20261205/regression.cjs`. Fixtures are synthetic valid QR PNGs
at 240 and 720 px, the same SVG, and a non-QR JPG. See the test file for names.
It blocks analytics/ad requests and validates output content instead of creating
traffic for analytics. Browser tests are separate from the standard-library
release checker.

## Remaining audit work

No new language routes are published by this repair. The 28 new tool pages still
need complete translations in 27 languages (756 routes), including dynamic
controls/errors, explanatory text, metadata and navigation. English dictionaries
in word games also require separate product scope from interface translation.
The source server was unavailable when these repairs were made. Source-level
integration and the translation release remain outstanding.

The audit's temporary Bengali HTML-to-DOCX 502 resolved on immediate recheck.
The extra H1s belong to generated document previews; their presence alone is not
a demonstrated functional defect or explanation for ranking loss. Google crawl,
indexing and ranking recovery must be checked separately in Search Console.
