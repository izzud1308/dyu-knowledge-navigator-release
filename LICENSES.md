# Licenses and sources: DYU Knowledge Navigator 大葉知識導航

Checked 2026-12-12. This is a student competition prototype, not an official Da-Yeh University service.

## 1. Project code

The author (an individual participant) has not chosen a license for the project's own code yet. The author currently shares the code for competition review only.

## 2. Demo content (`content/`)

| Content | Who made it | License |
| --- | --- | --- |
| Synthetic course slides, exercises and labs (`provenance: synthetic_demo`) | The author, drafted with AI assistance and labeled 合成示範 in the app | CC BY 4.0 |
| Student notes, glossary and study guides (`original_demo`) | The author, with AI assistance, in the voices of fictional students | CC BY 4.0 or CC BY-NC 4.0, as each file's `license_id` states |
| Restricted and DYU-internal stand-ins R14 and R15 (`simulated_integration`) | The author; they stand in for lecturer material and are labeled as a simulated connection | Labeled `ALL-RIGHTS-RESERVED` and `DYU-INTERNAL` to exercise the permission rules |
| Figures for R37 (`content/figures/`) | The author: a synthetic night scene, equalized with OpenCV | CC BY 4.0, with R37 |
| Sample contribution PDFs R35 and R38 (`content/samples/`) | The author, printed from Markdown written by the author | Same as the submissions they belong to |

**Not included:** any real lecturer's material, any student's real work, any exam, and any text from a commercial or OpenStax textbook.
Instructors appear as 示範教師 A/B (Demo Lecturer A/B), and the demo personas are fictional. About identifies the individual participant. Catalogue citations identify the published authors.

## 3. Records that point to outside works (no text stored)

| Record | Work | Why it is only a record |
| --- | --- | --- |
| R27 | OpenStax, *Principles of Accounting, Volume 1: Financial Accounting* (CC BY-NC-SA 4.0), https://openstax.org/details/books/principles-financial-accounting | The project keeps a link and an author-written description only. Both ingestion and external AI use are disabled. |
| R36 | OpenStax, *University Physics Volume 3*, §9.6 Semiconductors and Doping (CC BY-NC-SA 4.0), https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping | Same as R27 |
| R16, R17 | Sedra & Smith, *Microelectronic Circuits*; Neamen, *Semiconductor Physics and Devices* | Commercial textbooks: a bibliographic record and a description written by the author only |

The [accounting catalogue entry](https://openstax.org/apps/cms/api/v2/pages/303/) and [physics catalogue entry](https://openstax.org/apps/cms/api/v2/pages/95/) confirm the book licences. These fields do not verify the separate generative-use wording in the record notes. Check the current policy and exact section before changing how these works are used. The two commercial records have no edition, ISBN or catalogue URL. See [the review](docs/CONTENT_AUDIT.md#metadata-and-source-checks).

The record notes carry OpenStax's line "Access for free at openstax.org". The OpenStax name appears only to identify the publisher; OpenStax logos and book covers are not used.

## 4. Public facts about DYU

The [DYU directory](https://www.dyu.edu.tw/overview.html), departmental ColleGo listings and programme plans support Chinese names. See [the source register](docs/CONTENT_AUDIT.md#metadata-and-source-checks). R06 and R07 rely on the [108-entry Electrical Engineering plan](https://ee.dyu.edu.tw/provision-slick/files/ee202001203342-pdf.pdf). Multimedia Digital Content uses its [113 plan](https://mdc.dyu.edu.tw/files/113Program-240627.pdf). Course associations and semesters are illustrative. The author created the app icon. No DYU logo is used.

## 5. Model (downloaded by the browser, not distributed)

`Xenova/multilingual-e5-small` (ONNX conversion of `intfloat/multilingual-e5-small`), MIT License, revision `761b726dd34fb83930e26aab4e9ac3899aa1fa78`. The browser downloads it from Hugging Face only after the user agrees. Model files are not in the repository or the ZIP.

## 6. Third-party software in the web app

| Package | Version | License |
| --- | --- | --- |
| react, react-dom | 19.3.1 | MIT |
| react-router-dom | 7.18.7 | MIT |
| @radix-ui (checkbox, dialog, dropdown-menu, radio-group, switch, tabs) | 1.x–2.x | MIT |
| zustand | 5.1.0 | MIT |
| katex (including its fonts) | 0.16.47 | MIT |
| lucide-react | 0.544.0 | ISC |
| pdfjs-dist | 4.10.38 | Apache-2.0 |
| @huggingface/transformers | 3.8.1 | Apache-2.0 |
| onnxruntime-web (served from `public/ort/`, copied at build time) | 1.22.0-dev | MIT |

The table covers selected runtime packages. The [lockfile](package-lock.json) also lists platform-specific sharp/libvips components with LGPL terms and entries such as tar under BlueOak-1.0.0. Lockfile presence alone does not establish inclusion in a browser bundle. Check the actual distribution and its notices before redistribution. Build and test tools are separate from the deployed application.

## 7. Fonts (loaded from Google Fonts, not distributed)

IBM Plex Sans, IBM Plex Mono, Noto Sans TC and Noto Serif TC: SIL Open Font License 1.1. Without internet access the app falls back to system fonts.
