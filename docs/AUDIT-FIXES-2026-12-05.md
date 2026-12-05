# AsaanDesk: fixes aur baqi kaam — 5 December 2026

**Teen functional issues fix karke live verify hue. Poori translation release abhi complete nahi hai.**

Code [PR #4](https://github.com/hamzaiqbal33162-svg/asaandesk-site/pull/4) se main mein merge hua. Production commit: `baba21905b59572979cb6b15bd6b60af40a7cc6b`.
[GitHub Pages deployment](https://github.com/hamzaiqbal33162-svg/asaandesk-site/actions/runs/47516951901) successful hai. Chaaron changed runtime assets ke live bytes tested files se match hue.

## Kya fix aur live verify hua

| Issue | Ab kya hota hai | Verification |
|---|---|---|
| Mobile par jaldi select ki hui file miss hona / Convert click ignore hona | Early file selection retain hoti hai. Convert tab usable hota hai jab tool ke handlers aur file state ready hon. Conversion latest selected files leta hai. | Production par 3 cold mobile runs: 4x CPU slowdown, 150 ms latency, 1.6 Mbps; har baar valid JPG. Pre-hydration selection, wrong file type, remove/reselect aur 2-file bulk conversion bhi pass. |
| Chhoti QR image detect na hona | Small images ko bounded scales aur white border ke saath decode kiya jata hai. | 240 px PNG, 720 px PNG aur SVG ne expected exact URL return kiya. Small PNG desktop/mobile par pass. Non-QR image par ghalat result nahi bana. |
| Polish, Ukrainian aur Arabic date-result grammar | Din, haftay, mahinay aur saal ke pure duration results locale-aware unit forms use karte hain. Calculation nahi badli. | Har language mein 0, 1, 2, 3, 5, 11 aur 21 din: 21 result cases pass. Polish aur Ukrainian plural forms aur Arabic dual form verify hue. |

## Release aur regression checks

- 400 static release assertions pass: existing homepage tracking, canonical/indexing rules, old redirects, sitemap consistency aur audited fix assets/entrypoints.
- 54 locale workflows pass: 27 languages mein Date Calculator aur JPG-to-PNG.
- 56 new-tool page renders pass: 28 tools, desktop/mobile; page exceptions ya horizontal overflow nahi mila.
- Merge PDF, Compress PDF, PDF-to-Word, MP4-to-MP3, JSON Formatter aur CSV-to-JSON ke 6 workflows pass. PDF pages/text, DOCX document aur MP3 codec/duration validate hue.
- Production par 15 grouped regression checks pass; inmein repeated runs aur plural cases shamil hain. Yeh 15 alag tools ka count nahi.
- Hash-verified, idempotent overlay GitHub mein save hai. Unknown export par apply refuse hota hai aur files nahi badalti. Release checker changed/missing assets ya changed entrypoints par fail hota hai. Yeh manual check hai; source integration ka substitute nahi.

## Audit ke tamam pending/review items

| Audit item | Status | Baqi zaroorat |
|---|---|---|
| 28 naye tools x 27 languages = 756 translated routes | **Pending; publish nahi hue** | UI labels, dynamic errors/results, page content, FAQs, metadata, canonical/hreflang aur language navigation ka complete source build aur verification. |
| English 838 pages vs har doosri language 153 pages | **Coverage abhi barabar nahi** | Har page family ka scope aur translated equivalent complete karna. Missing equivalents ka count apne aap broken link ya bad translation ka proof nahi. |
| Original source mein fixes carry karna | **Pending** | Native FileList/readiness, QR scaling aur duration grammar ko editable source mein port karke rebuild. Current exact export ke liye repair overlay aur checks save hain. |
| Bengali HTML-to-DOCX ka temporary 502 | **Recheck par healthy** | Current live HTTP 200. Persistent outage reproduce nahi hui; is event ko ranking loss ki proven wajah nahi maana gaya. |
| CV Maker, Certificate Maker, Invoice Maker mein extra H1 | **Reviewed** | Extra headings generated document previews mein hain. Functional defect prove nahi hua; document output badalne wali unnecessary edit nahi ki gayi. |
| All-language native proofreading / real phones | **Complete certification nahi** | Automated structure aur sampled workflows ke ilawa full linguistic review, real iPhone/Android, Safari/Firefox aur all file-size/format combinations abhi cover nahi hue. |

## Source khud dhoondhne ka natija

Connected GitHub mein `hamzaiqbal33162-svg/asaandesk-site` mila. Available branches, repository history, current export aur local workspace mein editable application source/translation source nahi mila.

Repo ki apni [2 December wali saved status file](https://github.com/hamzaiqbal33162-svg/asaandesk-site/blob/status/bulk-converter-2026-12-02/docs/BULK-CONVERTER-STATUS-2026-12-02.md) likhti hai: “Source code is not in GitHub (repo holds the built static site only, no source maps).” Purane work records source aur unfinished language work ko alag server par locate karte hain. Us source connection ne is cloud session se “Connection refused” diya. Historical worker ko abhi running ya completed declare nahi kiya gaya.

GitHub par available runtime code se upar ke fixes kiye aur save hue. Missing translations ko complete/live report nahi kiya gaya.

## Tools aur languages ka scope

25-tool release label mein 28 actual new routes hain: Text & Data 17, Audio & Video 8, Images 2, Calculators 1. Categories unchanged hain. English ke saath 27 locales, total 28 language versions hain; naye 28 tools abhi English-only hain. Wordle/Unscrambler ki English dictionaries ko UI translation se multilingual nahi samajhna chahiye.

**Poora audit abhi close nahi hua. Verified runtime fixes live hain; 756 translated routes, broader language coverage aur original source integration abhi baqi hain.**
