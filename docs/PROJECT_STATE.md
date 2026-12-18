# PROJECT_STATE: DYU Knowledge Navigator 大葉知識導航

**Read this first.** It is the entry point and source of truth for the project, for people and for Claude Code.
Last updated 2026-12-14 · Checkpoints A–D complete · E documentation verified · F release candidate

---

## 1. Snapshot

| Item | State |
| --- | --- |
| Competition | Da-Yeh University × D∞ Academy, "My AI Smart Campus Innovative Application Competition". Individuals or teams of 1–2 students; this is an individual entry (D-76). |
| Deadline | **Fri 18 Dec 2026, 23:00 Taiwan time.** Plan to submit by 18:00 Taiwan. |
| Submission | Registration form plus one ZIP **≤ 10 MB** (presentation, video, source, other files). The form needs a ≤ 50-character description of a *campus administrative process issue*. Presentation length, video length, language and scoring rubric are not specified. |
| Product | **DYU Knowledge Navigator**: concept-first discovery of DYU academic material across courses, semesters and departments. It has three pillars (Discovery, Repository, Atlas) on one data model, plus governed student contributions. |
| Framing | Submitted under **Smart Campus Administration** (resource management, licensing, knowledge preservation, academic support), with **Smart Campus Life** as the student value |
| AI approach | Real in-browser hybrid retrieval (BM25 + multilingual embeddings) over a precomputed index, plus extractive source excerpts that quote the sources word for word, plus concept suggestions by meaning for contributions (D-78, same model). **No LLM in the competition build** (D-55); the guarded LLM layer stays designed for later. Works without any external AI service. |
| Interface | Traditional Chinese (zh-TW) by default, with a complete English interface (D-44) |
| Demo | English narration with burned-in zh-TW subtitles (D-52). Public static deployment approved (D-54). |
| Problem description | Option C (D-53): 課程教材與學習資源缺乏全校統一的管理、授權與檢索機制，跨課跨學期查找困難。 (37 characters) |
| Phase | Checkpoints A–D are complete. The E review materials are ready (D-80). F integrates the local candidate and records fresh QA (D-81). Human review and student testing remain open. Video remains deferred under D-74. |
| Main demo (D-57) | 陳同學 asks 「照片太暗、對比度很低，怎麼讓細節變清楚？」 → 數位影像處理 and 色彩學 material; the Concept Atlas connects it to 統計學(一) and 工程數學 (three colleges). Semiconductor and accounting material remain as examples and regression tests. |
| Code | [Public snapshot](https://github.com/izzud1308/dyu-knowledge-navigator-release) on `main`. Check the [Pages workflow](https://github.com/izzud1308/dyu-knowledge-navigator-release/actions/workflows/deploy.yml) for deployment status. The records below describe the earlier development builds. |

**Project references** are indexed in section 2. The design specifications and reference renders are in `docs/design/`.

**Implementation phase checkpoints (D-77 to D-81).** The table distinguishes documentation from human approval and field testing.

| Checkpoint | Scope | State |
| --- | --- | --- |
| A | P0-1 to P0-5 in the product (participant, overflow, consent, AI labels, coverage), P1-4 error boundary, P1-5 enforcement note, P1-6 results-list accessibility; tests corrected to measure the requested width | Done 12 Dec: `npm test` 8/8, TypeScript, build, routes 138 views at 3 widths × 2 languages (only the deliberate 404 page is short), browser test, keyword and hybrid contribution E2E, axe 0 on 10 routes |
| B | P1-2/P1-3 held-out set, runner and results with browser query vectors | Done 12 Dec: `eval/results-heldout.md`, reproduced by `npm test` |
| C | §11 AI enhancement: at most two capabilities, each with its own evaluation | Done 12 Dec (D-78): concept suggestions by meaning built and evaluated; course suggestion by nearest resources rejected; viewer relations and concept relations deferred. `npm test` 12/12; keyword and hybrid contribution E2E |
| D | Presentation rebuild (P0-5, P1-1, P1-2, §4) | Done 12 Dec (D-79). Supplied deck updated and verified, 12 editable slides with notes and a 12-page PDF of 843,818 bytes. [Presentation QA](PRESENTATION_QA.md) and [rehearsal guide](DEMO_PLAN.md#4-competition-presentation). |
| E | Content review checklist, user-test protocol, QA report, audit and roadmap updates | Documentation complete locally on 12 Dec (D-80). [All 33 resources](CONTENT_AUDIT.md) accounted for. [20 Engineering entries](CONTENT_REVIEW_CHECKLIST.md) await human verification. [Protocol](USER_TESTING_PROTOCOL.md) and [blank workbook](USER_TESTING_RESULTS.xlsx) ready. No student results. [Verification report](CHECKPOINT_E_REPORT.md). |
| F | Full verification, ZIP, commit, push, live check | Local candidate verified on 12 Dec (D-81). Tests 12/12, TypeScript, production build, both contribution modes, 138 route checks and 40 accessibility scans. Private packaging and the public deployment have separate verification records. |

---

## 2. Spec pack index (the 19 Phase 3 deliverables)

| # | Deliverable | Where |
| --- | --- | --- |
| 1 | Final product definition | PRODUCT_SPEC.md §1 |
| 2 | Product requirements document | PRODUCT_SPEC.md (all) |
| 3 | Core product differentiation | PRODUCT_SPEC.md §2 |
| 4 | Feature priority matrix (P0, P1, P2, Future) | MVP_SCOPE.md §2–5 |
| 5 | Information architecture | PRODUCT_SPEC.md §8 |
| 6 | User roles and journeys | PRODUCT_SPEC.md §4–5 |
| 7 | AI architecture | AI_ARCHITECTURE.md §1–4, §6, §8–12 |
| 8 | Search and retrieval workflow | AI_ARCHITECTURE.md §5 |
| 9 | Knowledge Atlas architecture | AI_ARCHITECTURE.md §7; DATA_SCHEMA.md §3 |
| 10 | Database and metadata schema | DATA_SCHEMA.md |
| 11 | Demo dataset specification | DEMO_DATA_SPEC.md |
| 12 | Technology stack comparison | IMPLEMENTATION_PLAN.md §1 |
| 13 | Recommended prototype architecture | IMPLEMENTATION_PLAN.md §2 |
| 14 | Future university deployment architecture | IMPLEMENTATION_PLAN.md §3; AI_ARCHITECTURE.md §12 |
| 15 | Copyright and permission framework | GOVERNANCE.md |
| 16 | Evaluation plan | EVALUATION_PLAN.md |
| 17 | Development roadmap | IMPLEMENTATION_PLAN.md §5 |
| 18 | Competition demo plan | DEMO_PLAN.md |
| 19 | Updated decision log | This file, §3 |

**Phase 4 deliverables** (in `docs/design/`):

| Deliverable | Where |
| --- | --- |
| Design direction, principles and design system | DESIGN_SYSTEM.md; design system artifact |
| Design tokens | tokens/tokens.json, tokens.css, tailwind-theme.css, components.css |
| Navigation structure and routes | UI_SPEC.md §1 |
| Global search behavior and search result design | UI_SPEC.md §2, §4 |
| Document viewer design | UI_SPEC.md §5 |
| Explorer, course and Concept Atlas pages | UI_SPEC.md §6–8 |
| Contribution and review workflows | UI_SPEC.md §9–10 |
| My Space, Insights, Settings, About | UI_SPEC.md §11–13 |
| Phone layouts | UI_SPEC.md §14 |
| Cross-screen consistency rules | UI_SPEC.md §15 |
| Interface strings (zh-TW and English) | UI_COPY.md |
| Implementation handoff for Claude Code | CLAUDE_CODE_HANDOFF.md |
| Reference renders of every artboard | screens/ (19 PNG) |
| Demonstration strategy, dataset audit, search validation | DEMO_STRATEGY.md |
| Demo content, pending human review | 33 published records (29 full texts, four local descriptions). R05, R08 and R11 were never assembled. The three submission files are separate. |
| Reference search implementation and test results | `harness/` (search, run, verify, embed), `eval/` (all runs) |

---

## 3. Decision log

**Status values:**
- **Adopted:** plan on it.
- **Proposed:** recommended; proceeds unless you object.
- **Needs you:** listed in §4.
- **Superseded:** replaced by a later decision.
- **Open:** waiting on evidence.

### Phase 1 (10 Dec)
| Id | Decision | Status now |
| --- | --- | --- |
| D-01 | Treat Uedu as an external platform, not DYU infrastructure | Adopted |
| D-02 | Do not rebuild AI tutoring, quizzes, notes or study groups | Adopted. A *limited* document assistant scoped to retrieved sources is allowed (D-26). |
| D-03 | Hand off literature and textbook search to the library | Adopted (P1 library hand-off) |
| D-04 | Center the gap on discovery across courses, semesters and departments | Adopted. Confirmation from IT, library and Uedu is still useful. |
| D-05 | Use only public DYU data as real data | Adopted |
| D-06 | Show TronClass, SIS and sign-on as labeled, simulated connectors | Adopted |
| D-07 | Use EE and semiconductors as the demo domain | Adopted. You confirmed it as primary; other colleges are included (D-31). |
| D-08 | Treat Chinese–English search as a differentiator | Adopted (P0 cross-language) |
| D-09 | Keep the assignment organizer and research discovery low priority | Adopted. Organizer scope set by D-25. |
| D-10 | Choose the primary theme after the concept decision | Superseded by D-21 |

### Phase 2 (10 Dec)
| Id | Decision | Status now |
| --- | --- | --- |
| D-11 | Recommend R: concept-first discovery (C1 built on C3) | **Adopted.** You approved it and named it DYU Knowledge Navigator. |
| D-12 | Primary theme Smart Campus Life; secondary Administration | **Superseded by D-21** |
| D-13 | Demo domain EE and semiconductors | Adopted (see D-07) |
| D-14 | Cross-language search built into R, not a separate product | Adopted |
| D-15 | Hand off to the library and Uedu rather than rebuild them | Adopted |
| D-16 | Move student contributions to the roadmap | **Superseded by D-24** |
| D-17 | Drop C2, C6, C7; keep C8 as Facility backup | Adopted (C8 is no longer needed as a backup) |
| D-18 | Run the six quick tests before writing the proposal | **Open.** No results reported yet (EVALUATION_PLAN.md §11). |

### Phase 3 (10 Dec)
| Id | Decision | Rationale | Status |
| --- | --- | --- | --- |
| D-19 | One platform, three pillars (Discovery, Repository, Atlas) on one data model; central promise "find knowledge without knowing where it is; it doesn't leave with graduates" | Your Phase 3 direction; avoids three half-products | Adopted |
| D-20 | AI level **B+**: real hybrid retrieval with precomputed embeddings in the browser; optional LLM off by default | Demonstrable without keys or credits; honest "semantic" claim; works offline | Adopted. The LLM layer is not in the competition build or the video (D-55). |
| D-21 | Submit under Smart Campus Administration; present student value as Smart Campus Life | The form asks for an administrative process issue; you asked to strengthen this angle | Adopted |
| D-22 | Stack: Vite + React + TypeScript static SPA, hash routing, Tailwind + shadcn/ui, Transformers.js `multilingual-e5-small` (q8) in a Web Worker, no backend | Simplest reliable option for Windows, Claude Code and a 10 MB ZIP | Adopted (pack approved 11 Dec), with D-40, D-47 and D-56 |
| D-23 | Retrieval: custom BM25 with `Intl.Segmenter` + bigrams; reciprocal-rank fusion; transparent boosts; no cross-encoder in the prototype | Explainable "why matched"; small; a reranker is too heavy for the browser | Adopted (pack approved 11 Dec) |
| D-24 | Student contributions **in the prototype**: six-step wizard, local processing, review → indexed | Your requirement; shows the ecosystem and governance | Adopted |
| D-25 | Organizer = collections with optional due date and checklist (P1); calendar (P2); full tracker (Future); no claims about official submission | Keeps the "organize" part of the loop without rebuilding the LMS | Adopted; designed in UI_SPEC.md §11 |
| D-26 | Document assistant scoped to retrieved passages; extractive by default; optional LLM with a code-level citation guard | Avoids a generic chatbot; no fabricated citations | Adopted in part: the extractive mode is P0 and shown automatically (D-43); the LLM mode is deferred (D-55) |
| D-27 | OpenStax resources become **link-only records** (no text, embeddings or prompts) | OpenStax pages forbid ingestion into LLM or generative AI offerings without permission | Adopted |
| D-28 | External AI receives only passages marked `external_ai_ok` (team CC BY content, CC BY-SA excerpts). Never NC, internal or restricted material. | License and privacy safety; free-tier providers may use inputs to improve their products | Adopted |
| D-29 | Restricted-access demo uses synthetic content only; client-side enforcement is labeled as a demonstration; partitions are loaded per persona | A static site cannot protect files; honesty | Adopted |
| D-30 | Atlas stored as relational JSON (future: PostgreSQL); no graph database | Small graph, 1–2 hop queries | Adopted |
| D-31 | Synthetic materials mapped to verified course names, with banners, placeholder instructors and simulated offerings. Content in Engineering, Management, and Design and Arts. International College at unit level. | Realistic search without inventing official material | Adopted |
| D-32 | 16 requested pages merged into 9 core screens plus Insights, Settings and About | Less navigation; search-first | Adopted; all 12 screens designed in Phase 4 |
| D-33 | Video: S1 + S4, S2, S5, plus a coverage view, ≈ 2:30 | Strongest real capabilities in the least time | Superseded by D-68 for the video structure; originally adopted, with D-43, D-50 and D-52 (DEMO_PLAN.md §2) |
| D-34 | ZIP plan ≈ 9.2 MB (video ≤ 5.5, PDF ≤ 1.8, source ≤ 0.8, data ≤ 0.8, docs ≤ 0.3); no model weights; `dist/` only if room | 10 MB limit with margin | Adopted |
| D-35 | Problem description: option A (48 characters) recommended; C as the strictly observed alternative | DEMO_PLAN.md §6 | **Superseded by D-53** (you chose C) |
| D-36 | Keep the MIT OCW excerpt (CC BY-NC-SA, not sent to external AI). Switch it to a link record if the team considers a prize competition commercial use. | Adds a credible open English source | Adopted (pack approved 11 Dec); the commercial-use question stays with the team (§4) |
| D-37 | Use a darker text shade of the green (e.g. #087B61) for small text and buttons; keep #098C6E for large accents | #098C6E reaches only 4.21:1 on white (below 4.5:1 for normal text) | Adopted (D-39) |

### Phase 4 (11 Dec)
| Id | Decision | Rationale | Status |
| --- | --- | --- | --- |
| D-38 | Visual direction "academic editorial + precise tool": serif page titles (Noto Serif TC), IBM Plex Sans and Noto Sans TC for the interface, a paper-and-ink palette built on DYU green, search as the centerpiece | Credible for a university, clearly more modern than the current site, and not a generic SaaS dashboard | Adopted |
| D-39 | Color tokens: jade (brand #098C6E; text and buttons jade-700 #087B61), ink neutrals, amber only for demo or synthetic content, pencil blue-grey only for AI suggestions, highlighter yellow only for matches; all pairs measured | One meaning per color; WCAG AA (DESIGN_SYSTEM.md §3.2) | Adopted |
| D-40 | Fonts load from Google Fonts at runtime (Plex Sans and Mono, Noto Sans TC, Noto Serif TC) with system fallbacks; no font files bundled | The serif titles and Plex need webfonts; Chinese fonts would break the ZIP budget; Google slices CJK fonts by unicode range. Changes the Phase 3 "system fonts only" row. | Adopted |
| D-41 | Navigation: top bar on desktop (no sidebar), bottom tab bar on phones, `/` or Ctrl K for quick search | Keeps the full 1280 width for results and the viewer; search one key away | Adopted |
| D-42 | Search filters as a chip bar above the results instead of a left facet rail | Leaves the side column for source excerpts and keeps excerpts readable at 1280 | Adopted |
| D-43 | Extractive source excerpts (來源摘錄) appear automatically on the results page: P1-01 Mode A becomes P0-16 | Your priority on source-grounded answers; shows real AI value with no generated text | Adopted |
| D-44 | Complete English interface: P1-07 becomes P0-17 | Your decision: zh-TW default with a complete English toggle | Adopted |
| D-45 | Viewer in three zones (page rail, document, info panel) with a match bar and a citation box | Evidence in context, with rights and provenance visible without scrolling | Adopted |
| D-46 | Explorer as Miller columns (college → unit → detail) | Shows the real structure of all 45 units in one view | Adopted |
| D-47 | Concept graph drawn with a fixed-slot layout (HTML + SVG), not React Flow; React Flow only if P2-06 (global map) is built | One-hop and two-hop graphs need no physics or library; smaller bundle; exact match to the design | Adopted |
| D-48 | Contribution wizard: AI suggestions shown as pencil (dashed) chips that the student confirms to ink (solid); the license step has no default and no AI suggestion | Makes human confirmation visible; license decided only by the student | Adopted |
| D-49 | Review as a split view (queue and detail) with a six-item checklist; one seeded flagged submission (SUB-SEED-01, 「期中考古題整理」) so integrity flags are visible | Shows governance without waiting for a bad upload; the seed is synthetic and never approved in the demo | Adopted |
| D-50 | Record the video with a 1280 × 720 viewport at 100% browser zoom (was 110–125%); sharpen with OS display scaling and editor zoom-ins | Browser zoom would switch to the narrower tablet layouts and differ from the design | Adopted |
| D-51 | Wordmark: 知 seal + 大葉知識導航 / DYU Knowledge Navigator; DYU's official logo and emblem are not used | Avoids implying an official service | Adopted |
| D-52 | Narration in English with burned-in Traditional Chinese subtitles | Your decision | Adopted |
| D-53 | Problem description: option C (37 characters) | Your decision; closest to the Phase 1 evidence | Adopted |
| D-54 | Public static deployment with synthetic, original and appropriately licensed open content only | Your decision; easiest for judges | Adopted |
| D-55 | No LLM in the competition build. Settings shows AI explanations as not enabled; About lists them as 未啟用. The Mode B design and the citation guard stay documented for later (F-14). | Your decision: prioritize hybrid retrieval and extractive, source-grounded answers | Adopted |
| D-56 | Use Radix primitives directly with the design-system CSS instead of shadcn/ui's pre-styled components | The design system ships its own component styles; shadcn/ui would add a second, conflicting token set | Adopted |

### Phase 4 revision: demonstration strategy (11 Dec)
| Id | Decision | Rationale | Status |
| --- | --- | --- | --- |
| D-57 | Main demo: the "photo too dark" image-enhancement thread with P-CHEN and the query 「照片太暗、對比度很低，怎麼讓細節變清楚？」. The MOSFET example becomes S6 (technical depth, regression). | Scored highest of 7 candidates (DEMO_STRATEGY.md §3). Understandable to any judge; one topic connects three colleges. Tested: top 3 R37, R31, R30, with three verbatim excerpts. | Adopted |
| D-58 | Smallest content additions: R37 (DIP slides + a computed figure), R38 (contribution sample), concepts K-HIST and K-ENHANCE, 4 curated edges, provenance `bibliographic`. R35 stays as a second sample for regression. | One resource on the topic was not enough; K-HIST bridges Statistics and Image Processing | Adopted |
| D-59 | Concept Atlas demo concept: 直方圖等化. The one AI-inferred edge is shown as illustrative until the build computes it. | Every node names its college; prerequisites are curated, textbook-standard relations | Adopted |
| D-60 | Multilingual demo: Linh asks "What is the difference between PVD and CVD?" | Tested (keyword + concept): the 3 listed results are Chinese slides (R09), a Chinese note (R10) and the bilingual glossary (R21), with 2 verbatim excerpts from R09; keeps engineering visible without repeating the main topic | Adopted |
| D-61 | Homepage: 4 tested examples from 4 programmes in 3 colleges; placeholder 「用自己的話問，或輸入概念、課程」 | Shows a university-wide platform and invites natural questions | Adopted |
| D-62 | Coverage demo: cross-college data, image and statistics table (plus the devices table); the coordinator persona is university-wide (simulated 教務處) | The administration story should cross departments | Adopted |
| D-63 | Search refinements found by testing are part of the design (AI_ARCHITECTURE.md §5.2a). `harness/search.mjs` is the reference implementation. | Removed false matches (曝光 → lithography; 調整 → accounting), noise bigrams, and record length bias | Adopted |
| D-64 | PDF text must be normalized (NFC, then NFKC on CJK radical blocks) | Chrome-made PDFs gave radical look-alikes for 11 common characters | Adopted |
| D-65 | Formats: MVP = Markdown or text (build) and born-digital PDF (uploads). PPTX and DOCX are feasible (prototype) but future. Scanned PDF and binary PPT are not supported. | Do not claim untested formats | Adopted |
| D-66 | Schedule weekdays corrected: 11 Dec 2026 is a Friday (Fri 11 … Fri 18) | The Phase 3 table was off by one day | Adopted |
| D-67 | Listing rule: a result is listed only if a passage can show why it matched (concept, curated part, query word, or hybrid sim ≥ τ); why-signals show words, not bigrams; coverage counts follow the viewer's permissions | Before it, alias bigrams listed unrelated resources (物理 in 半導體物理 for the PVD question), and the coverage table counted course-restricted R14 against UI_SPEC §12. No check changed (84 / 90) | Adopted |
| D-68 | Final demonstration structure: deep dive A (陳同學, dark photo) plus three short demonstrations: business (unusual transactions → Python course), engineering (Linh, PVD vs CVD), design (signed-out visitor → English AI-interface checklist). Core message "One University. Every Discipline. One Search." Replaces D-33's video structure | Second review on 11 Dec: everyday accounting questions rank the right passage first but fail the evidence gate in keyword mode (E-ACC1–3), so A stays primary; the three supporting queries pass every check (DEMO_STRATEGY.md §9) | Adopted |
| D-69 | Hybrid retrieval tested: multilingual-e5-small q8, RRF k = 60, evidence threshold τ = 0.86 (calibrated on 4 positive and 8 negative development queries, English and Chinese). The video is recorded in hybrid mode; the business demonstration becomes 「公司付了這個月的水電費，帳要怎麼記？」 with 「怎麼找出帳上金額異常的交易？」 as the no-model fallback | Hybrid passes 117 / 124 checks against 110 for keyword mode, fixes the everyday questions (C-IMG1, E-ACC1–3, E-UX1) and keeps 0 leaks; regressions Q02 and the 記帳 expansion are documented (DEMO_STRATEGY.md §7.4, §9.7) | Adopted |
| D-70 | App build started: `harness/search.mjs` split into `src/search/core.mjs`, run unchanged by the app and the harness; embedding Web Worker that downloads the pinned model files itself, checks size and sha256, caches them and loads Transformers.js with remote downloads off; ONNX Runtime served with the site (no CDN); every text embedded one per call; τ kept at 0.86 after recalibration on browser vectors (0.85 rejected: it lists R20 投影片 5 for the main demo); phones reporting under 4 GB of memory, or Save-Data, start in keyword + concept mode. Copy: `ref.slide`/`ref.page` without the total, new `ref.of`, `lang.content.*`, `concept.card.parts`, `dev.notBuilt` (placeholder, remove before submission); About privacy text no longer names jsDelivr | Browser validation (DEMO_STRATEGY.md §7.7): q8 vectors depend on their batch; browser and Node vectors differ slightly; the tab reaches about 1.1 GB with the model loaded | Adopted |
| D-71 | The semantic model downloads only after the user agrees (「啟用語意搜尋？」 card on Home and Search, or Settings). A model already in the browser cache loads by itself; keyword + concept search works the whole time. Model status separates downloading (real bytes) from preparing (loading from the cache). UI_COPY.md gains a 'Build additions (D-71)' table (viewer fields, citation format, consent, singular excerpt notes, passage 'show more', all-rights badge) | 135 MB is a large unasked download on metered or phone connections, and the loaded model needs about 1 GB of tab memory (DEMO_STRATEGY.md §7.7); live QA on 11 Dec showed 「下載中 100%」 while loading from the cache. Supersedes UI_SPEC.md §2 'the download starts when the first page is idle' | Adopted |
| D-72 | Contribution and review built: R38 is created from the real sample PDF (pdf.js in the browser), suggestions are dictionary aliases and shared course concepts, the reviewer approves with the six-item checklist, and approval rebuilds the index (and embeds the new passages one per call when the model is ready). The semantic duplicate threshold is 0.97, not 0.92; the TF-IDF placeholder keeps 0.92. The explorer lists all 45 units from DYU's overview (`content/atlas/units_overview.json`); course relations and unit sources are written from DEMO_DATA_SPEC.md §3–4 | e5 scores are compressed: different notes on the same topic score 0.91–0.93 and would all be flagged at 0.92, while a copy missing a line scores 0.98 (measured 11 Dec). End-to-end run: after approval the note is first for Q23 and second for Q24 in keyword mode, first for Q24 in hybrid mode ([QA summary](FINAL_QA_REPORT.md#release-verification)) | Adopted |

### Implementation decisions (12 Dec)

| Id | Decision | Date or status |
| --- | --- | --- |
| D-73 | Consistency pass against MVP_SCOPE and UI_SPEC (12 Dec): My Space renames collections and changes or clears due dates (UI_SPEC §11); Insights filters by unit, semester and access, and every count and gap follows the filters (§12); Settings adds the result-language preference (a stable reordering of results, not a filter), text size and clearing history and collections (§13); About explains the five search steps; each Explore unit shows where its course names come from (§6). The browser hybrid regression is reproducible from committed files: `eval/browser-query-vectors.json` + `public/data/vectors.bin` → `scripts/assemble-vectors.mjs` → `npm run eval:hybrid` (116 / 124, also in `npm test`). An approved note's passage vectors are saved with the submission, and hybrid searches wait until every passage has a vector, so a new note is never ranked without one (Q23 and Q24 list the note first in both modes). | 12 Dec |
| D-74 | The explanatory video is postponed to a separate stage (12 Dec). This stage delivers the presentation (12 slides, PPTX with speaker notes and PDF ≤ 1.8 MB), the source ZIP, the deployed site and `docs/FINAL_QA_REPORT.md` as separate files. The final submission ZIP (presentation, video, source, ≤ 10 MB, IMPLEMENTATION_PLAN.md §7) is assembled once the video exists. DEMO_PLAN.md keeps the video script and production specification. | 12 Dec |
| D-75 | Content and copyright review (12 Dec). The open-licensed excerpts R05 (MIT OCW) and R08, R11 (Wikipedia) were never assembled, so the demo holds no third-party text: only team-written content plus four records (R16, R17 textbooks; R27, R36 OpenStax links). R36's book is CC BY-NC-SA 4.0 (OpenStax page checked), not CC BY 4.0; R27 and R36 now link to openstax.org. About's source list and its real-or-simulated rows match the build (AI-inferred concept relations: not enabled; contribution suggestions come from the glossary). `LICENSES.md` lists content, records, public sources, the model, packages and fonts. The review page no longer says the build will switch to vectors. | 12 Dec |
| D-76 | **Individual entry** (12 Dec): one participant, Izzudin Priyambodo, Electrical Engineering, Da-Yeh University (the poster allows 1–2 students). The student ID goes on the registration form, not on the public site or repository. The product still says "the team" and the About page and deck still show placeholders (checked on the earlier build and its site). **Independent audit** (`FINAL_INDEPENDENT_AUDIT.md`, `IMPROVEMENT_ROADMAP.md`): on 37 new held-out questions, hybrid search puts a right answer in the top 3 for 18 of 25 and keyword mode for 11 of 25, and neither answers any of 11 off-topic questions; English → Chinese works only through the glossary (2 of 7); FINAL_QA_REPORT's "no overflow at 390 × 844" is refuted for Home (the test cannot detect it under mobile emulation); several rule-based features are labelled AI. No changes are made until the participant prioritises the roadmap. | 12 Dec |
| D-77 | **Implementation phase** (12 Dec, following the original audit). **P0:** participant information (About: name, department, university, individual entry; the student ID is not in the repository or on the site); every "team" reference in the product, content notes and documents now names the author (historical decision rows unchanged); phone and tablet overflow fixed in the layout (Home atlas preview, query chips and mode line, top bar at 768–1099 px, course actions, My Space to-do input), and the route and browser tests now measure overflow against the requested viewport width (under mobile emulation the old check compared the page with itself); the consent card leads with the benefit, then the 135 MB download and memory, and the weak-results state offers semantic search when it is off (explicit consent kept, nothing downloads by itself); AI labels corrected: glossary suggestions are 「詞表比對」, course relations are 「依共同概念計算」, the AI-inferred legend is gone because no such edges exist; the weak state counts 3 colleges and 19 courses from the data. **P1:** bilingual error boundary with reload and home actions; About explains that permissions are enforced in the browser and that production needs server-side enforcement; the results list passes axe (listitem wrappers; 0 violations on 10 routes); held-out set `eval/heldout.json` and runner `harness/heldout.mjs` (`npm run eval:heldout`, reproduced by `npm test`), with query vectors made by the app's worker in Chrome: hybrid puts a right answer in the top 3 for 18 of 25, keyword mode 11 of 25; off-topic N01–N11 answered 0 of 11 in both modes; the edge case B01 is answered wrongly by both and is reported separately. Search core, model, τ and evidence gate unchanged. | Adopted |
| D-78 | **AI enhancement beyond search** (12 Dec, implementation brief §11): one capability built, others measured and not built. **Built:** concept suggestions by meaning in the contribution wizard (step 3) and in Review, only when the user has turned on semantic search: pages split into paragraph-sized segments, embedded in the existing worker, compared with 39 precomputed concept vectors (`scripts/embed-concepts.mjs`, `public/data/concept-vectors.json`, 80 KB); floor 0.87, margin 0.05, at most 3, chosen on a dev split by rules fixed in advance (`src/ai/config.ts`). **Evaluation** (`eval/results-ai.md`, `docs/AI_ENHANCEMENT_REPORT.md`, reproduced by `npm test`): on 16 everyday-wording test texts the expected concept is suggested for 9 (glossary 0 by construction); 0 of 4 off-topic texts get a suggestion; on 18 test resources the suggestions are more precise but find fewer curated tags than the glossary (0.765 / 0.667 against 0.661 / 1.0), and together they add 3 suggestions, none correct; Chrome and Node agree on 24 of 24 fixtures; the sample PDF gets 3 suggestions in 1.5 s, one of them wrong (生成式 AI). **Rejected:** course suggestion by nearest resources (2 of 16 right first, against 11 of 16 for the shipped rule). **Deferred:** related resources by meaning in the viewer; AI-inferred concept relations. No new model, host or package; search pipeline unchanged. Also fixed, found by new checks of the wizard with a file loaded: the course select overflowed step 3 at 390 px in English; the type and language selects had no accessible name; the step 2 text preview could not be scrolled by keyboard; Review's tab triggers pointed to a missing panel (axe now 0 on steps 1–6, done and Review); an attestation stored the wrong checkbox (no visible effect, all three are required). | Adopted |

### Presentation and content review (12 Dec)

| Id | Decision | Rationale | Status |
| --- | --- | --- | --- |
| D-79 | **Competition presentation** (checkpoint D). The individual entry uses the supplied deck. The student ID belongs on slide 1 and its matching PDF page only. Keep both exports outside the public repository. | The early workflow follows a shared note through review. The demo compares P02 in both modes, separates browser filtering from server security and reports held-out retrieval and tagging limits. Verification is in [PRESENTATION_QA.md](PRESENTATION_QA.md). | Verified 12 Dec |
| D-80 | **Checkpoint E · 12 Dec.** Record the preliminary content audit, author checklist, anonymous testing materials and evidence-based documentation updates. Leave indexed text and authoring notes unchanged until the author approves a specific correction. | All 33 reviewed at the preliminary level. No technical approvals. Both retrieval modes scored 2/7 on English-to-Chinese and returned R29 incorrectly for B01. The [held-out set](../eval/results-heldout.md) stays outside tuning. | Documentation verified locally. Human review and real testing pending. |
| D-81 | **Checkpoint F · 12 Dec.** Integrate D and E on the implementation branch, fix the keyboard skip link and retain the original retrieval configuration and historical evaluation files. | The [R37 comparison](FINAL_INDEPENDENT_AUDIT.md#why-the-keyword-scores-changed) reproduces every score difference. The [fresh QA](FINAL_QA_REPORT.md) records successful local execution. | Private candidate includes both unchanged presentation exports. Keep these and the release archive outside Git. The public snapshot has a separate Pages workflow. |
| D-82 | **Visual polish · 13 Dec.** Extend the three motion moments in the design handoff with short, nonblocking transitions on existing controls, pages and diagrams. Respect both reduced-motion preferences. | The visual review calls for clearer focus, a readable Atlas and a stronger search entry point. Keep the same academic relationships, retrieval and access rules. | Approved 14 Dec 2026 |
| D-83 | **Academic color system · 13 Dec.** Extend D-39 and D-82 with ivory surfaces and muted blue, lavender and sage accents for existing academic categories and resource types. Keep jade for actions and selection. | [Color roles and contrast](design/DESIGN_SYSTEM.md#3-color) preserve the reserved badge, highlighter and AI meanings. The Atlas uses existing domains and relationships without changing its geometry. | Approved 14 Dec 2026 |
| D-84 | **Contemporary Academic Hybrid · 14 Dec.** Refine D-38 using the existing D-40 families. Set serif display titles to 700 and their English companion titles to 500. Keep graph and interface labels in sans. | [Typography](design/DESIGN_SYSTEM.md#4-typography) uses weight to distinguish titles from excerpts. Explicit language tags improve Traditional Chinese fallback in the English interface. No changes to the font request or type sizes. | Approved 14 Dec 2026 |
| D-85 | **Academic content translation · 14 Dec.** Supersede the blanket source-only display rule for public catalog titles, search previews and reading. Keep the switch off by default and independent of interface language, filters and ranking. | Use existing bilingual titles and pre-generated, labeled text. Preserve original evidence and citations. Exclude restricted resources, nonconsenting bodies and user uploads. | Approved for release · 14 Dec. |
| D-86 | **Plain-language guides · 14 Dec.** Lead with everyday questions and bilingual, editorial explanations. Retain the academic definitions and the original sources. | Explain accepted links by ID, including incoming parts and extra steps. Guides never enter the index or override access. Directory and course examples are orientation only. | Approved for release · 14 Dec. |
| D-87 | **Concept v2 · 18 Dec.** Reposition from "AI search for course material" to "the layer between courses": TronClass runs each course; Navigator keeps what teachers and students choose to share, with a licence and a review, and links it across courses by concept ([CONCEPT_V2.md](CONCEPT_V2.md)). Home gets the new title and lead plus a 分享 → 審核 → 保存 → 找到 band; About gets 「與 TronClass 的分工」 (division of roles from public vendor material, an opt-in bridge marked as a proposal, the library and Academic Affairs as proposed owners, none contacted). Related-concept chips in the empty state now come only from passages that can show why they matched (宿舍怎麼申請？ no longer suggests 調整分錄). Search pipeline, τ, data and features unchanged. | Competitors advertise in-course AI answering; the governed cross-course layer is what no competitor documents. | On branch `concept-v2`, awaiting approval · 18 Dec. |
| D-88 | **Course bridge and LMS companion · 18 Dec (experiment).** Each course page shows 先修與後續: concepts the course assumes and where they lead, from the curated prerequisite edges, where DYU teaches them (cross-college badge) and the first material the persona may open. A simulated companion view (`#/companion/:id`) shows the same panel beside a generic learning-platform course page, labelled as not a TronClass screen and not connected. | Something that stays valuable even if TronClass adds university-wide search: curriculum links across colleges (數位影像處理 needs 傅立葉分析 from 工程數學), used every week from inside the course students already open. Built only on existing data; search unchanged. | On branch `experiment-bridge` (from `concept-v2`), awaiting approval · 18 Dec. |
| D-89 | **Lead with the student's moment · 18 Dec (branch refine-final, not deployed).** Home title becomes 「卡住的觀念，別門課教過。／AI 找到講它的那一頁。」; the lead names AI semantic search and the Atlas first, then the TronClass split and preservation. Course pages and the LMS Companion hide the 先修與後續 panel when a course has no curated prerequisite or follow-on (7 of 24 courses), instead of leading with an empty-state note. | A fresh review found the title spoke to people sharing material while the search box beside it speaks to students; the student's problem (stuck on something another course already taught) ties AI search, the Atlas, the bridge and the repository into one reason to come back. An empty first panel made a third of course pages look unfinished. | Accepted, deployed 18 Dec |
| D-90 | **TronClass wording · 18 Dec.** Public comparisons make no absolute claims about TronClass's limits or features: Home and About frame Navigator as complementary (cross-course discovery and preservation); the About table describes TronClass by its focus and leaves visibility, licence and review to the university's settings; AI features stay marked as vendor-advertised. | DYU's TronClass set-up is unverified; claims such as "only enrolled students" or "archived after the semester" were not supported. | Accepted |
| D-91 | **Curriculum intelligence · 18 Dec (branch curriculum-intel, not deployed).** Navigator becomes DYU's map of what is taught where and what depends on what. Students: each course page has a readiness check (the assumed concepts and up to three steps behind them; self-reported ticks kept in the browser) that turns unknown concepts into an ordered reading path, each step linking to the teaching course, a source page and an AI semantic search. Departments: a new 課程洞察 page computes possible prerequisite gaps and possible overlaps across departments from the demo course–concept map and accepted prerequisite edges, labelled as demo-derived and to be checked; a missing mapping is never presented as a missing topic. Home and navigation lead with the readiness question and the search → atlas → readiness → source loop. Repository, contribution, review and LMS Companion unchanged. | Search alone will become standard in TronClass and library tools; a DYU-owned map across departments, used by students before and during a course and by departments for curriculum review, keeps its value as those tools improve. | Accepted, deployed 18 Dec |
| D-92 | **Final refinement · 18 Dec.** (1) Wherever the search mode shows keyword mode before consent, a 啟用 AI 語意搜尋 button starts the model in one click (same consent as Settings; size and on-device note in its hint). (2) The content-translation switch moves to the top bar on every page, separate from the interface language; it shows pre-generated AI translations in both directions (Chinese → English, English → Chinese) from src/translations, labelled 「AI 譯文（預先產生）」, originals kept and citations unchanged. (3) Curriculum Insights shows gaps and overlaps as department → concept ← department flows instead of sentences. | First-time visitors must see the core AI capability without hunting for Settings; translation is useful on concept, course and curriculum pages, not only in search; the insights page read as prose. | Accepted, deployed 18 Dec |

---

## 4. Confirmed decisions and open items

**Confirmed by you at the start of Phase 4 (11 Dec):**
1. **Interface language:** zh-TW by default, with a complete English interface (D-44).
2. **Narration:** English, with Traditional Chinese subtitles (D-52).
3. **LLM** remains disabled. The competition build provides retrieval and verbatim source excerpts (D-43, D-55).
4. **Public demo:** yes, as a static site with synthetic, original and appropriately licensed open content (D-54).
5. **Problem description:** option C (D-53).

**Resolved 11 Dec:** the embedding model now downloads (huggingface.co → us.aws.cdn.hf.co, both allowed). Size and sha256 verified; hybrid retrieval tested in Node with τ = 0.86 (DEMO_STRATEGY.md §7.4), then in the app's worker in headless Chrome: first download, cache, failures, τ recalibrated on browser vectors (§7.7).

**Build status against MVP_SCOPE.md (12 Dec, after the consistency pass D-73):**

| Id | Feature | State | Where |
| --- | --- | --- | --- |
| P0-01 | Global search, `/` and Ctrl/⌘ K from any page | Built (the full command palette is P1 polish, not built) | Home, Search, App shortcut |
| P0-02 | Understanding chips | Built: concept chips can be removed and restored (core option `exclude`, harness unchanged) | Search |
| P0-03 | Hybrid retrieval with filters | Built; tested in Node and Chrome (DEMO_STRATEGY.md §7.4, §7.7) | Search |
| P0-04 | Passage results, exact unit, why matched | Built; Save, Cite, Similar work | Search |
| P0-05 | Cross-language retrieval | Built | Search |
| P0-06 | Resource viewer | Built: slide/page, match bar, figures, zoom, find, citation, info/rights/related, restricted and link-only variants | `#/r/:id` |
| P0-07 | Repository browse with facets | Built (type, semester, language, source type; unit from Explore) | Search, empty query |
| P0-08 | Contribution wizard | Built; sample PDF extracted in the browser; concept suggestions by meaning when the model is on (D-78) | `#/contribute/:step` |
| P0-09 | Review → approve → indexed | Built; end-to-end test `npm run test:e2e` (keyword) and `--hybrid`: the approved note is first for Q23 in both modes and for Q24 in hybrid (second in keyword mode, as UI_SPEC expects) | `#/review` |
| P0-10 | Explore hierarchy | Built: all 7 colleges and 45 units (official overview); each unit shows the source of its course names | `#/explore` |
| P0-11 | Course page | Built | `#/course/:id` |
| P0-12 | Concept page and graph | Built (fixed slots; no AI-inferred concept edges exist in the data yet) | `#/concept/:id` |
| P0-13 | Permissions and restricted stubs | Built in search, viewer, course, coverage; leak tests pass | — |
| P0-14 | Labels and About | Built; participant and browser-enforcement note (D-77) | `#/about` |
| P0-15 | Persona switcher and demo reset | Built | Top bar, Settings |
| P0-16 | Source excerpts | Built | Search |
| P0-17 | zh-TW and English | Built for every screen. Both dictionaries have 686 keys in the F check. | — |
| P1-02 | Related resources | Built by shared concepts (not by embeddings) | Viewer |
| P1-03 | Search history and suggestions | History built; type-ahead suggestions not built | My Space |
| P1-04 | Collections | Built (3 seeded): save, rename, due date (change or clear), checklist, export | `#/me` |
| P1-05 | Library hand-off | Partial: OpenStax records open the book on openstax.org (D-75); the two textbook records have no library catalogue link yet | Viewer |
| P1-06 | Curriculum coverage | Built (coordinator): unit, semester and access filters drive the totals, tables, gaps and pending list; restricted resources are counted only as 「另有 n 份修課限定資源，不計入」 | `#/insights` |
| P1-08 | Settings | Built: language, result-language preference (reorders, does not filter), semantic model, low-memory and data-saver, text size, clear history and collections, demo reset | `#/settings` |
| P1-09 | Responsive baseline | Built for every screen; every route checked at 1280 × 720, 820 × 1180 and 390 × 844 (emulated) in both languages, overflow measured against the requested width (D-77) | — |

**Release scope.** The [review report](CHECKPOINT_E_REPORT.md) lists the evidence and unresolved questions. The private release candidate excludes the deferred video (D-74). Real-phone, Safari, Firefox and clean Windows checks and the code licence decision remain open.

The full command palette, type-ahead suggestions, textbook catalogue links and AI-inferred concept edges remain outside this round.

Participant information is complete (D-76, D-77, D-79). About shows the name, department and university. Only the competition cover adds the student ID.

**Still open (not blocking the build):**
- The author reviews 20 Engineering entries. Lab supervisors should check R10, R12 and R13. Qualified subject reviewers should examine the other 13 entries. Refer licence and edition questions to the relevant publisher or librarian.
- The Chinese product name: 大葉知識導航 is used throughout the design. Say if you want a different name before the build reaches the About page.
- The Phase 2 quick-test results remain unavailable. The planned study with 5–10 currently enrolled DYU students has no observations yet. Keep completed recording sheets private.
- One verified International College course name, if you want content there.

---

## 5. Recommended final prototype scope (summary)

- **P0, must work in the demo:**
  - Global search with visible query understanding.
  - Extractive source excerpts on the results page (P0-16).
  - Complete zh-TW and English interface (P0-17).
  - Hybrid multilingual retrieval with filters.
  - Passage results with exact page or slide and "why matched".
  - Resource viewer with math.
  - Repository browse.
  - Explore, Course and Concept pages, with a provenance-labeled prerequisite graph.
  - Contribution wizard → review → indexed.
  - Permission-partitioned index with restricted stubs.
  - Real versus simulated labels and an About page.
  - Persona switcher.
- **P1, if on schedule:**
  - Related resources.
  - Collections with due date and checklist.
  - Library hand-off.
  - Curriculum coverage view.
  - Settings.
  - Responsive layout.
- **Simulated and labeled:** login and roles, TronClass/lecturer publishing, access requests, reviewer identity, persistence beyond this browser.
- **Not built:** real authentication, backend, OCR, PPTX/DOCX parsing, image search, analytics, LLM explanations (deferred, D-55).

Details: MVP_SCOPE.md.

---

## 6. Phase 4 design and handoff to the build

**Design in one paragraph:**
- An academic, editorial look with the precision of a tool: serif page titles, a calm paper background, DYU green used sparingly for actions and the current item.
- Search is the centerpiece. The results page shows what the system understood, why each passage matched and the exact slide or page, with the source excerpts panel beside the results.
- Trust is made visible with two visual languages:
  - Amber marks demo, synthetic and simulated content.
  - Pencil (dashed blue-grey) marks AI suggestions until a person confirms them in ink.

**Where it lives:**

| What | Where |
| --- | --- |
| Specifications, tokens, renders | `docs/design/` (index in §2) |

**Start the build with** `docs/design/CLAUDE_CODE_HANDOFF.md`. It has the setup, the component contract, the build order, QA steps, the updated `CLAUDE.md` and the 11–18 Dec schedule.

**Changes Phase 4 made to Phase 3 documents:**
- MVP_SCOPE.md: P0-16 and P0-17 added; P1-01 split; F-14 added.
- PRODUCT_SPEC.md: S2, FR-D8, FR-X5, FR-X6 and §8 updated.
- AI_ARCHITECTURE.md: §2, §6, §8 and §11 updated for D-43 and D-55.
- IMPLEMENTATION_PLAN.md: libraries, layout, build order, schedule, packaging and README text.
- DEMO_PLAN.md: script with English narration and zh-TW subtitles, recording setup, subtitle specification, option C.
- DEMO_DATA_SPEC.md: SUB-SEED-01, seeded collections, author display rule.
- DATA_SCHEMA.md: short badge labels.
- GOVERNANCE.md: §4, §5, §6 and §10 aligned with D-55 and the Phase 4 strings.
- EVALUATION_PLAN.md: source excerpt checks; the citation guard tests move with the LLM mode.

---

## 7. ID conventions
| Prefix | Meaning | Defined in |
| --- | --- | --- |
| `P0-xx`, `P1-xx`, `P2-xx`, `F-xx` | Features by priority | MVP_SCOPE.md |
| `FR-xx` | Functional requirements | PRODUCT_SPEC.md §6 |
| `S1`–`S6` | User scenarios | PRODUCT_SPEC.md §5 |
| `COL-`, `U-`, course ids (e.g. `SEMI-DEVPHY`) | Institutional records | DEMO_DATA_SPEC.md §3–4 |
| `K-xxx` | Concepts | DEMO_DATA_SPEC.md §5 |
| `R01`–`R38` | Resource and sample ID range with gaps. Use the [inventory](CONTENT_AUDIT.md) for the 33 published entries. | DEMO_DATA_SPEC.md §6 |
| `P-xxx` | Fictional personas | DEMO_DATA_SPEC.md §8 |
| `Q01`–`Q26` | Numbered regression queries, separate from the held-out set | [Browser-vector results](../eval/results-browser-hybrid.md) |
| `SUB-xx` | Submissions (runtime; `SUB-SEED-01` is seeded) | DEMO_DATA_SPEC.md §8 |
| `D-xx` | Decisions | This file §3 |

---

## 8. Open risks
| Risk | Level | Mitigation |
| --- | --- | --- |
| 7-day build for 1–2 people | High | Strict P0; cut order fixed (CLAUDE_CODE_HANDOFF.md §11); submit a day early |
| Complete English interface adds work | Medium | Every string is already written (UI_COPY.md); a key-parity test catches gaps |
| Google Fonts blocked on the judges' network | Low | System font fallbacks, checked during QA (CLAUDE_CODE_HANDOFF.md §8) |
| Model download fails on the judges’ network | Medium | Use the labelled keyword + concepts fallback. No video is available yet. |
| Synthetic content mistaken for official material | Medium | Banners, About page, placeholder instructors, narration line at the close |
| Technical errors in authored content | Medium | Reference formulas and a subject review by a teacher (DEMO_DATA_SPEC.md §9; checklist in CONTENT_REVIEW_CHECKLIST.md) |
| Student need at DYU is unmeasured | Medium | Use the voluntary study protocol and report observed outcomes only. |
| Judges see overlap with Uedu or NotebookLM | Medium | Differentiation table and prepared answers (DEMO_PLAN.md §7) |
| License misstep with open content | Low–medium | Handling rules (DEMO_DATA_SPEC.md §7); OpenStax link-only; validation rules |

---

## 9. How to resume

- Check the public workflow run against the current commit. Read the [QA results](FINAL_QA_REPORT.md) and [open review items](CHECKPOINT_E_REPORT.md). The saved competition files are private and outside the repository.
- D and E are integrated. Do not reapply their patches. Check the actual deployment record before using a hosted URL. The deck links to the historical site.
- **When a decision changes:** add a new `D-xx` row and mark the old one Superseded. Never delete rows.
