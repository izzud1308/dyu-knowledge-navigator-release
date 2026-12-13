# Final QA and documentation report

12 December 2026 · Checkpoint F release candidate · Historical local results

## Release verification

These are fresh F results on Linux. The dated E and earlier checks below retain their original scope. The separate release manifest identifies the exact commit, archive, clean extraction and publication outcome. A branch push alone does not establish a working site.

| Check | Observed outcome |
| --- | --- |
| Installation and build | Node 22.23.5, npm 11.19.1, locked dependencies, TypeScript 5.9.3, Vitest 3.2.7 and Vite 7.3.8. `npm ci`, `npm run data:build`, `npm test` (12/12), `tsc --noEmit -p .` and `npm run build` exited 0. The build used the original Pages base path. |
| Reproducibility | Four generated JSON files, the copied figure and sample PDF match the originals byte for byte. Three precomputed vector assets also match. No model retraining, embedding rebuild or held-out tuning took place. |
| Keyword and browser-vector hybrid | Across 74 queries per mode, 110/124 and 116/124 checks passed respectively. All 111 and 104 excerpts were verbatim. The verifier checked 617 and 734 passages and found zero tested leaks. The two Vitest permission cases also passed. The unmet expectations are known retrieval limitations. |
| Score discrepancy | [Caption comparison](FINAL_INDEPENDENT_AUDIT.md#why-the-keyword-scores-changed) reproduced the old and new JSON exactly on two runtimes. The pre-E R37 caption edit accounts for all 565 passage and 184 resource score differences. No ranking, check or excerpt changed. |
| Held-out and AI | Fresh outcomes agree with the tables below. Both modes got 2/7 English-to-Chinese and returned R29 incorrectly for B01. AI tagging showed the expected concept on 9/16 everyday examples, with seven empty responses and five wrong tags. |
| Responsive navigation | Headless Chromium 156.0.8078.79 presented 23 route cases × two languages × three widths, 390, 820 and 1280 px. All 138 checks passed. The deliberately short missing-page route now checks its localized message and Home link. |
| Keyboard and accessibility | Before the fix, the clipped skip link changed the hash and opened the missing page. It now becomes visible on Tab and moves focus to main without changing the route. Six checks passed across widths and languages. Axe 4.10.3 reported zero WCAG 2.0/2.1 A/AA violations on 10 routes × two languages × two widths (390 and 1280). Contrast and ARIA items marked incomplete still need manual judgment. The scan cannot certify accessibility. |
| Browser model | The default cloud browser profile rejected the proxy certificate. A temporary profile using the environment's trusted roots loaded all 135,392,016 bytes from the pinned model host after consent. Cold and emulated mobile checks reached hybrid mode. The warm check downloaded zero model bytes. The application rejected an invalid tokenizer before caching it. Blocking the host left usable keyword results. Disabling semantics made zero model requests. |
| Contribution and review | Both `npm run test:e2e` modes extracted the R38 PDF, left the licence unselected and blocked continuation before agreement. The sample was absent from Q23 before simulated approval and first afterward. For Q24 it was second in keyword and first in hybrid. Hybrid stored three page vectors. No page errors. These local demo actions confer no academic approval. |
| Other workflows | My Space edits survived reload. Insights filters changed the displayed totals. Settings reordered preferred-language results and cleared history. Both About translations identify the individual author without a student number. |
| Presentation | Original D hashes match. The deck and PDF retain the jade design, 12 slides and 12 pages, 12 English notes, individual presenter details on the cover and 197 matching text boxes or table cells. The embedded chart agrees with the 11/25 and 18/25 results. The unchanged deck links to the earlier demo and source. It provides no proof of a new deployment. |
| Content and testing | The [E report](CHECKPOINT_E_REPORT.md), inventory, checklist, guide and workbook were retained. All 40 Engineering steps remain unchecked. There are zero human approvals and no recorded student sessions. Both workbook sheets retain 340 empty response cells and nine validation rules. |

Production assets were served locally under the original Pages base path. Testing used clean working copies with a local npm package cache and the optional native CUDA download disabled. The GPU package is unnecessary for the browser's WebAssembly runtime. The private verification bundle contains the command transcripts and machine-readable checks. F produced new evidence. The missing historical E transcripts remain unavailable.

---

## 1. Deliverables of this stage

| Deliverable | File | State |
| --- | --- | --- |
| Presentation | Private PPTX (938,817 bytes) and PDF (843,818 bytes) | D verified 12 editable slides, 12 notes and 12 PDF pages. E confirmed the saved hashes. See [presentation QA](PRESENTATION_QA.md). |
| Source code | Working branch | The private candidate includes the source and documentation. The earlier archive belongs to D-74. |
| Website | [Public release workflow](https://github.com/izzud1308/dyu-knowledge-navigator-release/actions/workflows/deploy.yml) | The historical tests below cover an earlier deployment. Verify the public release separately. |
| QA and documentation | [Inventory](CONTENT_AUDIT.md), [checklist](CONTENT_REVIEW_CHECKLIST.md) and [study protocol](USER_TESTING_PROTOCOL.md) | Preliminary review recorded. All technical decisions and real sessions remain open. |
| Explanatory video | — | **Postponed** (D-74). Script and production spec stay in DEMO_PLAN.md §2 and §5 |

The final submission ZIP (presentation, video, source, ≤ 10 MB) is assembled after the video.

---

## 2. What was tested

**E checks.** In an isolated copy, `npm run data:build` reproduced the stored data, `npm test` passed 12/12 and TypeScript passed with `--noEmit`. Across 74 regression queries per mode the verifier found 111/111 keyword and 104/104 browser-vector hybrid excerpts verbatim, with zero tested leaks. Those are regression checks on fictional permissions. They cannot establish server security.

| Evidence | Keyword + concepts | Hybrid |
| --- | --- | --- |
| [Held-out](../eval/results-heldout.md) target in first three, answerable | 11/25 | 18/25 |
| Chinese paraphrases | 5/13 | 12/13 |
| English query, Chinese material | 2/7 | 2/7 |
| Off-topic N01–N11 answered | 0/11 | 0/11 |
| Unsupported B01 | Incorrect R29 | Incorrect R29 |

[Contribution tagging](../eval/results-ai.md) showed the expected tag on 9/16 everyday prompts. Seven received no suggestion and five shown suggestions were wrong. The last count refers to tags and can overlap prompts with a correct tag. These author-written tests do not measure student demand. The competition build uses BM25 and optional multilingual embeddings in the browser, with deterministic rules and extractive quotations. It uses no LLM.

**Earlier technical evidence.** This table retains prior checks and identifies the newer local evidence where available.

| Check | How | Result |
| --- | --- | --- |
| Unit and regression tests | E rerun on the working baseline | 12/12 passed including search, permissions, held-out and AI reproduction and matching zh-TW and English dictionaries (686 keys each). |
| Search baselines | `harness/run.mjs` and `verify.mjs` (re-run 12 Dec after the R36 text fix) | Keyword + concept 110 / 124, 111 / 111 excerpts verbatim; Node hybrid 117 / 124, 105 / 105; Chrome hybrid 116 / 124, 104 / 104; 0 leaks in every run; the same checks fail as before |
| Reproducible hybrid check | `npm run eval:hybrid` from committed files only | 116 / 124, 0 leaks, also from a freshly unzipped package |
| Browser test | `scripts/browser-test.mjs`, headless Chrome on the production build | See `eval/browser-test.md`: no model requests before consent; first download, cache and re-rank; 66 queries embedded one per call; second visit makes no model requests; the earlier mobile overflow assertion was unreliable (D-77); blocked model host → 「語意模型無法載入」 with keyword results; corrupted file refused; keyword-only setting makes no requests |
| Every route | Original D-74 run covered 92 views at two widths. | The old mobile overflow assertion could miss failures. D-77 records a corrected check at 1280, 820 and 390 px. No fresh browser run in E. |
| Contribution flow | `scripts/e2e-contribute.mjs`, keyword and `--hybrid` | Upload the sample PDF, extract, suggest, choose a license (nothing preselected), submit, approve: the note is first for Q23 in both modes, and first (hybrid) or second (keyword, as UI_SPEC expects) for Q24 |
| Interactions | `scripts/ui-check.mjs` | My Space rename and due date persist; Insights unit, semester and access filters change totals and gaps; Settings result-language, text size and clear history work |
| Live site | Earlier deployed build in Chrome | Main question, business question (hybrid) and the English PVD/CVD question give the documented results; 13 routes visited without console errors; every request returned 200; R36 shows its license and an “Open OpenStax” button |

Not tested: real phones, Safari, Firefox, and a clean Windows checkout from the ZIP (§7).

---

## 3. Historical fixes through D-75

| # | Issue | Fix |
| --- | --- | --- |
| 1 | R36 said its OpenStax book is CC BY 4.0; the book page states CC BY-NC-SA 4.0 | Description corrected; its one passage vector re-made; all baselines re-run (numbers unchanged) |
| 2 | OpenStax records had no link, although the interface says they are available as links | `url` and `publisher` added (pages checked); the viewer shows 開啟 OpenStax and the attribution line |
| 3 | About listed MIT OpenCourseWare and Wikipedia excerpts that are not in the data (R05, R08, R11 were never assembled) | Source text matches the corpus (D-75) |
| 4 | About called AI-inferred concept relations "real"; the data has none | Row reads 未啟用 / Not enabled, with the reason |
| 5 | Early About copy called glossary matches AI suggestions. | D-77 corrected the labels. D-78 separately added optional suggestions by meaning. Course suggestions still use shared concepts. |
| 6 | Textbook record notes mentioned an unverified edition and a library link that does not exist | Notes corrected |
| 7 | The review page told reviewers the build "will switch to semantic vectors", and showed that note for a preloaded submission that was never checked | Accurate notes for the TF-IDF fallback and for the preloaded submission |
| 8 | An unknown course address said "This concept could not be found" | 「找不到這門課程。」 |
| 9 | Test runs left scratch result files in `eval/` | Ignored by git and left out of the ZIP |

Fixed earlier on 12 Dec (D-73): a newly approved note could be ranked before its vectors existed in hybrid mode; My Space editing; Insights filters; reproducible hybrid check.

---

## 4. Content and copyright review

| Content | Count | License | Labeled in the app |
| --- | --- | --- | --- |
| Synthetic course material (slides, exercises, labs), written by the author with AI assistance | 18 | CC BY 4.0 | 合成示範 banner and badge |
| Student notes, glossary and study guides in fictional students' voices, written by the author with AI assistance | 9 | CC BY 4.0 or CC BY-NC 4.0 | Provenance and license on every result and in the viewer |
| Restricted and DYU-internal stand-ins (R14, R15) | 2 | Marked all rights reserved / DYU internal to test permissions | 模擬串接 and access badges |
| Records without text: textbooks (R16, R17), OpenStax (R27, R36) | 4 | No source text | Two bibliographic records without a URL and two OpenStax links share one heading |
| Figures and sample PDFs | Author-created demo assets | With their resources | — |

- **Source scope.** The 33 records include no third-party course or book passages, real exam papers or personal student work.
- **People.** The demo personas and lecturers are fictional. About identifies the individual participant, Izzudin Priyambodo, Electrical Engineering, Da-Yeh University. The student ID stays out of public files.
- **DYU facts.** Course names have several sources. R06 and R07 rely on the EE plan for the 108 intake. Semesters and course mappings are illustrative. See [source checks](CONTENT_AUDIT.md#metadata-and-source-checks).
- **Model:** multilingual-e5-small, MIT License, downloaded by the browser after consent, not distributed.
- **Software and fonts.** [Licences](../LICENSES.md) distinguishes direct packages, other lockfile entries and externally loaded fonts. Redistribution review remains open.
- **Earlier package scan.** The D-74 check reported no key patterns. There is no E archive to certify.
- **Review scope.** The 29 full texts request human review. Four external records have author-written descriptions. The two publisher catalogue entries confirm CC BY-NC-SA 4.0. Current reuse terms and edition details need separate confirmation.
- **Open.** The author has 20 Engineering entries to decide, including three lab referrals. Qualified reviewers are needed for eight Management and five Design and Arts entries. No approval has been recorded. The [blank workbook](USER_TESTING_RESULTS.xlsx) has no participants or findings. The code licence is undecided.

---

## 5. Known limitations

- Restricted stand-ins are in downloadable static data. Filtering before ranking limits what the interface returns. A real deployment must authorize access on a server before releasing content.
- The [software findings](CONTENT_AUDIT.md#software-findings) cover two course attributions, five unlinked captions and two bibliographic records with misleading link wording. They remain open.

- Phone testing used Chrome emulation. Real phones, Safari and Firefox remain untested.
- After opt-in the browser downloads and caches about 135 MB for semantic search, and a tab with the model loaded used about 1.1 GB in headless Chrome (`eval/browser-test.md`). Low-memory devices may prefer keyword + concept mode (Settings).
- Collections, history and submissions live in one browser; they are not shared between devices or users.
- Not built (P1 polish, out of scope for this round): full command palette, type-ahead suggestions, library catalogue links for textbook records, AI-inferred concept edges, a 儲存 action on the Concept page.
- The result-language preference reorders results; it does not filter.
- Fonts come from Google Fonts; offline, the app uses system fonts.

---

## 6. Historical size estimates and current presentation budget

| Part | Size | Budget (IMPLEMENTATION_PLAN.md §7) |
| --- | --- | --- |
| Earlier D-74 source ZIP (193 files) | 2.3 MB | Code + data + docs planned at about 1.9 MB |
| Presentation PDF | 843,818 bytes | ≤ 1.8 MB |
| Video | — | ≤ 5.5 MB |
| Private F candidate | Exact bytes and SHA-256 in the release manifest. Recheck after any video addition. | 9.5 MB project target, 10 MB competition limit |

The earlier archive does not establish the size of a future submission. Recalculate with the final file selection.

---

## 7. Submission readiness (IMPLEMENTATION_PLAN.md §8)

| Item | State |
| --- | --- |
| `npm ci && npm run build && npm test` on a clean Windows checkout from the ZIP | Windows remains untested. See the release evidence for Linux. |
| Demo questions work on the hosted site and locally | Local D and F checks recorded. Use only the deployment evidence in the release manifest for hosted status. |
| Leak test passes; nothing restricted for P-LIN or P-GUEST | Done |
| Synthetic and simulated items labeled; About lists real versus simulated | Done (About corrected, D-75) |
| Privacy and package contents | Keep the private candidate and cover-bearing exports outside Git. Never include completed testing records. |
| ZIP ≤ 9.5 MB and cross-device opening | See release manifest for the candidate size. Cross-device opening remains untested. |
| Registration form: problem description option C | Text ready in DEMO_PLAN.md §6. The individual participant submits it. |
| Bilingual text | Dictionary parity checked. This does not establish translation quality on every screen. |
| Video with burned-in zh-TW subtitles | Postponed (D-74) |
| Slides quote only measured numbers | Done (slide 11 cites `eval/results-*.md`) |

**Remaining verification**

1. Obtain the author’s decisions on Engineering and specialist review in the other subjects. Leave all unreviewed notes intact.
2. Run voluntary student sessions before making claims about student value. Use quotes only with explicit consent.
3. Decide the project code licence and verify relevant third-party terms.
4. Real-device, Safari, Firefox and clean Windows checks remain outstanding. Video remains deferred under D-74. Recheck size and submission requirements before entering the competition.
