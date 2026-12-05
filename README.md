# AsaanDesk

**https://asaandesk.com**: free online tools for PDF, images, video, audio and text, made in Pakistan.

More than 170 tools run in the browser. Most of them need no sign-up, and most process files on your own device
instead of uploading them.

This repository holds the built static site that GitHub Pages serves at asaandesk.com.

## Popular tools

- [PDF Editor](https://asaandesk.com/tools/pdf-editor): click any text in a PDF and change it in the same font.
- [PDF to Word](https://asaandesk.com/tools/pdf-to-word) and [Word to PDF](https://asaandesk.com/tools/word-to-pdf)
- [Compress PDF](https://asaandesk.com/tools/compress-pdf), [Merge PDF](https://asaandesk.com/tools/merge-pdf) and [Split PDF](https://asaandesk.com/tools/split-pdf)
- [Scan to PDF](https://asaandesk.com/tools/scan-to-pdf), with English and Urdu OCR
- [Background Remover](https://asaandesk.com/tools/background-remover): the AI runs in your browser.
- [Compress Image to KB](https://asaandesk.com/tools/compress-image-to-kb) for job and admission forms
- [Area Converter](https://asaandesk.com/tools/area-converter) (marla, kanal, sq ft) and [Weight Converter](https://asaandesk.com/calculators/weight-calculator) (tola, maund)
- [Zakat Calculator](https://asaandesk.com/tools/zakat-calculator) and [GPA & CGPA Calculator](https://asaandesk.com/tools/gpa-calculator)
- [Weather for Pakistani cities](https://asaandesk.com/weather): hourly and 7-day forecasts.

[All tools](https://asaandesk.com/tools)

Contact: hamzaiqbal33162@gmail.com

## Checks before publishing an export

Run `python3 scripts/check-release.py .` from this repository. It uses the Python
standard library and reads the export without changing it. A nonzero exit means
the output needs review before publication.

The checks cover the existing homepage analytics loader, canonical/indexing
settings on priority pages, the old Weight Converter's destination, and every
sitemap URL's exported file and canonical. Both flat HTML and directory index
variants are checked when present. A static check cannot establish whether Google
has indexed a URL or whether an Analytics event reached its reporting interface.

Preserve the existing homepage GTM integration in the source layout before the
next export. After publishing, verify exactly one loader, the intended GA4 stream,
and a real page-view request. Keep the last known working export available for
rollback. This command is a manual release check; it does not block GitHub Pages
deployments automatically.

For tool changes, test an immediate file selection while a cold mobile page is
loading as well as selection after the page settles. The selected file must remain
available, conversion must produce a valid download, and remove/cancel must work.
Measure page visibility, tool readiness and conversion time separately. Broad
title changes, URL changes or deleting language pages require page/query evidence;
passing these technical checks does not guarantee search rankings.

## Existing URL migrations

Keep the 22 public page moves listed in `vercel.json` forwarding immediately to
their existing destinations, with matching canonical links and fallback links.
Preserve both exported redirect files for each move and omit `noindex` on these
migration stubs; use the redirect and canonical to express the preferred URL.
The admin and removed medical-certificate fallbacks are excluded from this rule.
Carry the migration rule into the source export generator before the next build.

GitHub Pages serves this export, so the HTML uses zero-second meta refreshes with
JavaScript fallbacks. These are not HTTP 301 responses; `vercel.json` is not the
active redirect configuration on Pages. Google recognizes an immediate meta
refresh as a permanent redirect when a server redirect is unavailable.
Destinations must stay indexable, in the sitemap, and linked directly from site
navigation. Keep the old redirects for existing links and search results.

After deployment, inspect important old and new URLs in Search Console and
request indexing of a destination after a successful live test. The script does
not submit an indexing request or prove that Google has processed a migration.

References: [Google redirect guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects)
and [canonicalization guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

## December 2026 runtime repairs

See [the audited repair notes](maintenance/audit-20261205/README.md) for early
mobile file selection, QR image scaling, and date-unit grammar fixes.
The release checker now verifies these assets so a replacement source export
cannot silently pass the check after discarding them. Full translation of the
new tool batch remains pending; this repair does not publish language pages.
