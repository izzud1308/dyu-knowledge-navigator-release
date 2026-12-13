# Demonstration content audit

**12 December 2026 · Checkpoint E review with the preserved Checkpoint D documentation**

All 33 Markdown resources received a preliminary AI-assisted review of the source body or record, title, authorship fields, course, terms, type, flags and viewer representation. This review includes selected calculations and primary-source checks. It grants **zero technical approvals**, changes no academic text and records no student observations. None of these examples establishes what an instructor taught, assigned or tested at DYU.

## Findings that need attention first

1. **The answer key for R04 needs a decision.** Page 3 asks for a value strictly below 0.7 V. Using the rounded bound as an allowed value exceeds it. The [derivation](CONTENT_REVIEW_CHECKLIST.md#r04) gives the strict range.
2. **Laboratory material needs a supervisor.** R10, R12 and R13 lack tool-specific procedures or ratings. Keep them as illustrative material. R12’s isolated pressure rise measures total gas load, which can include outgassing.
3. **Four generalizations have counterexamples.** Check atmospheric CVD in R09, unequal pulses in R19, crystal-dependent wet etching in R20 and the shrinking occupied range in R31. The examples below and in the checklist propose wording for a human decision.
4. **Check provenance before reuse.** Two historical course names, four third-party records and two simulated sharing cases need particular care. The separate [software findings](#software-findings) describe how the viewer can mislead a reader.

## Reading the inventory

| Flag | Meaning |
| --- | --- |
| A | Verified correct for the stated calculation, source field or internal comparison only. |
| B | Potentially incorrect, incomplete or inconsistent. The review entry gives the passage and suggested change. |
| C | Needs external verification, such as a syllabus, publisher record, equipment manual or underlying data. |
| D | Needs a human subject-matter decision. All resources remain open. |
| E | Copyright or licensing question, including a simulated grant or an unresolved use condition. No infringement finding is implied. |

Click an ID for the review and the title for the original source. The [Engineering checklist](CONTENT_REVIEW_CHECKLIST.md) covers 20 entries. The 13 other entries below cover Management (8) and Design and Arts (5). Four external records are grouped by subject only. The inventory retains their unassigned course fields.

| ID | Title | Type and scope | Course or unit | Origin | Access and licence | Flags |
| --- | --- | --- | --- | --- | --- | --- |
| [R01](CONTENT_REVIEW_CHECKLIST.md#r01) | [半導體元件物理｜MOS 電容與臨界電壓推導](../content/resources/R01.md) | slides · 14 slides | SEMI-DEVPHY | Synthetic | public · CC-BY-4.0 | A B D |
| [R02](CONTENT_REVIEW_CHECKLIST.md#r02) | [半導體元件物理｜能帶與費米能階](../content/resources/R02.md) | slides · 12 slides | SEMI-DEVPHY | Synthetic | public · CC-BY-4.0 | A B D |
| [R03](CONTENT_REVIEW_CHECKLIST.md#r03) | [電子學(二)｜MOSFET 臨界電壓推導筆記](../content/resources/R03.md) | note · 4 pages | EE-ELEC2 | Fictional voice | public · CC-BY-NC-4.0 | A B D |
| [R04](CONTENT_REVIEW_CHECKLIST.md#r04) | [臨界電壓練習題](../content/resources/R04.md) | exercises · 3 pages | EE-ELEC2 | Synthetic | public · CC-BY-4.0 | A B D |
| [R06](CONTENT_REVIEW_CHECKLIST.md#r06) | [半導體物理｜摻雜與載子濃度](../content/resources/R06.md) | slides · 10 slides | EE-SEMIPHYS | Synthetic | public · CC-BY-4.0 | A B C D |
| [R07](CONTENT_REVIEW_CHECKLIST.md#r07) | [固態電子學｜摻雜濃度與費米能階筆記](../content/resources/R07.md) | note · 3 pages | EE-SSE | Fictional voice | public · CC-BY-4.0 | A C D |
| [R09](CONTENT_REVIEW_CHECKLIST.md#r09) | [薄膜工程與實務｜PVD、CVD 與 ALD 比較](../content/resources/R09.md) | slides · 12 slides | SEMI-TFE | Synthetic | public · CC-BY-4.0 | A B D |
| [R10](CONTENT_REVIEW_CHECKLIST.md#r10) | [濺鍍製程參數筆記](../content/resources/R10.md) | note · 3 pages | SEMI-TFE | Fictional voice | public · CC-BY-NC-4.0 | A B C D |
| [R12](CONTENT_REVIEW_CHECKLIST.md#r12) | [半導體設備真空系統實務｜實驗手冊：抽氣與漏氣檢測](../content/resources/R12.md) | lab · 6 pages | SEMI-VAC | Synthetic | public · CC-BY-4.0 | A B C D |
| [R13](CONTENT_REVIEW_CHECKLIST.md#r13) | [電子電路學實驗｜MOSFET 特性曲線量測](../content/resources/R13.md) | lab · 5 pages | EE-ELAB | Synthetic | public · CC-BY-4.0 | A B C D |
| [R14](CONTENT_REVIEW_CHECKLIST.md#r14) | [電子學(一)｜第 9 週講義](../content/resources/R14.md) | slides · 10 slides | EE-ELEC1 | Simulated | course restricted · ALL-RIGHTS-RESERVED | A B C D E |
| [R15](CONTENT_REVIEW_CHECKLIST.md#r15) | [電子學(二)｜期中複習指引](../content/resources/R15.md) | study guide · 4 pages | EE-ELEC2 | Simulated | dyu internal · DYU-INTERNAL | A C D E |
| [R16](CONTENT_REVIEW_CHECKLIST.md#r16) | [Sedra & Smith《Microelectronic Circuits》](../content/resources/R16.md) | textbook · metadata only | Unassigned | Bibliographic | public · LINK-ONLY | A C D E |
| [R17](CONTENT_REVIEW_CHECKLIST.md#r17) | [Neamen《Semiconductor Physics and Devices》](../content/resources/R17.md) | textbook · metadata only | Unassigned | Bibliographic | public · LINK-ONLY | A C D E |
| [R18](CONTENT_REVIEW_CHECKLIST.md#r18) | [工程數學｜傅立葉級數與傅立葉轉換](../content/resources/R18.md) | slides · 12 slides | SEMI-EMATH | Synthetic | public · CC-BY-4.0 | A B D |
| [R19](CONTENT_REVIEW_CHECKLIST.md#r19) | [傅立葉轉換習題](../content/resources/R19.md) | exercises · 4 pages | SEMI-EMATH | Synthetic | public · CC-BY-4.0 | A B D |
| [R20](CONTENT_REVIEW_CHECKLIST.md#r20) | [半導體製程與量測技術｜微影與蝕刻](../content/resources/R20.md) | slides · 12 slides | EE-SEMIPROC | Synthetic | public · CC-BY-4.0 | A B D |
| [R21](CONTENT_REVIEW_CHECKLIST.md#r21) | [半導體術語中英對照表 Semiconductor Glossary](../content/resources/R21.md) | glossary · 4 pages | U-SEMI | Fictional voice | public · CC-BY-4.0 | A D |
| [R22](CONTENT_REVIEW_CHECKLIST.md#r22) | [MOSFET 臨界電壓一頁摘要](../content/resources/R22.md) | note · 2 pages | SEMI-DEVPHY | Fictional voice | public · CC-BY-4.0 | A B D |
| [R23](#r23) | [初級會計(一)｜會計恆等式與借貸法則](../content/resources/R23.md) | slides · 12 slides | AIM-ACC1 | Synthetic | public · CC-BY-4.0 | A D |
| [R24](#r24) | [分錄練習筆記](../content/resources/R24.md) | note · 4 pages | AIM-ACC1 | Fictional voice | public · CC-BY-4.0 | A C D |
| [R25](#r25) | [初級會計(二)｜調整分錄練習](../content/resources/R25.md) | exercises · 5 pages | AIM-ACC2 | Synthetic | public · CC-BY-4.0 | A B D |
| [R26](#r26) | [財務會計入門學習指南](../content/resources/R26.md) | study guide · 6 pages | AIM-ACC1 | Fictional voice | public · CC-BY-4.0 | A B C D |
| [R27](#r27) | [OpenStax《Principles of Accounting, Volume 1: Financial Accounting》](../content/resources/R27.md) | oer · link only | Unassigned | Open link | public · LINK-ONLY | A C D E |
| [R28](#r28) | [會計資訊系統｜交易循環與內部控制](../content/resources/R28.md) | slides · 10 slides | AIM-AIS | Synthetic | public · CC-BY-4.0 | A B D |
| [R29](#r29) | [人工智慧與Python｜用 pandas 整理會計資料](../content/resources/R29.md) | slides · 10 slides | AIM-AIPY | Synthetic | public · CC-BY-4.0 | A B D |
| [R30](#r30) | [色彩學｜色彩模型 RGB、CMYK 與 HSV](../content/resources/R30.md) | slides · 10 slides | MDC-COLOR | Synthetic | public · CC-BY-4.0 | A B C D |
| [R31](#r31) | [數位影像處理｜直方圖等化與頻域濾波筆記](../content/resources/R31.md) | note · 4 pages | MDC-DIP | Fictional voice | public · CC-BY-4.0 | A B D |
| [R32](#r32) | [生成式AI原理與應用｜擴散模型與 Transformer 入門](../content/resources/R32.md) | slides · 10 slides | AIID-GENAI | Synthetic | public · CC-BY-4.0 | A B D |
| [R33](#r33) | [AI 介面可用性檢查清單](../content/resources/R33.md) | study guide · 3 pages | AIID-UIUX | Fictional voice | public · CC-BY-4.0 | A D |
| [R34](#r34) | [統計學(一)｜敘述統計與資料視覺化](../content/resources/R34.md) | slides · 10 slides | AIM-STAT1 | Synthetic | public · CC-BY-4.0 | A B C D |
| [R36](CONTENT_REVIEW_CHECKLIST.md#r36) | [OpenStax《University Physics Volume 3》§9.6 Semiconductors and Doping](../content/resources/R36.md) | oer · link only | Unassigned | Open link | public · LINK-ONLY | A C D E |
| [R37](#r37) | [數位影像處理｜影像增強：直方圖與直方圖等化](../content/resources/R37.md) | slides · 12 slides | MDC-DIP | Synthetic | public · CC-BY-4.0 | A B D |

## Metadata and source checks

- **Coverage.** The 29 full-text resources have 216 numbered slides or pages. Four local catalogue descriptions bring the published index to 220 entries. The [vector manifest](../public/data/vectors.meta.json) adds seven entries for R35, R38 and SUB-SEED-01, giving 227 vectors. These samples are outside the 33. R05, R08 and R11 were never assembled.
- **Classification.** There are 14 slide sets, 6 notes, 3 exercise sets, 3 study guides, 2 labs, 1 glossary, 2 textbook records and 2 open textbook links. Language tags give 24 Traditional Chinese resources, 8 English and 1 mixed. Most titles describe the scope directly. R22 promises one page but has two. The four external descriptions are author-written summaries, with no book pages or book diagrams in the files.
- **Authorship.** All 29 full texts carry an AI-assistance disclosure and request human technical review. Eighteen synthetic resources use demo lecturers. Nine original examples use fictional student voices. R14 and R15 are simulated lecturer materials. The four external records carry a local description note. No change to any authoring note or signature was made.
- **Names and affiliations.** The [DYU directory][dyu] corroborates the five contributing units. Nineteen of the 29 [catalogue courses](../content/atlas/courses.json) have assigned resources. The 28 course-linked resources resolve to a unit and college. R21 is programme-wide. The curated concept and course associations, English translations and semesters do not establish a syllabus, an official translation or a current offering.
- **Engineering.** [ColleGo Electrical Engineering][ee] groups 電子學(一)(二) and 電子電路學實驗(一)(二). R13 uses the combined lab name, so confirm the part before assigning it to a specific section. The [108-entry EE plan][old] lists 半導體物理 and 固態電子學 (R06 and R07). The retrieved ColleGo list did not establish those two names. [ColleGo Semiconductor][semi] supports the four course names used by that programme.
- **Other disciplines.** Compare the five accounting and statistics courses with [ColleGo Accounting and Information Management][aim], the two design courses with [ColleGo AI Innovation Design][aiid], and 色彩學 and 數位影像處理 with the [113 Multimedia Digital Content plan][mdc]. The comparison used Chinese names, allowing for spaces, punctuation and grouped course numbers.
- **Rights.** The 25 public full texts declare [CC BY 4.0][cc] (23) or [CC BY-NC 4.0][ccnc] (R03 and R10). R14 is course-restricted and R15 is DYU-internal. Both are fictional tests of access rules. The four public external records carry `LINK-ONLY`. That field expresses project handling. It does not change the book’s licence or grant redistribution rights.
- **Data flow.** Ingestion is true for 29 local full texts. External AI permission is false for R03, R10, R14, R15 and all four records. No external AI receives source text in this build. Indexing a local record description does not ingest the book. [OpenStax accounting][osbook1] and [physics][osbook2] list [CC BY-NC-SA 4.0][share]. Check current publisher terms separately. Any real course material requires actual author and institutional authorization.
- **Limits.** The search engine filters access for the selected fictional persona in the browser. Anyone who downloads the static corpus can read the simulated restricted content. Real restricted material needs authenticated server enforcement before delivery. No source review here confers legal clearance.

## Management and Design and Arts review

### R23

**The accounting equation** · A D · 初級會計(一) (`AIM-ACC1`) · 會計與資訊管理學系

**Checked** — The owner investment on slide 3 raises cash and equity by 100,000 each. Slides 8–9 balance equipment against cash at 30,000 and receivables against earned service revenue at 12,000.

**Review point** — Slide 11’s “平衡不代表沒有錯” is consistent with its omitted-entry example. No change proposed for these transactions.

**Awaiting human verification** — An accounting instructor should check account names, contra-account exceptions and transaction timing in the introductory course.

**Basis** · [R24](../content/resources/R24.md) and [R25](../content/resources/R25.md) for internal comparisons

### R24

**Journal entry practice** · A C D · 初級會計(一) (`AIM-ACC1`) · 會計與資訊管理學系

**Checked** — Page 2 debits this month’s utilities and credits cash for 3,500. The 50,000 bank borrowing debits cash and credits a liability. Page 3 distinguishes a prepayment from unearned revenue.

**Review point** — “支付本月水電費” fits the entry under that assumption. The fictional narrator’s recollection on page 4 cannot establish a real class history. Keep the fictional attribution.

**Awaiting human verification** — Confirm the introductory course’s vocabulary and whether the expense was previously accrued. These examples assume an immediate expense and receipt of the loan proceeds.

**Basis** · [R23](../content/resources/R23.md) slides 5–9

### R25

**Period-end adjustments** · A B D · 初級會計(二) (`AIM-ACC2`) · 會計與資訊管理學系

**Checked** — Pages 2–5 contain four groups and five adjusting entries. Rent is 120,000 × 3/12 = 30,000. Wages are 15,000. Annual depreciation is 360,000 / 5 = 72,000. Revenue is 60,000 × 2/6 = 20,000. Simple interest is 100,000 × 6% × 3/12 = 1,500.

**Review point** — Page 3 gives “設備成本 360,000 元，耐用 5 年、無殘值、直線法” without an in-service date. State that the asset was available for the full year or ask for annual depreciation explicitly.

**Awaiting human verification** — Check the full service periods, straight-line assumption and the separate expense, asset, liability and revenue accounts.

**Basis** · [R26](../content/resources/R26.md) page 5 and the exercise inputs

### R26

**Financial statements and materiality** · A B C D · 初級會計(一) (`AIM-ACC1`) · 會計與資訊管理學系

**Checked** — Pages 2 and 5 describe a balanced accounting equation and adjustments consistent with R25. The final sentence on page 6 recognizes judgment.

**Review point** — Page 3’s “The main financial statements” lists three. Label it an introduction to three statements or add changes in equity, notes and the other components required by the applicable framework. Page 6 says “an error below that amount is unlikely to change a reader's decision”. Replace the suggested safe threshold with consideration of both size and qualitative circumstances, including small errors.

**Awaiting human verification** — Ask a financial reporting instructor to identify the applicable framework and reporting period. The SEC bulletin illustrates a risk and does not establish local requirements.

**Basis** · [IFRS Foundation, IAS 1][ifrs] and [US SEC, SAB 99][article]

### R27

**External accounting reference** · A C D E · No assigned course or department · external record grouped by topic

**Checked** — The catalogue matches the named financial accounting volume and CC BY-NC-SA 4.0. There are no book pages in the resource. The local synopsis is distinct from the publisher’s content.

**Review point** — The note says “OpenStax does not allow its books to be ingested into generative AI offerings without permission.” The checked catalogue establishes the licence, but does not settle that separate policy. Preserve the link-only rule. If no current authority is available, describe the restriction as a project choice. The same note occurs in R36.

**Awaiting human verification** — Have a librarian check the live edition, attribution and current publisher terms before any reuse. An accounting instructor should check the intended topics in that edition.

**Basis** · [OpenStax catalogue][osbook1] and [book landing page][os27]

### R28

**Transaction cycles and internal controls** · A B D · 會計資訊系統 (`AIM-AIS`) · 會計與資訊管理學系

**Checked** — Slide 4’s “驗收單與發票、訂單三者核對” describes a three-way comparison for purchases of goods. Slides 7–8 distinguish segregation of duties, input checks and logging.

**Review point** — Slide 10 says “內部控制確保資料可信”. Controls reduce risk. Errors can pass a balance check, and approvals can be bypassed. Describe improved reliability and residual risk.

**Awaiting human verification** — Ask an accounting information systems instructor to check service purchases, exceptions and the assumptions behind automated posting.

**Basis** · [R23](../content/resources/R23.md) on balanced omissions

### R29

**Summarizing transactions with pandas** · A B D · 人工智慧與Python (`AIM-AIPY`) · 會計與資訊管理學系

**Checked** — The group and pivot operations on slides 4–5 can aggregate numeric amounts by existing keys. Slide 9 uses an upper fence to select entries for inspection, without declaring fraud.

**Review point** — Slide 4’s `df.groupby("科目")["金額"].sum()` alone does not reconcile an unsigned journal to closing balances. A debit and credit of 100 in one account total 200 unsigned but net to zero. Define signs, period and opening balances. Derive “月份” before the pivot. The file teaches no Python loop, explaining why B01’s result is misleading.

**Awaiting human verification** — A Python and accounting reviewer should test the snippets with a non-sensitive journal, debit and credit directions, missing values, opening balances and an explicit month field. No journal accompanies the slides.

**Basis** · [groupby][pgrp], [pivot_table][pivot] and [held-out B01](../eval/results-heldout.md)

### R30

**RGB, CMYK and HSV** · A B C D · 色彩學 (`MDC-COLOR`) · 多媒體數位內容學士學位學程

**Checked** — Slide 2 correctly counts 256 values per 8-bit channel. The slide 4 gamut warning is useful. HSV value is the maximum RGB channel in the usual conversion.

**Review point** — “送印前要轉成 CMYK” on slide 4 is too broad. Some print providers perform the conversion. Follow the provider’s input requirements and specify the output profile before proofing.

**Awaiting human verification** — Have a colour specialist check the intended print workflow, output profile, proofing and the distinction between HSV value and luminance.

**Basis** · [ICC profiles][icc] and [OpenCV colour conversions][hsv]

### R31

**Discrete histogram equalization and filtering** · A B D · 數位影像處理 (`MDC-DIP`) · 多媒體數位內容學士學位學程

**Checked** — Counts 6, 5, 3, 2 on page 2 give cumulative counts 6, 11, 14, 16. Multiplying by 3/16 and rounding gives 1, 2, 3, 3. Page 4 calls equalization a first attempt.

**Review point** — “重點是讓分布變寬” on page 2 conflicts with this example. Its occupied range shrinks from 0–3 to 1–3. Explain redistribution and possible local contrast gains, with no guaranteed widening or uniformity.

**Awaiting human verification** — Ask an imaging reviewer to compare this discrete mapping with a normalized variant and check the frequency filter, ringing and noise cautions.

**Basis** · [OpenCV tutorial][opencv] and [R37](../content/resources/R37.md) slides 6–10

### R32

**Generative models in a course example** · A B D · 生成式AI原理與應用 (`AIID-GENAI`) · AI創新設計學士學位學程

**Checked** — Slides 3 and 5 give recognizable introductory accounts of denoising and attention. The resource is course content. Navigator uses retrieval and has no LLM.

**Review point** — Slide 6’s “以預測下一個詞的方式訓練” generalizes one objective to all LLMs. Say that many autoregressive models predict the next token, which can be part of a word. Other objectives exist.

**Awaiting human verification** — An ML instructor should separate architecture, training objective and conditioning. Verify when noise prediction and text conditioning apply.

**Basis** · [DDPM][ddpm], [Attention Is All You Need][attn] and [GPT-3][token]

### R33

**Usability heuristics for AI interfaces** · A D · AI UI/UX設計 (`AIID-UIUX`) · AI創新設計學士學位學程

**Checked** — The title fits the checklist. “Let users accept, edit or reject each suggestion.” on page 2 illustrates user control. Page 3 calls for testing.

**Review point** — No factual correction identified. This fictional guide gives design advice. It does not document a user session or establish that Navigator meets every recommendation.

**Awaiting human verification** — A UX reviewer should define failure severity and assess whether users can tell when an AI suggestion is uncertain, undo an action and inspect its evidence.

**Basis** · [Nielsen’s usability heuristics][hci]

### R34

**Descriptive statistics and visualization** · A B C D · 統計學(一) (`AIM-STAT1`) · 會計與資訊管理學系

**Checked** — The sample variance denominator on slide 3 is n − 1 for n > 1. The illustrative 64% on slide 6 would equal 32 of 50. No underlying observations are provided.

**Review point** — Slide 5 says “以長條高度表示各組次數”. Specify equal-width bins for this count plot. With unequal widths, use density so area represents frequency. The caption “50 位同學通勤時間的直方圖” has no linked plot. Supply labelled synthetic counts or explicitly call the example hypothetical.

**Awaiting human verification** — A statistics reviewer should check interval endpoints, the median for even samples, the two quartile fences and the commutes example. No student data can be inferred.

**Basis** · [NIST histogram guidance][histo] and [skewness][nist]

### R37

**Equalization in the demonstration** · A B D · 數位影像處理 (`MDC-DIP`) · 多媒體數位內容學士學位學程

**Checked** — Slide 7’s eight counts total 100. Rounding 7 × cumulative count / 100 gives 1, 4, 5, 6, 7, 7, 7, 7. The two source PNGs confirm slide 8’s “分布延伸到 0–255”. The measured ranges are 14–69 and 0–255. Standard deviations are 8.63 and 71.78 for 230,400 pixels each.

**Review point** — Slide 4 says “對比低的照片，長條集中在中間一小段”. A narrow cluster can be off-centre, including 14–69 here. Slide 6 uses the simple CDF while slide 8 credits “OpenCV equalizeHist”, which subtracts the first occupied cumulative count for nonconstant data. Explain the distinction. Both rounded mappings reproduce these pixels, so pixel agreement alone cannot identify the generating tool.

**Awaiting human verification** — Ask an imaging reviewer to compare the two formulas, inspect grain and clipping, and distinguish HSV value from luma. Slides 2 and 4 have captions only. Slide 8 supplies the linked comparison.

**Basis** · [OpenCV source][opencvcode], [colour conversions][hsv] and [local statistics](../content/figures/R37-stats.json)


## Software findings

These observations come from the stored data and code paths. The steps below allow a manual check. No software fixes or new browser tests were performed in E.

| Severity | How to check | Evidence and effect | Proposed action after approval |
| --- | --- | --- | --- |
| Medium · source attribution | Open EE-SEMIPHYS and EE-SSE and compare their source lines with the 108-entry plan. | [Course](../src/pages/Course.tsx#L23) and [Explore](../src/pages/Explore.tsx#L54) read a single [unit source](../content/atlas/unit_sources.json) for all EE courses. The synthetic banner in [Resource](../src/pages/Resource.tsx#L82) also uses a broad source. A current ColleGo label can obscure R06 and R07’s historical basis. | Carry per-course source overrides into each location and show the plan year. Check the two exceptions and a current course in both languages. |
| Medium · visible evidence | Compare the source comments for R01 slide 7, R02 slide 9, R34 slide 5 and R37 slides 2 and 4 with their viewer pages. Use R37 slide 8 as the positive control. | [The build](../scripts/build-data.mjs) attaches figures only for Markdown image links. [Search](../src/search/core.mjs) includes captions, while [the viewer](../src/pages/Resource.tsx#L153) requires an attached image to show one. Five captions have no corresponding linked image on that slide. A match may lack visible supporting material. | Add authorized figures or expose an accurate description and make search evidence match the visible text. Check caption-only matches and rerun retrieval tests for content changes. |
| Low · record label | Open R16 or R17 and compare with R27. | The [record panel](../src/pages/Resource.tsx#L128) uses a link-only heading for bibliographic records but only renders a button when a URL exists. R16 and R17 have none. | Give bibliographic records their own label. Keep the external buttons conditional. Verify all four records in both languages. |

## How to reproduce the main checks

Use the repository parser in [build-data.mjs](../scripts/build-data.mjs), compare each file ID, page marker and rights field with the generated corpus, and join course IDs to the Atlas. Keep the R37 image links separate from the parsed text. For R31 and R37 compute cumulative counts, divide by the total, multiply by L − 1 and round half up. For the source PNGs, compare all 640 × 360 pixels in [dark](../content/figures/R37-dark.png) and [equalized](../content/figures/R37-equalized.png). The first occupied bin contains 49 pixels. Compare the rounded simple mapping with the variant that first subtracts 49 from both cumulative and total counts. Each yields zero pixel differences for these files only.

Arithmetic checks and source comparisons do not substitute for subject review. The [checkpoint report](CHECKPOINT_E_REPORT.md) explains the approval and regression steps.

[aiid]: https://collego.edu.tw/Highschool/DepartmentIntro?dept_id=042039
[aim]: https://collego.edu.tw/Highschool/DepartmentIntro?dept_id=042022
[article]: https://www.sec.gov/interps/account/sab99.htm
[attn]: https://arxiv.org/abs/1706.03762
[cc]: https://creativecommons.org/licenses/by/4.0/
[ccnc]: https://creativecommons.org/licenses/by-nc/4.0/
[ddpm]: https://arxiv.org/abs/2006.11239
[dyu]: https://www.dyu.edu.tw/overview.html
[ee]: https://collego.edu.tw/Highschool/DepartmentIntro?dept_id=042005
[hci]: https://www.nngroup.com/articles/ten-usability-heuristics/
[histo]: https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm
[hsv]: https://docs.opencv.org/4.13.0/de/d25/imgproc_color_conversions.html
[icc]: https://www.color.org/iccprofile/
[ifrs]: https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/
[mdc]: https://mdc.dyu.edu.tw/files/113Program-240627.pdf
[nist]: https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm
[old]: https://ee.dyu.edu.tw/provision-slick/files/ee202001203342-pdf.pdf
[opencv]: https://docs.opencv.org/4.13.0/d5/daf/tutorial_py_histogram_equalization.html
[opencvcode]: https://raw.githubusercontent.com/opencv/opencv/4.x/modules/imgproc/src/histogram.cpp
[os27]: https://openstax.org/details/books/principles-financial-accounting
[osbook1]: https://openstax.org/apps/cms/api/v2/pages/303/
[osbook2]: https://openstax.org/apps/cms/api/v2/pages/95/
[pgrp]: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.groupby.html
[pivot]: https://pandas.pydata.org/docs/reference/api/pandas.pivot_table.html
[semi]: https://collego.edu.tw/Highschool/DepartmentIntro?dept_id=042083
[share]: https://creativecommons.org/licenses/by-nc-sa/4.0/
[token]: https://arxiv.org/abs/2005.14165
