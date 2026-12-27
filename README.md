# Class X MIL Odia — All Chapters MCQ & Answer Bank

Unified master import of **all 13 unique Odia chapters** (**474 canonical MCQs + 60 alternate archive MCQs = 534 total**) from [`imroshanbarik`](https://github.com/imroshanbarik)'s GitHub repositories.

## Direct Downloads

- **JSON (Complete Master Dataset):** [`all_odia_chapters_mcqs.json`](https://raw.githubusercontent.com/imroshanbarik/odia-all-chapters-mcq-bank/main/all_odia_chapters_mcqs.json)
- **CSV (Excel / Google Sheets, UTF-8 BOM):** [`all_odia_chapters_mcqs.csv`](https://raw.githubusercontent.com/imroshanbarik/odia-all-chapters-mcq-bank/main/all_odia_chapters_mcqs.csv)
- **TypeScript (`chapters.ts` for React / Vite apps):** [`chapters.ts`](https://raw.githubusercontent.com/imroshanbarik/odia-all-chapters-mcq-bank/main/chapters.ts)
- **Markdown Answer Key:** [`all_odia_chapters_answer_key.md`](all_odia_chapters_answer_key.md)
- **Interactive Offline Quiz & Search Viewer:** [`index.html`](index.html)

## Imported Chapters (13 Unique • 474 Canonical MCQs)

| # | Chapter (Odia) | Category | MCQs | Source Repo |
| --- | --- | --- | ---: | --- |
| 1 | ବନ୍ଦେ ଉତ୍କଳ ଜନନୀ | ପଦ୍ୟ | 44 | [`bande-utkala-janan`](https://github.com/imroshanbarik/bande-utkala-janan) |
| 2 | ଭୀମଙ୍କ ସିଂହନାଦ ରଡ଼ି | ପଦ୍ୟ | 50 | [`bhimanka-singhanada-radi`](https://github.com/imroshanbarik/bhimanka-singhanada-radi) |
| 3 | ରାଘବଙ୍କ ଲଙ୍କା ଯାତ୍ରାନୁକୂଳ | ପଦ୍ୟ | 43 | [`raghavanka-lanka-jatranukula`](https://github.com/imroshanbarik/raghavanka-lanka-jatranukula) |
| 4 | ମଙ୍ଗଳେ ଅଇଲା ଉଷା | ପଦ୍ୟ | 15 | [`mangale-aila-usha-mcq`](https://github.com/imroshanbarik/mangale-aila-usha-mcq) |
| 5 | ଜନ୍ମଭୂମି | ପ୍ରବନ୍ଧ | 45 | [`janmabhumi-mcq`](https://github.com/imroshanbarik/janmabhumi-mcq) |
| 6 | କାନ୍ତକବି ଲକ୍ଷ୍ମୀକାନ୍ତ ମହାପାତ୍ର | ପ୍ରବନ୍ଧ | 50 | [`kantakabi`](https://github.com/imroshanbarik/kantakabi) |
| 7 | ଓଡ଼ିଆ ସାହିତ୍ୟ କଥା | ପ୍ରବନ୍ଧ | 40 | [`odia-sahitya-katha`](https://github.com/imroshanbarik/odia-sahitya-katha) |
| 8 | ନରେନ୍‌ରୁ ବିବେକାନନ୍ଦ | ପ୍ରବନ୍ଧ | 50 | [`naren-ru-vivekananda`](https://github.com/imroshanbarik/naren-ru-vivekananda) |
| 9 | ମାତୃଭାଷା ଓ ଲୋକଶିକ୍ଷା | ପ୍ରବନ୍ଧ | 30 | [`matrubhasa-o-lokashikshya`](https://github.com/imroshanbarik/matrubhasa-o-lokashikshya) |
| 10 | ସଭ୍ୟତା ଓ ବିଜ୍ଞାନ | ପ୍ରବନ୍ଧ | 37 | [`sabhyata-o-bigyana`](https://github.com/imroshanbarik/sabhyata-o-bigyana) |
| 11 | ବେଲ, ଅଶ୍ଵତ୍‌ଥ ଓ ବଟବୃକ୍ଷ | ଗଳ୍ପ | 30 | [`bela-ashwattha-batabruksha`](https://github.com/imroshanbarik/bela-ashwattha-batabruksha) |
| 12 | ଫଲଗୁ | ଏକାଙ୍କିକା | 30 | [`phalgu`](https://github.com/imroshanbarik/phalgu) |
| 13 | କାଳର କପୋଳ ତଳେ | ଗଳ୍ପ | 10 | [`Kalara-kapola-tale`](https://github.com/imroshanbarik/Kalara-kapola-tale) |

## Notes on Deduplication & Fixes

- **Duplicates skipped:** `sabhyata-o-bigyana-` (byte-identical duplicate of `sabhyata-o-bigyana`) and `kalarakapolatale` (empty repository).
- **Archive variants preserved inside JSON (`archiveVariants`):** `-----` (30 alternate MCQs for *Bhimanka Singhanada Radi*) and `Raghabanka-lanka-yatra` (30 alternate MCQs for *Raghavanka Lanka Jatranukula*).
- **Syntax fix on import:** `phalgu/script.js` line 154 had unescaped inner double quotes around `"ଲେଖାଲେଖି କର"`, cleaned in memory during import without modifying the source repo.
