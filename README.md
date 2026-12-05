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
- [Area Converter](https://asaandesk.com/tools/area-converter) (marla, kanal, sq ft) and [Weight Converter](https://asaandesk.com/tools/weight-converter) (tola, maund)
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
