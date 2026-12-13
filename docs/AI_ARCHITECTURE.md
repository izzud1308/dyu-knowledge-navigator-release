# AI Architecture: Retrieval, Document Intelligence and Knowledge Atlas

Phase 3 design · Phase 4 revisions · Competition details reconciled on 12 December 2026

**Competition build, checked 12 December 2026.** Keyword and concept search runs immediately in the browser. Hybrid uses the same BM25 results plus multilingual-e5-small embeddings after opt-in and model readiness. With no model, keyword search remains available. The browser ranks and quotes permitted passages. It generates no answers and uses no LLM. Browser filtering cannot secure the downloadable static corpus.

The [held-out evaluation](../eval/results-heldout.md) reports 11/25 versus 18/25 top-three hits. Both modes got 2/7 English-to-Chinese questions and incorrectly returned R29 on B01. The [D-78 evaluation](../eval/results-ai.md) concerns contribution suggestions, a separate task. The provider and production designs below are deferred.

---

## 1. Principles

1. **Retrieval first, generation optional.** The core value is *finding* DYU material. Generated text is never required to understand a result.
2. **Deterministic where possible.** Language detection, concept linking, intent cues, "why this matched" and evidence extraction are code, not LLM calls.
3. **Permissions before ranking.** A persona cannot retrieve passages beyond its permitted scope. The simulated restricted entries still ship with the static corpus.
4. **Every claim cites a passage.** Page and slide numbers come from passage metadata, never from model output.
5. **Label AI output.** AI-suggested metadata and AI-inferred relationships are stored and shown as such until a human confirms them.
6. **Honest naming.** Keyword matching is never called "semantic". Simulated features are labeled.

---

## 2. System overview

```mermaid
flowchart TB
  subgraph Build["Build time (Node scripts, run by the author)"]
    C[Resource Markdown] --> I[build-data.mjs parses pages and checks required fields]
    I --> CH[corpus.json]
    CH --> E[embed.mjs computes passage embeddings]
    E --> V[vectors.bin Float32 and manifest]
    A[Atlas JSON and curated edges] --> VAL[atlas.json]
    A --> CV[embed-concepts.mjs creates concept vectors]
  end
  subgraph Run["Runtime (browser)"]
    Q[Query] --> QU[Query understanding: language, concepts, intent]
    QU --> LEX[BM25 over permitted chunks]
    QU --> W[Opt-in e5 query embedding in a Web Worker]
    W --> DEN[Dense cosine over permitted vectors]
    LEX --> F[Reciprocal-rank fusion + transparent boosts]
    DEN --> F
    LEX -->|keyword mode| G[Evidence gate]
    F --> G
    G --> RES[Passage results and match evidence]
    RES --> ASK[Verbatim excerpts when enough evidence qualifies]
    ASK -. later, F-14 .-> LLM[LLM via local proxy + citation guard]
    UP[Contribution upload] --> EXT[pdf.js / text extraction] --> SUG[Suggestions + duplicate check] --> REV[Review] --> IDX[Incremental index]
  end
  VAL --> QU
  CH --> LEX
  V --> DEN
  CV --> SUG
```

---

## 3. Document ingestion

