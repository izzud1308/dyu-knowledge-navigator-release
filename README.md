# 大葉知識導航 DYU Knowledge Navigator

Student competition prototype for the Da-Yeh University × D∞ Academy "My AI Smart Campus" competition.
**Not an official Da-Yeh University service.** People, lecturers and most materials are fictional or synthetic; the
About page in the app lists what is real and what is simulated.

Search course materials and student notes by concept, in Chinese or English, and open the exact slide or page.

## Public snapshot

[Project Pages address](https://izzud1308.github.io/dyu-knowledge-navigator-release/) · [Deployment status](https://github.com/izzud1308/dyu-knowledge-navigator-release/actions/workflows/deploy.yml)

The workflow uses the repository name to set the deployment path. Earlier audit and QA reports cover development builds.
The release excludes private competition slides, the student number and raw browser logs. The student workbook is blank.
The [licensing disclosure](LICENSES.md) explains which materials can be reused. The author has not selected a software license.

## Run it

Needs Node.js 20 or later (Windows, macOS or Linux).

For the reproducible release build use Node.js 22 and `npm ci` from the directory containing `package-lock.json`.
Linux users who only need the browser runtime can set `ONNXRUNTIME_NODE_INSTALL_CUDA=skip` before installation to avoid
the optional native GPU download. Run `npm run build` before `npm run preview`.

```
npm install
npm run dev        # http://localhost:5173
npm test           # harness baselines, permission (leak) tests, i18n keys
npm run build      # static site in dist/ (set VITE_BASE=/dyu-knowledge-navigator-release/ for GitHub Pages)
```

## How search works

- **Keyword + concepts** (always on): BM25 over Chinese words and bigrams and English words, with the bilingual concept
  glossary in `content/atlas/`. Same code in the app and in the test harness: `src/search/core.mjs`.
- **Hybrid** (when the model is ready): the multilingual-e5-small model (q8) runs in a Web Worker in your browser.
  After opt-in, the browser downloads about 135 MB from Hugging Face and caches the model. Every file is checked
  against the pinned revision and its sha256 (`src/search/model-manifest.json`) before it is used. Your queries never
  leave the device. If the model cannot load, search keeps working in keyword + concept mode and says so.
- **Source excerpts** quote sentences from the permitted passages word for word. Nothing is generated.

The demo covers **19 courses across three colleges**. On the author’s [held-out queries](eval/results-heldout.md),
an expected item appeared in the top three for 11/25 in keyword mode and 18/25 in hybrid mode.
Both modes got 2/7 English-to-Chinese queries and incorrectly returned R29 for the unsupported Python-loop query B01.
Cross-language search depends on supported concepts and glossary mappings. The competition build uses no LLM.

The browser filters results for fictional personas. The static corpus includes the simulated restricted text, so
a university deployment must enforce permissions on a server before sending any material to a browser.
Use the [content audit](docs/CONTENT_AUDIT.md) for outstanding decisions and the
[student protocol](docs/USER_TESTING_PROTOCOL.md) for a voluntary study. Store filled records outside this repository.

## Data and scripts

| Command | Does |
| --- | --- |
| `npm run data:build` | `content/` → `public/data/*.json` (no model needed) |
| `npm run data:embed` | Passage vectors → `public/data/vectors.bin` and concept vectors → `public/data/concept-vectors.json`; reuses unchanged ones. Needs the model in `models/` (or `ALLOW_DOWNLOAD=1` for the passage step) |
| `npm run i18n` | `docs/design/UI_COPY.md` → `src/i18n/*.json` |
| `node scripts/browser-test.mjs` | Real-browser test with an installed Chrome: first visit, cache, phone layout, failures |
| `node scripts/calibrate.mjs eval/vectors-browser.json` | Evidence threshold τ on the development queries |

Model files (`models/`), `node_modules/`, `dist/` and `public/ort/` are never committed or zipped.

## Documents

Start with `docs/PROJECT_STATE.md`, then `docs/design/CLAUDE_CODE_HANDOFF.md`. Test results are in `eval/`; the final QA and
submission-readiness report is `docs/FINAL_QA_REPORT.md`; the AI enhancement report is `docs/AI_ENHANCEMENT_REPORT.md`.

## Checks

```
npm test                          # harness baselines, leak tests, i18n keys
npm run eval:hybrid               # browser hybrid regression from committed vectors (no model needed)
npm run eval:heldout              # held-out questions (eval/heldout.json), never used for tuning
npm run eval:ai                   # AI enhancements (D-78): concept suggestions by meaning, from committed vectors
npm run preview                   # then, in another terminal, against http://localhost:4173/:
npm run test:routes               # every route, zh and en, 1280 × 720, 820 × 1180 and 390 × 844
npm run test:e2e                  # contribute → review → searchable (add -- --hybrid for semantic mode)
node scripts/ui-check.mjs         # My Space, Insights filters, Settings
node scripts/browser-test.mjs     # model download, cache, fallbacks, phone layout
```

The browser scripts need an installed Chrome (`CHROME=/path/to/chrome` if it is not found).

For a fresh keyword comparison use `node harness/run.mjs --tag test-keyword` followed by
`node harness/verify.mjs eval/results-test-keyword.json`. The historical keyword snapshot predates an indexed
caption edit. See the [score comparison](docs/FINAL_INDEPENDENT_AUDIT.md#why-the-keyword-scores-changed).
Keep private competition slides and any filled study sheets outside Git and the deployed site.

## Licenses

See `LICENSES.md`: demo content licenses, OpenStax links and textbook catalogue descriptions, public DYU sources, the
embedding model (MIT, downloaded by the browser), third-party packages and fonts. The license for the project's own code
is still to be chosen by the author.
