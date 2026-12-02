# Bulk converter and SEO status (Wed, 2 Dec 2026, 4:53 PM PKT)

## Done
- Titles and descriptions updated on 4 pages (commit 845c386a4 on main). Live: date calculator, PDF maker, add-image, ID card maker.
- Search Console "Request indexing" sent for unlock-pdf, rotate-pdf, ocr-pdf. Not yet visible on Google. unlock-pdf may have been submitted twice.

## Bulk (multiple files) converter, not started on live site
- Live site: 379 tool pages. 65 have no `multiple` attribute on the file input.
- Real blocker: shared tool-runner code throws "Choose one file." when files.length > 1, and most tools only read files[0].
- Source code is not in GitHub (repo holds the built static site only, no source maps).
- Staging branch bulk-converter-staging = 845c386a4 (no pushes).
- Pilot plan: 5 tools (JPG to PDF, PNG to JPG, Compress Image, Compress PDF, Word to PDF) on staging, then test live before rolling out.

## Not done
- Speed improvement: not measured.
- Live test of bulk on any tool: not done.
- Sitemap count reconciliation, Google Business Profile memory update, ProPakistani and TechJuice backlink work: open.

## Coordination with Codex
- Codex works on the same repo (update file: branch work on 25 new tool "experiences", r10 waiting on VM115 slot).
- This branch only adds docs/. Pull origin/main before any push to main.