| Format | Prototype (now) | Future (production) |
| --- | --- | --- |
| **Authored demo content** | Markdown with line-based front matter parsed by `parseResource` and one `<!-- slide: n \| title: … -->` or `<!-- page: n -->` marker per unit (DATA_SCHEMA.md). Each unit carries its number, title, body, LaTeX and figure captions. **Tested:** 33 files parsed, chunked and indexed by the harness. | — |
| **PDF** (born-digital) | Contributions use `pdfjs-dist` in the browser. **Tested:** 3 of 3 pages of R38.pdf extracted. **Required:** normalize the extracted text with `text.normalize('NFC')`, then NFKC on the CJK radical blocks (U+2E80–U+2FDF) and compatibility ideographs (U+F900–U+FAFF). Without it, 11 common characters in a Chrome-made PDF came out as look-alike radicals (⽤ U+2F64 for 用, ⽚ for 片) and 〈 as U+2329, so exact search and verbatim excerpts fail. Do not apply NFKC to the whole text: it would turn full-width punctuation half-width. | Layout-aware extraction (e.g. PyMuPDF) with headings, tables and reading order |
| **PowerPoint (PPTX)** | **Not in the MVP.** Demo slides are authored in Markdown, and the slide count is preserved. **Feasibility tested:** JSZip plus slide XML gives slide-numbered text, titles and speaker notes in the browser (slide order from `ppt/presentation.xml`; text from `<a:t>`; notes via the slide's `.rels`). | Same approach, plus text in tables, grouped shapes, SmartArt and charts; equations (OMML); OCR for text inside images. One unit per slide, so references stay "投影片 n". Binary `.ppt`: convert to PPTX or PDF first. |
| **Word (DOCX)** | **Not in the MVP.** **Feasibility tested:** JSZip plus `word/document.xml` gives heading-based sections. DOCX has no fixed pages, so references are 「第 n 節」 / section titles, not page numbers. | mammoth or python-docx with heading structure; or convert to PDF to keep page references |
| **Plain text / Markdown** | Read directly. Explicit page, slide or section markers split the upload. Otherwise the file becomes one page. | Same |
| **Scanned documents** | Not supported. The upload says "This PDF has no text layer; OCR is future work". | OCR for Traditional Chinese and English, with confidence scores and human review of low-confidence pages |
| **Images and diagrams** | Search indexes explicit figure captions. The viewer uses Markdown image links and their alternative text. See [caption gaps](CONTENT_AUDIT.md#software-findings). | OCR plus image embeddings; captions from a vision-language model, reviewed by humans |
| **Formulas** | Written in LaTeX inside content, rendered with **KaTeX**, and indexed as normalized tokens (`V_{T}` → `v_t`, `\phi_F` → `phi_f`). **Tested limit:** math typeset inside a PDF does not survive pdf.js extraction (R35.pdf: formulas come out of order and in pieces). In PDF uploads the wizard counts no formulas, shows `extract.mathWarning` when math-like fragments appear, and excerpts skip lines that are mostly symbols | Math-aware OCR for scanned or PDF equations; formula-similarity search |

[The data build](../scripts/build-data.mjs) checks published resources for `id`, `provenance`, `license_id`, `access`, `external_ai_ok` and `ingest_allowed`. Field presence alone cannot prove authorization.

---

## 4. Document understanding

The table records the original design alternatives. The implementation summary immediately below takes precedence for the competition.

| Task | Method in the prototype | AI? | Human confirmation |
| --- | --- | --- | --- |
| Text extraction | Markdown parser, or pdf.js for PDFs | No | — |
| Page and slide preservation | Each marker supplies the unit type, number and title. The parser retains body text and captions. | No | — |
| Chunking | One passage per marked slide or page in the authored corpus, or a local description for an external record. | No | — |
| Metadata extraction | Taken from front-matter (authoritative) or from the contribution form | No | Contributor confirms all fields |
| Topic and concept classification | (1) Longest-match **alias linking** against the Atlas dictionary (zh, en, abbreviations, symbols). (2) **Embedding similarity** between the chunk and concept descriptions; candidates are kept above a threshold. | (2) is AI | Authored corpus: tags are curated. Contributions: suggestions are confirmed by the student, then checked by the reviewer. |
| Course suggestion (contributions) | Shared-concept voting. Similar-resource voting was rejected. | No | Student confirms and reviewer checks |
| Language detection | Ratio of CJK characters per chunk: zh-Hant, en or mixed | No | Editable |
| Math and figure detection | Regex for LaTeX delimiters; `has_figures` if captions are present | No | — |
| Duplicate detection | Compare similarity using the semantic model when ready (0.97) or the labelled TF-IDF fallback (0.92). | Only the embedding method | Human decision |
| Resource relationships | The viewer orders permitted resources by their number of shared concepts. | No | — |
| Concept relationships | Curated edges only. Model-inferred links remain deferred. | No | — |

**What the competition build actually does (D-73, D-77, D-78).** The table above is the design. In the build:
concept classification uses (1) alias linking for every resource and contribution, and (2) embedding similarity only
for contributions, only when the user has turned on semantic search: pages are split into paragraph-sized segments and
compared with precomputed concept vectors (floor 0.87, margin 0.05, at most 3, calibrated on a dev split; evaluated in
`eval/results-ai.md`, report in `AI_ENHANCEMENT_REPORT.md`). Shipped resources keep their curated tags. Course suggestion
uses the shared-concept vote only: the vote by similar resources was measured and rejected (right course first for 2 of
16 test documents, against 11 of 16). Related resources use shared concepts only; resource similarity was measured and
deferred. No AI-inferred concept relations exist in the data. Duplicate detection runs as designed, with a flag at
cosine ≥ 0.97.

**Never AI-decided:**
- Authorship.
- Copyright ownership.
- License choice.
- Access level.
- Whether material is an exam.

AI may only raise *flags* for these: for example, "contains words like 期中考 / answer key", or "high overlap with an existing resource". A human resolves every flag.

---

## 5. Search and retrieval

### 5.1 Components

| Component | Choice | Notes |
| --- | --- | --- |
| Normalization | Unicode NFKC; lowercase for Latin script; full-width → half-width | A converter from Simplified to Traditional Chinese is future work |
| Chinese tokens | `Intl.Segmenter('zh-Hant', {granularity:'word'})`, keeping word-like segments, **plus** character bigrams | The segmenter is built into modern browsers (widely available since April 2024). Bigrams add robustness. |
| English tokens | Split on non-alphanumeric characters (math tokens keep `_`); small stop-word list; optional light plural stripping | |
| Lexical scoring | BM25 with k1 = 1.2 and b = 0.75. The resource and unit titles appear twice, alongside the body, captions and concept aliases. | [Shared core](../src/search/core.mjs) |
| Dense model | **`Xenova/multilingual-e5-small`** (ONNX, Transformers.js), `dtype: q8` (118 MB model + 17 MB tokenizer ≈ 135 MB first download), 384 dimensions, mean pooling, L2-normalized | The same model and dtype are used at build time (passages) and runtime (queries). E5 needs the prefixes `"query: "` and `"passage: "`. |
| Vector search | Dot product of normalized 384-dimensional Float32 vectors. The model uses q8 weights. | [Vector loading](../src/data/store.ts) |
| Fusion | **Reciprocal-rank fusion**: score = Σ 1 / (60 + rank) over lexical top 50 and dense top 50 | No score calibration needed between the two lists |
| Re-scoring | Transparent multiplicative boosts: linked-concept match ×1.15; requested resource type ×1.10; "derivation" intent with `has_math` ×1.10; "introductory" intent with a year-1 course or `level: intro` concept ×1.10. Starting values, tuned on the test set. | Every applied boost appears in "why this matched" |
| Diversity | At most 2 passages per resource in the top 10; a resource-grouped view is available | |
| Reranking | **No cross-encoder** in the prototype (model size). Future: a multilingual cross-encoder on the server. | |
| Fallback | If the model cannot load, run lexical search plus concept expansion only, with the banner *"Semantic search unavailable: keyword + concept mode"* | Graceful degradation |

### 5.2 Query pipeline

1. **Normalize** the query and **detect language** by CJK ratio.
2. **Link concepts.** Longest-match over the alias dictionary, e.g. "threshold voltage" → `K-VT` (臨界電壓 / 閾值電壓 / V_T / Vth).
3. **Detect intent** with rule-based cues:
   - Type: *slides / 講義 / 投影片*, *notes / 筆記*, *exercises / 習題 / 練習*, *lab / 實驗*.
   - Derivation: *derivation / derive / 推導 / proof* → `has_math`.
   - Language: *Chinese / 中文*, *English / 英文*.
   - Semester: a pattern like `113-2`.
   - Level: *introductory / intro / 入門 / 基礎* → boost year-1 courses and concepts marked `level: intro`.

   Each cue becomes a **chip**. Language and semester chips act as filters, which the user can remove. Type, derivation and level chips act as boosts.
4. **Expand the query.** Aliases of linked concepts are added in both languages, at weight 0.6 in BM25.
5. **Apply the permission filter.** Candidates are only chunks whose access scope the current persona holds: `public` for a guest; plus `dyu_internal` for any signed-in persona; plus `course_restricted` for students enrolled in that course. Items outside the persona's scopes are never scored. They can appear only as metadata stubs without text (GOVERNANCE.md §5).
6. **Retrieve.** BM25 top 50, and dense top 50 once the model is ready. Hard filters are applied before ranking.
7. **Fuse** with RRF, then apply boosts and diversity.
8. **Gate on evidence.** The best passage needs a linked query concept, coverage of at least half the query word weight, or hybrid similarity ≥ τ = 0.86. The [configuration](../src/search/config.ts) is calibrated on development queries. Keep held-out queries separate.
9. **Render** passages with a highlighted excerpt, page or slide, signals and badges.

### 5.2a Reference implementation and refinements (Phase 4 revision)

The app and harness use [the same search core](../src/search/core.mjs). The Phase 4 refinements below document why the matching rules were chosen.

**Tokenizer:**
- Bigrams made only of function characters (怎麼, 要怎, 什麼, 時候) and bigrams with particles (的, 了, 嗎, 呢) are dropped.
- "between" joins the English stopwords.

**Concept dictionary:**
- Latin aliases match whole words, accept a plural ending, and treat hyphens as spaces ("low-contrast" matches "low contrast").
- Aliases that collide across subjects were removed:
  - 曝光 and "exposure" from 微影 (they matched photo exposure);
  - 亮度調整 (its bigram 調整 matched 調整分錄);
  - "mean" from 敘述統計.

**Ranking:**
- **Records:** link-only and metadata-only records are scored with at least the average document length, so BM25's length normalization does not lift a two-line record above full passages.
- **Derivation intent:** adds 推導 and "derivation" as expansion terms (0.6). Chinese slides then answer an English "derivation" query.
- **Evidence gate:** coverage is measured over query words (segmenter words, Latin words, math tokens), not bigrams.
- **Excerpts:** scored over query words (1.0) and the linked concepts' aliases (0.6). A sentence needs ≥ 2 distinct matches and ≥ 35% of the query's word weight.

**Listing and display (final run):**
- **Listing rule:** a resource is listed only if one of its passages can show why it matched: a linked query concept, a curated `part_of` child of one, a query word at word level, or (hybrid) similarity ≥ τ. Passages that rank only through bigrams of expanded aliases are not listed. Example: before the rule, "What is the difference between PVD and CVD?" also listed 半導體物理 and 半導體元件物理 slides, because the alias 物理氣相沉積 shares the bigram 物理 with their titles.
- **Why it matched** shows concepts, then query words that a matched concept does not already cover. Index bigrams are never shown.
- **Snippets** start at the sentence with the strongest evidence, add earlier sentences when it is near the end of the unit, and never cut a `$…$` formula.
- **Programme-wide resources** (the glossary R21, `course_id: null`) take their unit and college from `unit_scope`.
- **External records.** The body comes from the local `description`. The title and concept aliases also contribute to retrieval. The search core excludes `record_note` and the external work itself.

**Browser test (11 Dec, Chrome):** the q8 model quantizes activations over the whole batch, so vectors depend on their batch-mates; the app and `npm run data:embed` embed one text per call. τ = 0.86 holds on browser-made query vectors (DEMO_STRATEGY.md §7.7).

**Hybrid test (11 Dec, Node):** e5 scores cluster between 0.7 and 1.0, as the model card warns, and Chinese questions score 0.03–0.05 higher than English ones. τ = 0.86 separates the development positives from the negatives with margins under 0.02. Hybrid passes 117 / 124 checks (keyword + concept: 110); embeddings alone find Chinese sources for English sentences but not for short English terms, which the concept dictionary handles. Details: DEMO_STRATEGY.md §7.4; results: `eval/results-hybrid.md`.
- **Coverage counts** (Insights) include only resources the viewer may read; course-restricted R14 is not counted for the coordinator.

Current regression totals are [110/124 for keyword + concepts](../eval/results-final.md) and [116/124 using browser query vectors](../eval/results-browser-hybrid.md). These checks differ from the 25 answerable held-out questions.

### 5.3 How the four brief queries and the main demo query are handled

The [browser-vector results](../eval/results-browser-hybrid.md) below refer to the original demo state. A matching record does not guarantee that the first passage explains the answer.

| Query | Main signal | First three hybrid results in order |
| --- | --- | --- |
| Q01 · MOSFET threshold derivation | MOSFET, threshold and derivation cues | R03 page 1, R22 page 1, R01 slide 14. The derivation is on R01 slides 8–10. |
| Q02 · Semiconductor doping | Doping aliases and embeddings | R36 link, R17 record, R21 page 1 |
| Q03 · Introductory financial accounting | Financial statements and introductory cue | R26 page 3, R27 link, R23 slide 1 |
| Q04 · Chinese-language thin-film materials | Thin-film deposition and language filter | R09 slide 1, R20 slide 2, R10 page 3 |
| Q24 · Dark photo | Image enhancement and everyday wording | R37 slide 2, R31 page 4, R30 slide 6. R37 slide 8 shows the image comparison. |
| Q25 · English PVD and CVD | Bilingual concepts | R09 slide 1, R21 page 3, R10 page 3. R09 slide 4 compares the methods. |

### 5.4 "Why this matched": deterministic, not generated

Example signals:
- *Concept: 臨界電壓 (threshold voltage), linked from "threshold voltage"*
- *Terms: MOSFET, 推導*
- *Meaning match* uses the hybrid similarity score when available.
- *Contains derivation (math)*
- *Filter: Chinese*
- *Course: 半導體元件物理 (verified course name) · Synthetic demo content*

### 5.5 Related resource recommendation
The [viewer](../src/pages/Resource.tsx#L80) selects up to six other permitted resources that share a concept, sorted by the number shared. Embedding-based recommendations were evaluated and deferred in [D-78](AI_ENHANCEMENT_REPORT.md).

---

## 6. Source excerpts and the deferred LLM mode ("Ask these sources")

**Phase 4 update (D-43, D-55):**
- **Competition build:** Mode A runs automatically on every search and fills the 來源摘錄 / Source excerpts panel beside the results (P0-16). The panel is shown only when the evidence is strong enough (CLAUDE_CODE_HANDOFF.md §6); otherwise the insufficient-evidence state appears.
- **Mode B** (LLM) is **not built** for the competition. Its design, the prompt contract and the citation guard below stay documented for later (F-14).

**Scope.** Only the top permitted passages from the current search, or one selected resource. Six passages at most. There is no open chat.

| Mode | How it works | Runs offline | Label in the UI |
| --- | --- | --- | --- |
| **A. Extractive (competition build)** | From the top six allowed passages, score sentences by query and alias overlap. Require two distinct matches and at least 35% of query weight. If the evidence gate passes and two sentences qualify, show up to four verbatim sentences, at most two per source. | In a loaded app | Source excerpts |
| **B. LLM explanation (later, F-14)** | Only passages from resources marked `external_ai_ok: true` are sent (GOVERNANCE.md §6); others stay in Mode A. Passages are sent as `[P1]…[P6]` with title, course and page. The model must answer only from them and return JSON. The answer passes the **citation guard** before display. On any error, timeout (8 s) or a guard failure across the whole answer, Navigator falls back to Mode A. | Only with a local model | "AI explanation based only on these sources" |

**Prompt contract (Mode B):**
- **System:** "Answer only from the numbered DYU passages. End every sentence with citations like [P2]. If the passages do not contain the answer, return {"insufficient": true}. Do not add facts, numbers, formulas or page numbers that are not in the passages. Answer in {zh-TW|en}."
- **Output:** `{"insufficient": boolean, "sentences": [{"text": string, "cites": ["P1"]}]}`

**Citation guard (code, not model):**
1. Every `cites` id must be one of the passages provided. Unknown ids → the sentence is dropped.
2. A sentence with no citation → shown greyed as "unsupported", or dropped (setting).
3. Text inside quotation marks (「」, “”, "") must appear verbatim in a cited passage. Otherwise the quote marks are removed and the sentence is flagged.
4. Numbers and LaTeX tokens in a sentence must appear in a cited passage. Otherwise the sentence is flagged "check source".
5. Page and slide labels are added by code from passage metadata.
6. `insufficient = true`, or nothing surviving the guard → *"The retrieved sources do not answer this. Try: [related concepts]"*.

**Compare sources (P2):** two passages side by side. Mode A shows shared and unique concepts and notation differences (from tags and LaTeX tokens). Mode B adds a guarded comparison.

**Related topics:** Atlas neighbors of the linked concepts, plus concepts that co-occur in the top results.

---

## 7. Knowledge Atlas architecture

### 7.1 Model
| Node | Source |
| --- | --- |
| College, Department/Program | DYU overview page (official public data) |
| Course | MOE ColleGo course maps and DYU curriculum files (verified names, year level, required status) |
| Course offering (semester) | Simulated for the demo (labeled) |
| Concept | Curated by the author, with zh and en labels and aliases |
| Resource, Passage | Demo corpus |

| Edge | Meaning | Provenance values (shown in the UI) |
| --- | --- | --- |
| `course_sequence` (Course → Course) | Course order in the official curriculum | `curriculum_sequence` = **verified** (year order or numbered series from an official source) · `prerequisite_stated` = from a syllabus prerequisite field (none collected yet) · `ai_inferred` |
| `covers` (Course → Concept) | The course teaches the concept | `syllabus_stated` (future) · `curated` · `ai_inferred` |
| `prerequisite_of`, `part_of`, `related_to` (Concept → Concept) | Conceptual structure | `curated` · `ai_inferred` (with score) |
| `tagged` (Passage → Concept) | The passage discusses the concept | `curated` · `ai_suggested` · `contributor_confirmed` |

**Relationship design.** The competition dataset contains curated concept edges only. The following conventions describe the proposed design for a future mix of sources.
- Solid edges are verified or curated.
- Dashed edges are AI-inferred.
- Every edge opens a popover with its source and evidence.

### 7.2 Storage decision: no graph database
- **Prototype:** normalized JSON arrays, loaded into in-memory adjacency maps.
- **Future:** relational tables in PostgreSQL, with recursive CTEs for paths.
- **Why not a graph database:** the graph will stay in the thousands of nodes; queries are 1–2 hops; and a graph database adds operations cost without a capability gain.

### 7.3 Proposed graph algorithms
| Feature | Algorithm |
| --- | --- |
| Prerequisites of a concept | Reverse BFS over `prerequisite_of`, depth ≤ 2 |
| Where it is taught | Courses with a `covers` edge, sorted by year level |
| Learning pathway | Topological order of the prerequisite subgraph, mapped to courses and ordered by year. Shown as a numbered path, with its provenance mix stated. |
| Cross-disciplinary pathway | The same, allowed to cross departments (e.g. Python data processing → accounting information systems) |
| Coverage matrix (Insights) | Courses × concepts, with cell values = number of resources and the provenance of the mapping |

### 7.4 Visualization
A small **neighborhood graph** on each Concept page, drawn with a fixed-slot HTML and SVG layout (D-47; React Flow only for the P2 global map): the concept, its prerequisites, related concepts and where it is taught. The build omits an inferred-edge legend because there are no inferred links. Under 768 px it becomes a list. A full atlas map is P2.

---

## 8. How much AI actually works: options compared

| Criterion | **A. Fully simulated** | **B. Functional retrieval, precomputed embeddings** | **C. B + real LLM** |
| --- | --- | --- | --- |
| Development complexity | Low | Medium | Medium–high (proxy, guard, fallbacks) |
| API costs | None | None | None to low (free quota or a local model); paid APIs cost per use |
| Reliability in a live demo | High for scripted queries, but fails on any unscripted query | High: no runtime dependency except the one-time model download, which is cached and can be pre-warmed | Depends on network, quota and latency; needs a fallback |
| Offline or local execution | Yes | Yes after the first load; the model can also be self-hosted in `public/models/` | Only with a local LLM (e.g. Ollama) |
| Deployment | Static | Static (GitHub Pages, Netlify or Vercel) | Static site plus a local proxy for the key. LLM mode is off on the public URL. |
| Competition demo quality | Looks good until a judge types a new query | Strong: any query works, with real citations | Strongest when it works; risky live |
| Privacy | n/a | High: queries never leave the browser | Depends on provider. Unpaid Gemini API use may be used by Google to improve its products; a local model keeps data on the laptop. |
| Extra API keys | None | None | Yes, unless local |
| Honest "AI" claim | None possible | "Real multilingual semantic retrieval" | Same, plus "optional grounded explanations" |

**Recommendation: B as the foundation, plus C behind a toggle.** **Decision for the competition (D-55): B only.** C stays designed for later (F-14).
- The proposed video remains deferred under D-74.
- Mode B of "Ask these sources" appears only if the author has a key or a local model, and is labeled. (Competition build: not built, D-55.)
- Nothing is pre-written to look generated.

---

## 9. Model and provider choices

| Use | Choice | Size | Why | Alternatives considered |
| --- | --- | --- | --- | --- |
| Embeddings (build + runtime) | `Xenova/multilingual-e5-small`, q8 | ONNX file 118 MB + tokenizer 17 MB ≈ 135 MB (one-time download, browser-cached) | Runs in the browser with Transformers.js; multilingual (zh, en, vi); 384-dimensional vectors keep the index tiny | An API embedding service (needs key and network; not used for the core). Larger multilingual models for a future server. |
| Runtime library | `@huggingface/transformers` in a Web Worker | The site serves ONNX Runtime WASM from its own assets. | Local query inference | [Runtime setup](../scripts/copy-runtime.mjs) |
| LLM (later, F-14; not in the competition build) | Provider adapter with `none` (default), an **OpenAI-compatible endpoint** (works with a local Ollama server or a paid API) and **Gemini** | — | No credits assumed; works without any key | — |

**Historical provider notes for a future design.** Recheck current terms before any future integration. The competition build has no proxy or provider keys.
- Under Google's terms, content sent on the *unpaid* Gemini quota is used to improve Google products. Only synthetic or openly licensed demo passages may ever be sent.
- The Gemini API terms require users to be 18 or older.
- Keys live in `.env.local`, read by a small local proxy. They are never in the client bundle or the ZIP.

---

## 10. Performance and size budget

| Item | Budget | Basis |
| --- | --- | --- |
| Corpus | 33 resources and records, 216 numbered units plus four local descriptions | [Inventory](CONTENT_AUDIT.md) |
| Passage vectors | 348,672 bytes including seven sample entries | 227 × 384 × 4 bytes, [manifest](../public/data/vectors.meta.json) |
| Lexical index build at startup | < 100 ms (target; to be measured) | 220 published passages and records before persona filtering |
| Query embedding (warm, WASM) | Target < 300 ms (to be measured) | Small model; one short query |
| First semantic use | One-time ≈ 135 MB download with progress bar | Model and tokenizer size (measured 11 Dec) |

---

## 11. Real versus simulated AI (for the "About this demo" page)

| Capability | Status |
| --- | --- |
| Multilingual semantic retrieval (embeddings) | **Real** |
| BM25 keyword retrieval, concept expansion, fusion | **Real** |
| Query understanding chips | **Real** (rule-based plus dictionary; the About page says so) |
| Why-matched explanations | **Real** (computed signals) |
| Contribution suggestions and duplicate check | **Real** (glossary aliases and shared course concepts; when the model is ready, also concept suggestions by meaning, labelled 「依語意」 (D-78); duplicate check by embedding similarity ≥ 0.97 when the model is ready, otherwise a labeled TF-IDF placeholder) |
| AI-inferred concept links | **Deferred.** The concept edges in the demo are curated. |
| Source excerpts (extractive) | **Real** |
| LLM explanations | **Not enabled** in the competition build (D-55); Settings and About say so |
| Lecturer publishing, TronClass connector, accounts | **Simulated** (labeled) |

---

## 12. Future university deployment: AI layer (kept separate)

```mermaid
flowchart LR
  SRC[Opt-in sources: lecturer uploads, LMS connector, student contributions, syllabus export] --> Q[Ingestion queue]
  Q --> P[Parsing: PDF/PPTX/DOCX, OCR zh-Hant/en, math OCR, captions]
  P --> HR[Human review of low-confidence metadata and rights]
  HR --> IDX[(PostgreSQL + pgvector + full-text with a Chinese analyzer)]
  U[User via DYU SSO] --> API[Search API with ACL filter before retrieval]
  API --> IDX
  API --> RR[Multilingual cross-encoder reranker]
  API --> GW[LLM gateway: campus-hosted or contract-protected model]
  GW --> CG[Citation guard + audit log]
```

- **Data residency:** content stays on DYU infrastructure. Any external model is used only under terms that prohibit training on the data.
- **Server-enforced access:** access is checked in the API before retrieval and before prompt assembly, never in the client.
- **Evaluation:** an evaluation harness runs the EVALUATION_PLAN.md test set on every index rebuild.
