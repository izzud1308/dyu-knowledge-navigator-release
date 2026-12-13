# Checkpoint E review and verification report

**12 December 2026 · DYU Knowledge Navigator · Local documentation work**

The author has a [20-item Engineering checklist](CONTENT_REVIEW_CHECKLIST.md), a [33-resource audit](CONTENT_AUDIT.md) and a [student study protocol](USER_TESTING_PROTOCOL.md) with an [empty recording sheet](USER_TESTING_RESULTS.xlsx). **No human technical approvals or student results are recorded.** The content and product code are unchanged.

The review used the verified Checkpoint D documentation. The local D outputs and research drafts were preserved. No commit, push, deployment, submission archive or checkpoint F work occurred.

## What to review first

- **R04, page 3.** A strict threshold below 0.7 V requires γ below approximately 0.559017 V¹ᐟ². At 0.56, the example gives 0.70044 V. The [checklist](CONTENT_REVIEW_CHECKLIST.md#r04) gives the exact boundary and two possible revisions. The author must decide before changing the key.
- **R10, R12 and R13.** Ask the lab supervisor about equipment limits, the approved procedure and the interpretation of pressure rise. The demo gives insufficient information to authorize equipment use.
- **R09, R19 and R20.** Check growth per cycle and atmospheric CVD, pulse width in convolution and exceptions to simplified wet and dry etching rules. R22’s one-page title conflicts with two numbered units.
- **Other subjects.** Refer eight Management resources and five Design and Arts resources to qualified reviewers. For example, R25 needs an explicit full-year assumption, R29 needs journal sign conventions and R31’s four-level example narrows the occupied range.
- **Rights and provenance.** Confirm textbook editions, the exact R36 section, current OpenStax use terms and any real sharing grants. The catalogue supports CC BY-NC-SA 4.0 for both OpenStax books. The metadata alone cannot verify the separate generative-use statement.
- **Software.** Two medium-severity findings cover older course sources and captions without viewer images. One low-severity finding concerns bibliographic link wording. See the [reproduction steps](CONTENT_AUDIT.md#software-findings). These issues remain open.

## Evidence reviewed

| Check | Result | Limit |
| --- | --- | --- |
| Published corpus | All 33 source files match the inventory. There are 216 numbered units and four external records with local descriptions. Titles, types, course or programme, concept IDs, access and licensing fields were cross-checked. | Official course names do not authenticate synthetic material or establish a current offering. |
| Human review forms | 16 course-related Engineering entries, one programme glossary and three external records. Twenty pending decisions, 40 unchecked steps and blank correction fields. The remaining 13 resources have review entries in the audit. | No authoring note or indexed passage was changed. |
| Source evidence | 49 quoted fragments matched the corresponding Markdown sources. Selected references are linked to their findings. The earlier ten-resource draft and 196 supporting files were retained. | The supporting directory includes download logs and failed fetches. It does not represent 196 independent sources. |
| Numerical examples | Recalculated the threshold, carrier, adjustment and histogram examples. Both documented rounded equalization variants reproduced every pixel of the supplied R37 output image. | Arithmetic alone cannot establish a teaching model, laboratory safety, or the image-generation method. |
| Study materials | Three tasks include personal search, the exact Chinese Q24 and the English Q25. Two feedback prompts match the workbook. The archive opens with two sheets, 30 blank task rows, 10 blank feedback rows and nine input validation rules. Only the header rows contain values. | No interviews, ratings, timings or quotations have been collected. |
| Preserved D files | All six saved output hashes match. This covers the PPTX with notes, PDF, documentation patch and three saved Markdown copies. D’s rehearsal plan and QA remain unchanged in the checkout. | The working copy of PROJECT_STATE gains E’s record. The saved D copy is retained separately. |
| Earlier E technical checks | The isolated data build reproduced the saved data byte for byte. All 12 tests passed and TypeScript passed with `--noEmit`. The permission and excerpt checks found zero tested leaks, 111/111 keyword excerpts and 104/104 browser-vector hybrid excerpts verbatim. | These results predate the final documentation edits. No code, data, vectors or model settings changed afterward. They are regression checks on a simulated client-side permission model. |

## What the evaluations establish

The [held-out file](../eval/results-heldout.md) contains 25 answerable questions, 11 off-topic questions and the separate B01 case. Keyword + concept search placed an expected item in the top three for **11/25**, hybrid for **18/25**. Chinese paraphrases accounted for the gain, from 5/13 to 12/13. English-to-Chinese remained **2/7 in both modes**. Neither mode answered N01–N11. **Both returned R29 incorrectly for B01**, a Python loop question. The source teaches pandas aggregation.

In the [separate tagging test](../eval/results-ai.md), the model showed the intended concept for 9/16 everyday prompts, suggested nothing for seven and displayed five incorrect suggestions. A prompt can have several tags. These are author-written checks. They establish neither student demand nor campus impact. Search still uses browser-side BM25, optional multilingual embeddings, reciprocal rank fusion and the existing gate at τ = 0.86. Source excerpts are extractive. No LLM or held-out tuning was introduced.

## Documentation reconciliation

| Files | Action |
| --- | --- |
| [QA](FINAL_QA_REPORT.md), [independent audit](FINAL_INDEPENDENT_AUDIT.md), [roadmap](IMPROVEMENT_ROADMAP.md) | Separated historical observations from local evidence. Recorded review ownership, limitations and untested work. Earlier audit scores remain historical. |
| [Architecture](AI_ARCHITECTURE.md), [product](PRODUCT_SPEC.md) | Matched browser behaviour, Float32 vector storage, evidence rules, model consent, actual demo landing pages and simulated capabilities to the implementation. |
| [Demo data](DEMO_DATA_SPEC.md), [licences](../LICENSES.md), [README](../README.md) | Corrected corpus counts, absent excerpts, restricted stand-ins, model opt-in, external records and scope of rights evidence. |
| [Enhancement report](AI_ENHANCEMENT_REPORT.md), [demo plan](DEMO_PLAN.md) | Reviewed without modification. The D-78 results and D presentation notes already report the relevant limitations. |
| [Project state](PROJECT_STATE.md) | Retained D-79 and earlier decisions. Recorded the documentation scope separately from the pending human work and checkpoint F. |

## Actions that still require people

The author should enter decisions against exact revisions. Use a private copy of the blank workbook for 5–10 consenting, currently enrolled DYU students. Keep names and student numbers out of the study. Only use quotations with explicit permission for the exact words. Keep completed records outside the public repository.

If an indexed change is later approved, record the source and rationale, rebuild data and embeddings, refresh the browser checks and compare evaluation and leak results using the [regression procedure](IMPROVEMENT_ROADMAP.md#5-re-validation-required-after-any-search-change-p2-1-to-p2-5-p1-7-text-edits). Reserve calibration for development data. No re-embedding was necessary for this documentation work.
