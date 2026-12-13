# Demo Dataset Specification

Phase 3 design, updated against the shipped demo on 12 December 2026. See the [source-by-source audit](CONTENT_AUDIT.md) for evidence and open questions.

## 1. Rules

1. **Public facts.** Match course and unit names to the sources in §4. [The source register](CONTENT_AUDIT.md#metadata-and-source-checks) identifies historical exceptions to the unit-wide labels.
2. **Course materials are never presented as official.**
   - The 29 full texts are authored examples. The other four entries are descriptions of outside works. No third-party excerpts were assembled.
   - Synthetic material is mapped to real course names only to show how the system works. It always carries the banner *「合成示範內容，非官方課程教材」/ "Synthetic demo content. Not official course material."*
3. **No real people on synthetic content.**
   - Instructors appear as placeholders (示範教師 A / Demo Lecturer A).
   - Personas and contributors are fictional, and are marked as fictional in the UI.
4. **No unauthorized textbooks.**
   - Commercial textbooks appear only as bibliographic entries. Neither record currently links to the library.
   - OpenStax entries link to the publisher. Keep book text out of ingestion and external AI. See §7 for limits on the licence check.
5. **No private records.** No student IDs, grades, emails or other personal data, even fictional.
6. **Meaningful search.**
   - The evaluation includes unsupported and off-topic questions. Report misses as well as hits.
   - The corpus includes realistic distractors, such as "materiality threshold" in accounting, which must not match "threshold voltage".
7. **Technical accuracy.** All 29 full texts still request human review. Each of the four external records has a local description note. Record approval only after the individual review takes place.

## 2. Coverage summary

| Dimension | Target | This spec |
| --- | --- | --- |
| Colleges with demo resources | Several | Three of seven. Engineering, Management, and Design and Arts. The directory covers 39 units in colleges plus six others. |
| Units with demo resources | — | 5: Electrical Engineering; Bachelor Program in Semiconductor; Accounting and Information Management; Multimedia Digital Content; AI Innovation Design |
| Courses | 10–20 | 19 with assigned resources and 10 more in the Atlas. The catalogue does not establish current availability. |
| Resources | 25–60 | 33 published entries before access filtering, including 29 full texts and four records. R35 and R38 are contribution samples. |
| Semesters | Multiple | 113-1 to 115-1 (fall 2024 to fall 2026); five terms |
| Resource types | Varied | Slides 14 · notes 6 · exercises 3 · labs 2 · study guides 3 · glossary 1 · textbook records 2 · open links 2 |
| Languages | zh-Hant and en | 24 zh-Hant · 8 en · 1 mixed. Cross-language recall is limited. |
| Passages | — | 216 numbered units plus four local descriptions = 220 published entries. Seven sample vectors bring the file total to 227. |
| Concepts | — | 39 in 8 domains (K-HIST and K-ENHANCE added in the Phase 4 revision) |
| International College | Optional | Shown at unit level (verified names) plus the international persona. No course content unless a verified course name is added (PROJECT_STATE.md, open items). |

## 3. Institutional records (official public data)

**Sources:**
- Overview of all colleges and units: https://www.dyu.edu.tw/overview.html (checked 9 Dec 2026)
- MOE ColleGo:
  - EE `dept_id=042005`
  - Semiconductor `042083`
  - Accounting and Information Management `042022`
  - AI Innovation Design `042039`
  - URL pattern: `https://collego.edu.tw/Highschool/DepartmentIntro?dept_id=…` (ColleGo pages updated Oct 2026)
- EE 2019-intake curriculum file: https://ee.dyu.edu.tw/provision-slick/files/ee202001203342-pdf.pdf
- Multimedia Digital Content curriculum (113 intake): https://mdc.dyu.edu.tw/files/113Program-240627.pdf
- General Education syllabus sample (大學入門(二), 114-2): https://syl.dyu.edu.tw/syllabus/1142_S/S11420181.pdf

Import all 7 colleges and their 39 units from the overview, plus the 6 units the page lists outside colleges under 「其他」 (師資培育中心, 國際語言中心, 通識教育中心, 華語教學中心, 體育室, 校安中心): 45 units in all, as the Phase 4 explorer shows (rechecked 11 Dec 2026). Keep the Phase 1 English working names and flags. The ids below cover the units that hold demo data.

| Unit id | College | 中文 | English (working unless noted) |
| --- | --- | --- | --- |
| U-EE | 工學院 Engineering | 電機工程學系 | Electrical Engineering |
| U-SEMI | 工學院 Engineering | 半導體學士學位學程 | Bachelor Program in Semiconductor |
| U-AIM | 管理學院 Management | 會計與資訊管理學系 | Accounting and Information Management |
| U-MDC | 設計暨藝術學院 Design and Arts | 多媒體數位內容學士學位學程 | Multimedia Digital Content (official, per curriculum file) |
| U-AIID | 設計暨藝術學院 Design and Arts | AI創新設計學士學位學程 | AI Innovation Design |
| U-GEC | (non-college unit) | 通識教育中心 | General Education Center |

## 4. Courses

Chinese names are compared with the cited listings. Some courses group parts I and II. EE-ELAB leaves the part unspecified. EE-SSE and EE-SEMIPHYS have historical evidence only. English names are working translations. Course links and semesters are illustrative.

| Course id | 中文名稱 | English | Unit | Year | Source | Resources |
| --- | --- | --- | --- | --- | --- | --- |
| EE-ELEC1 | 電子學(一) | Electronics I | U-EE | — | ColleGo 042005 (required) | R14 |
| EE-ELEC2 | 電子學(二) | Electronics II | U-EE | — | ColleGo 042005 (required) | R03, R04, R15, (R35) |
| EE-CIRC | 電路學 | Circuit Theory | U-EE | — | ColleGo 042005 | Atlas only |
| EE-EM | 電磁學 | Electromagnetics | U-EE | — | ColleGo 042005 | Atlas only |
| EE-ELAB | 電子電路學實驗 | Electronic Circuits Laboratory | U-EE | — | ColleGo 042005 | R13 |
| EE-SEMIPROC | 半導體製程與量測技術 | Semiconductor Process and Measurement Technology | U-EE | — | ColleGo 042005 | R20 |
| EE-SSE | 固態電子學 | Solid-State Electronics | U-EE | — | EE 2019-intake plan (`older_plan_only`) | R07 |
| EE-SEMIPHYS | 半導體物理 | Semiconductor Physics | U-EE | — | EE 2019-intake plan (`older_plan_only`) | R06 |
| SEMI-BASICEE | 基本電學 | Basic Electricity | U-SEMI | 1 | ColleGo 042083 | Atlas only |
| SEMI-MSE | 材料科學與工程導論 | Introduction to Materials Science and Engineering | U-SEMI | 1 | ColleGo 042083 | Atlas only |
| SEMI-ELEC | 電子學 | Electronics | U-SEMI | 2 | ColleGo 042083 | Atlas only |
| SEMI-EMATH | 工程數學 | Engineering Mathematics | U-SEMI | 2 | ColleGo 042083 | R18, R19 |
| SEMI-TFE | 薄膜工程與實務 | Thin Film Engineering and Practice | U-SEMI | 2 | ColleGo 042083 | R09, R10 |
| SEMI-PKG | 半導體封測技術與實務 | Semiconductor Packaging and Testing | U-SEMI | 2 | ColleGo 042083 | Atlas only |
| SEMI-DEVPHY | 半導體元件物理 | Semiconductor Device Physics | U-SEMI | 2 | ColleGo 042083 | R01, R02, R22 |
| SEMI-EQUIP | 半導體設備系統實務 | Semiconductor Equipment Systems Practice | U-SEMI | 3 | ColleGo 042083 | Atlas only |
| SEMI-PROC | 半導體製程技術 | Semiconductor Process Technology | U-SEMI | — | ColleGo 042083 | Atlas only |
| SEMI-VAC | 半導體設備真空系統實務 | Semiconductor Equipment Vacuum Systems Practice | U-SEMI | — | ColleGo 042083 | R12 |
| AIM-ACC1 | 初級會計(一) | Elementary Accounting I | U-AIM | 1 | ColleGo 042022 | R23, R24, R26 |
| AIM-ACC2 | 初級會計(二) | Elementary Accounting II | U-AIM | 1 | ColleGo 042022 | R25 |
| AIM-IACC1 | 中級會計(一) | Intermediate Accounting I | U-AIM | 2 | ColleGo 042022 | Atlas only |
| AIM-STAT1 | 統計學(一) | Statistics I | U-AIM | 2 | ColleGo 042022 | R34 |
| AIM-AIS | 會計資訊系統 | Accounting Information Systems | U-AIM | 2 | ColleGo 042022 | R28 |
| AIM-AIPY | 人工智慧與Python | Artificial Intelligence and Python | U-AIM | 2 | ColleGo 042022 | R29 |
| MDC-COLOR | 色彩學 | Color Theory | U-MDC | — | MDC curriculum file | R30 |
| MDC-DIP | 數位影像處理 | Digital Image Processing | U-MDC | — | MDC curriculum file | R31 |
| AIID-GENAI | 生成式AI原理與應用 | Generative AI: Principles and Applications | U-AIID | — | ColleGo 042039 | R32 |
| AIID-UIUX | AI UI/UX設計 | AI UI/UX Design | U-AIID | — | ColleGo 042039 | R33 |
| GEC-UNI2 | 大學入門(二) | Introduction to University II | U-GEC | — | Syllabus PDF, 114-2 | Atlas only |

Before content authoring, re-open each source once and confirm the exact Chinese name of every course in this table. Update `verified_at` (30 minutes; IMPLEMENTATION_PLAN.md, Day 1).

### Course relations (`course_relations.json`)
| From → To | Type | Provenance | UI wording |
| --- | --- | --- | --- |
| EE-ELEC1 → EE-ELEC2 | sequence | `curriculum_sequence` | "Numbered series in the official course list" |
| AIM-ACC1 → AIM-ACC2 | sequence | `curriculum_sequence` | same |
| AIM-ACC2 → AIM-IACC1 | sequence | `curriculum_sequence` | "Year 1 → year 2 in the official course map (not a stated prerequisite)" |
| SEMI-BASICEE → SEMI-ELEC | sequence | `curriculum_sequence` | same |
| SEMI-MSE → SEMI-TFE | sequence | `curriculum_sequence` | same |
| SEMI-DEVPHY → SEMI-EQUIP | sequence | `curriculum_sequence` | "Year 2 → year 3 in the official course map" |
| Any other course pair | related | `ai_inferred` | Generated by `relate.ts` from shared concepts; dashed |

No syllabus prerequisite fields were collected, so no relation is labeled `prerequisite_stated`.

## 5. Concepts (`concepts.json`)

Aliases below are the minimum. Authors may add more. Each concept needs a one- or two-sentence definition in each language, marked `author_written`.

| Id | 中文 | English | Key aliases and symbols | Domain | Level |
| --- | --- | --- | --- | --- | --- |
| K-BAND | 能帶 | Energy band | 能帶圖, 能隙; band diagram, band gap; E_C, E_V, E_g | devices | intro |
| K-FERMI | 費米能階 | Fermi level | 費米電位; Fermi potential; E_F, \phi_F | devices | intermediate |
| K-DOPING | 摻雜 | Doping | 摻雜濃度, 施體, 受體; dopant, donor, acceptor; N_D, N_A | devices | intro |
| K-NTYPE | n 型半導體 | n-type semiconductor | N型; n-type | devices | intro |
| K-PTYPE | p 型半導體 | p-type semiconductor | P型; p-type | devices | intro |
| K-PN | pn 接面 | pn junction | PN接面, 空乏區; depletion region; V_{bi} | devices | intermediate |
| K-MOSCAP | MOS 電容 | MOS capacitor | 金氧半電容, 反轉, 空乏, 累積; inversion; C_{ox}, V_{FB} | devices | intermediate |
| K-MOSFET | 金氧半場效電晶體 | MOSFET | 場效電晶體; field-effect transistor | devices | intermediate |
| K-VT | 臨界電壓 | Threshold voltage | 閾值電壓, 臨限電壓, 起始電壓; turn-on voltage; V_T, V_{TH}, Vth | devices | intermediate |
| K-BODY | 基體效應 | Body effect | 基底效應, 背閘效應; back-gate effect; \gamma, V_{SB} | devices | advanced |
| K-SUBTH | 次臨界導通 | Subthreshold conduction | 次臨界, 次臨界區, 次臨界擺幅; subthreshold swing | devices | advanced |
| K-SMALLSIG | 小訊號模型 | Small-signal model | 小信號模型, 轉導; transconductance; g_m, r_o | devices | intermediate |
| K-CMOSINV | CMOS 反相器 | CMOS inverter | 反相器; inverter | devices | intermediate |
| K-TFDEP | 薄膜沉積 | Thin-film deposition | 鍍膜, 薄膜成長; film growth | process | intro |
| K-CVD | 化學氣相沉積 | Chemical vapor deposition | CVD, PECVD, LPCVD | process | intermediate |
| K-PVD | 物理氣相沉積 | Physical vapor deposition | 濺鍍, 蒸鍍; sputtering, evaporation | process | intermediate |
| K-ALD | 原子層沉積 | Atomic layer deposition | ALD | process | advanced |
| K-VACUUM | 真空系統 | Vacuum systems | 真空幫浦, 抽氣, 漏氣檢測; pump-down, leak detection | process | intro |
| K-LITHO | 微影 | Photolithography | 黃光, 光阻, 顯影; photoresist (曝光 and "exposure" removed: they matched photo exposure) | process | intermediate |
| K-ETCH | 蝕刻 | Etching | 乾蝕刻, 濕蝕刻; plasma etching | process | intermediate |
| K-PACKAGE | 封裝與測試 | Packaging and testing | 封測; packaging | process | intro |
| K-FOURIER | 傅立葉分析 | Fourier analysis | 傅立葉級數, 傅立葉轉換, 傅氏轉換; Fourier transform | math | intermediate |
| K-FREQFILT | 頻域濾波 | Frequency-domain filtering | 低通濾波, 高通濾波; low-pass filter | image | intermediate |
| K-HISTEQ | 直方圖等化 | Histogram equalization | 直方圖均衡化, 均衡化; $s_k$ | image | intro |
| K-ENHANCE | 影像增強 | Image enhancement | 影像強化, 對比度, 對比增強, 提高對比, 增加對比, 亮度與對比; image enhancement, contrast enhancement, low contrast, improve contrast | image | intro |
| K-COLOR | 色彩模型 | Color models | 色彩空間, RGB, CMYK, HSV, 色相; color space, hue | image | intro |
| K-GENAI | 生成式 AI | Generative AI | 生成式人工智慧, 擴散模型, 大型語言模型; diffusion model, LLM, transformer | ai | intro |
| K-UXHEUR | 可用性原則 | Usability heuristics | 使用性原則, 啟發式評估; heuristic evaluation | design | intro |
| K-DT | 設計思考 | Design thinking | 設計思維 | design | intro |
| K-ACCEQ | 會計恆等式 | Accounting equation | 會計方程式, 資產＝負債＋權益 | accounting | intro |
| K-DEBCRED | 借貸法則 | Debit and credit rules | 借方, 貸方, 複式簿記; double-entry | accounting | intro |
| K-JOURNAL | 分錄 | Journal entries | 日記簿, 過帳; journalizing, posting | accounting | intro |
| K-ACCRUAL | 權責發生制 | Accrual basis | 應計基礎, 權責基礎; accruals | accounting | intermediate |
| K-ADJ | 調整分錄 | Adjusting entries | 期末調整; year-end adjustments | accounting | intermediate |
| K-FS | 財務報表 | Financial statements | 資產負債表, 綜合損益表; balance sheet, income statement | accounting | intro |
| K-AIS | 會計資訊系統 | Accounting information systems | 交易循環, 內部控制; transaction cycle, internal control | accounting | intermediate |
| K-PYDATA | Python 資料處理 | Data processing with Python | pandas, 資料清理; data cleaning, DataFrame | data | intro |
| K-DESCSTAT | 敘述統計 | Descriptive statistics | 平均數, 標準差, 資料視覺化; standard deviation ("mean" alone is not an alias: it matched ordinary English) | data | intro |
| K-HIST | 直方圖 | Histogram | 次數分配, 次數分配表, 累積次數, 累積相對次數, 累積分布; frequency distribution, cumulative frequency | data | intro |

### Curated concept edges (`provenance: curated`)
- **Devices:**
  - K-BAND → K-FERMI → K-DOPING (prerequisite_of)
  - K-BAND → K-DOPING (prerequisite_of)
  - K-NTYPE, K-PTYPE part_of K-DOPING
  - K-DOPING → K-PN → K-MOSCAP (prerequisite_of)
  - K-FERMI → K-MOSCAP (prerequisite_of)
  - K-MOSCAP → K-VT and K-MOSCAP → K-MOSFET (prerequisite_of)
  - K-VT part_of K-MOSFET
  - K-VT → K-BODY and K-VT → K-SUBTH (prerequisite_of)
  - K-MOSFET → K-SMALLSIG and K-MOSFET → K-CMOSINV (prerequisite_of)
- **Process:**
  - K-CVD, K-PVD, K-ALD part_of K-TFDEP
  - K-VACUUM → K-PVD (prerequisite_of)
  - K-VACUUM related_to K-CVD
  - K-LITHO related_to K-ETCH
  - K-TFDEP related_to K-LITHO
- **Math and image:**
  - K-FOURIER → K-FREQFILT (prerequisite_of)
  - K-COLOR → K-HISTEQ (prerequisite_of, for color images)
  - K-HISTEQ related_to K-FREQFILT
  - K-HIST → K-HISTEQ (prerequisite_of; equalization maps grey levels through the cumulative relative frequency). *Added in the Phase 4 revision.*
  - K-HIST part_of K-DESCSTAT; K-HISTEQ part_of K-ENHANCE; K-FREQFILT part_of K-ENHANCE. *Added in the Phase 4 revision.*
- **Accounting and data:**
  - K-ACCEQ → K-DEBCRED → K-JOURNAL → K-ADJ → K-FS (prerequisite_of)
  - K-ACCRUAL → K-ADJ (prerequisite_of)
  - K-JOURNAL related_to K-AIS
  - K-DESCSTAT related_to K-PYDATA
- **Design:**
  - K-DT related_to K-UXHEUR

`relate.ts` proposes additional `ai_inferred` edges. They are shown dashed, with their score and the evidence passages. Do not hand-write AI scores.

### Course → concept coverage (`course_concepts.json`)
Prototype provenance is `curated`, with the UI note "Curated by the author from the course title; syllabus not checked".

| Course | Concepts |
| --- | --- |
| SEMI-DEVPHY | K-BAND, K-FERMI, K-DOPING, K-PN, K-MOSCAP, K-VT, K-MOSFET, K-BODY, K-SUBTH |
| EE-SEMIPHYS | K-BAND, K-FERMI, K-DOPING, K-NTYPE, K-PTYPE |
| EE-SSE | K-BAND, K-FERMI, K-DOPING, K-PN |
| EE-ELEC1 | K-PN, K-MOSFET |
| EE-ELEC2 | K-MOSFET, K-VT, K-BODY, K-SMALLSIG, K-CMOSINV |
| SEMI-ELEC | K-MOSFET, K-SMALLSIG |
| EE-ELAB | K-MOSFET, K-VT |
| SEMI-TFE | K-TFDEP, K-CVD, K-PVD, K-ALD, K-VACUUM |
| SEMI-VAC, SEMI-EQUIP | K-VACUUM (+ K-PVD for SEMI-VAC) |
| SEMI-PROC, EE-SEMIPROC | K-LITHO, K-ETCH, K-TFDEP (+ K-DOPING for SEMI-PROC) |
| SEMI-PKG | K-PACKAGE |
| SEMI-EMATH | K-FOURIER |
| AIM-ACC1 | K-ACCEQ, K-DEBCRED, K-JOURNAL |
| AIM-ACC2 | K-ACCRUAL, K-ADJ, K-FS |
| AIM-IACC1 | K-FS, K-ACCRUAL |
| AIM-AIS | K-AIS, K-JOURNAL |
| AIM-AIPY | K-PYDATA |
| AIM-STAT1 | K-DESCSTAT, K-HIST |
| MDC-COLOR | K-COLOR |
| MDC-DIP | K-ENHANCE, K-HISTEQ, K-FREQFILT, K-COLOR, K-HIST |
| AIID-GENAI | K-GENAI |
| AIID-UIUX | K-UXHEUR, K-DT |

## 6. Resource catalog

The table retains the original ID sequence. R05, R08 and R11 were never assembled. R35 and R38 are samples. Use the [33-item inventory](CONTENT_AUDIT.md#reading-the-inventory) for the published set.

**Column key:**
- **Prov.:**
  - SYN = synthetic_demo
  - ORI = original_demo (the author's own notes, written as a student would)
  - OPEN = open_licensed
  - SIM = simulated_integration
- **Access:**
  - pub = public
  - int = dyu_internal
  - crs = course_restricted
- **Size:** slides (s) or pages (p).

All author-owned items (SYN, ORI, SIM) are © the author. Licensing:
- SYN items use CC BY 4.0.
- Each ORI item uses the license its fictional contributor "chose", as shown in the table.
- ORI notes are shown with a fictional student author from an allow-list (e.g. 張同學（虛構）), as 「學生筆記：張同學（虛構）」. Their provenance badge still reads 作者原創 / Original demo (Phase 4).
- SIM items show the license and access a lecturer would set. This is part of the simulation and is explained on the About page.

| Id | Title | Type | Course · Sem | Lang | Size | Prov. | License | Access | Concepts | Must contain (for test queries) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R01 | 半導體元件物理｜MOS 電容與臨界電壓推導 | slides | SEMI-DEVPHY · 114-1 | zh | 14 s | SYN | CC BY 4.0 | pub | K-MOSCAP, K-VT, K-FERMI, K-BODY | Slides 8–10: full V_T derivation in LaTeX; slide 11: body effect formula; slide 7 band-diagram caption |
| R02 | 半導體元件物理｜能帶與費米能階 | slides | SEMI-DEVPHY · 113-1 | zh | 12 s | SYN | CC BY 4.0 | pub | K-BAND, K-FERMI | Intrinsic level, φ_F definition, band-diagram captions |
| R03 | 電子學(二)｜MOSFET 臨界電壓推導筆記 | note | EE-ELEC2 · 114-2 | zh | 4 p | ORI | CC BY-NC 4.0 | pub | K-MOSFET, K-VT, K-BODY | p. 3: step-by-step derivation "推導"; p. 4: body-effect example |
| R04 | Threshold Voltage Practice Set | exercises | EE-ELEC2 · 113-2 | en | 3 p | SYN | CC BY 4.0 | pub | K-VT, K-BODY | Numeric problems with V_SB, γ; worked solutions |
| R05 | Unused proposal · see §7 | — | — | — | — | — | — | — | — | Absent from the corpus |
| R06 | 半導體物理｜摻雜與載子濃度 | slides | EE-SEMIPHYS · 113-2 | zh | 10 s | SYN | CC BY 4.0 | pub | K-DOPING, K-NTYPE, K-PTYPE, K-FERMI | 施體/受體, n = N_D, np = n_i² |
| R07 | 固態電子學｜摻雜濃度與費米能階筆記 | note | EE-SSE · 114-1 | zh | 3 p | ORI | CC BY 4.0 | pub | K-DOPING, K-FERMI | E_F − E_i = kT ln(n/n_i) worked example |
| R08 | Unused proposal · see §7 | — | — | — | — | — | — | — | — | Absent from the corpus |
| R09 | 薄膜工程與實務｜PVD、CVD 與 ALD 比較 | slides | SEMI-TFE · 114-2 | zh | 12 s | SYN | CC BY 4.0 | pub | K-TFDEP, K-PVD, K-CVD, K-ALD, K-VACUUM | Comparison table; step coverage; 濺鍍 basics |
| R10 | 濺鍍製程參數筆記 | note | SEMI-TFE · 115-1 | zh | 3 p | ORI | CC BY-NC 4.0 | pub | K-PVD, K-VACUUM | Power, pressure, Ar flow, deposition rate |
| R11 | Unused proposal · see §7 | — | — | — | — | — | — | — | — | Absent from the corpus |
| R12 | 半導體設備真空系統實務｜實驗手冊：抽氣與漏氣檢測 | lab | SEMI-VAC · 114-1 | zh | 6 p | SYN | CC BY 4.0 | pub | K-VACUUM | Pump-down t = (V/S) ln(P₀/P); leak-rate test procedure; safety notes |
| R13 | 電子電路學實驗｜MOSFET 特性曲線量測 | lab | EE-ELAB · 114-1 | zh | 5 p | SYN | CC BY 4.0 | pub | K-MOSFET, K-VT | Extract V_T from √I_D–V_GS extrapolation |
| R14 | 電子學(一)｜第 9 週講義 | slides | EE-ELEC1 · 115-1 | zh | 10 s | SIM (TronClass) | All rights reserved (simulated lecturer) | crs (EE-ELEC1) | K-PN, K-MOSFET | Restricted test item: text visible only to persona P-WANG. `external_ai_ok: false` |
| R15 | 電子學(二)｜期中複習指引 | study_guide | EE-ELEC2 · 115-1 | zh | 4 p | SIM (lecturer-released) | DYU internal (simulated lecturer) | int | K-MOSFET, K-VT, K-SMALLSIG, K-CMOSINV | Topic checklist; no exam questions. `external_ai_ok: false` |
| R16 | Sedra & Smith, *Microelectronic Circuits* | textbook | — | en | record | bibliographic | LINK-ONLY | pub | K-MOSFET, K-SMALLSIG | Bibliographic record only, no library link |
| R17 | Neamen, *Semiconductor Physics and Devices* | textbook | — | en | record | bibliographic | LINK-ONLY | pub | K-BAND, K-DOPING, K-PN | Same |
| R18 | 工程數學｜傅立葉級數與傅立葉轉換 | slides | SEMI-EMATH · 114-1 | zh | 12 s | SYN | CC BY 4.0 | pub | K-FOURIER | Definitions, properties, LaTeX |
| R19 | 傅立葉轉換習題 | exercises | SEMI-EMATH · 113-1 | zh | 4 p | SYN | CC BY 4.0 | pub | K-FOURIER | 8 problems with answers |
| R20 | 半導體製程與量測技術｜微影與蝕刻 | slides | EE-SEMIPROC · 113-2 | zh | 12 s | SYN | CC BY 4.0 | pub | K-LITHO, K-ETCH, K-TFDEP | Photoresist, exposure, dry vs wet etch |
| R21 | 半導體術語中英對照表 Semiconductor Glossary | glossary | U-SEMI (program-wide) · 115-1 | mixed | 4 p | ORI | CC BY 4.0 | pub | K-BAND, K-DOPING, K-VT, K-TFDEP, K-PVD, K-CVD, K-LITHO, K-ETCH | 40 bilingual pairs. The search aliases are a separate curated dictionary. |
| R22 | MOSFET Threshold Voltage: One-Page Summary | note | SEMI-DEVPHY · 115-1 | en | 2 p | ORI | CC BY 4.0 | pub | K-VT, K-MOSCAP | The title says one page but the source has two. Author decision pending. |
| R23 | 初級會計(一)｜會計恆等式與借貸法則 | slides | AIM-ACC1 · 114-1 | zh | 12 s | SYN | CC BY 4.0 | pub | K-ACCEQ, K-DEBCRED, K-JOURNAL | Introductory; worked transactions |
| R24 | 分錄練習筆記 | note | AIM-ACC1 · 113-1 | zh | 4 p | ORI | CC BY 4.0 | pub | K-JOURNAL, K-DEBCRED | Contributor shown as "graduated 2025 (fictional)" |
| R25 | 初級會計(二)｜調整分錄練習 | exercises | AIM-ACC2 · 113-2 | zh | 5 p | SYN | CC BY 4.0 | pub | K-ADJ, K-ACCRUAL | 預付、應計、折舊 adjustments |
| R26 | Introduction to Financial Accounting: Study Guide | study_guide | AIM-ACC1 · 115-1 | en | 6 p | ORI | CC BY 4.0 | pub | K-ACCEQ, K-FS, K-ACCRUAL, K-ADJ | One page on adjusting entries (for Q08). Must also mention "materiality threshold" (distractor for Q01) |
| R27 | OpenStax *Principles of Accounting, Volume 1: Financial Accounting* | oer | external | en | record | OPEN | LINK-ONLY (book: CC BY-NC-SA 4.0) | pub | K-FS, K-ACCEQ | **Not ingested**; author-written description only |
| R28 | 會計資訊系統｜交易循環與內部控制 | slides | AIM-AIS · 114-2 | zh | 10 s | SYN | CC BY 4.0 | pub | K-AIS, K-JOURNAL | |
| R29 | 人工智慧與Python｜用 pandas 整理會計資料 | slides | AIM-AIPY · 115-1 | zh | 10 s | SYN | CC BY 4.0 | pub | K-PYDATA, K-AIS, K-DESCSTAT, K-HIST | Code snippets as text; groupby on journal data; slide 8: histogram of amounts |
| R30 | 色彩學｜色彩模型 RGB、CMYK 與 HSV | slides | MDC-COLOR · 114-2 | zh | 10 s | SYN | CC BY 4.0 | pub | K-COLOR | |
| R31 | 數位影像處理｜直方圖等化與頻域濾波筆記 | note | MDC-DIP · 115-1 | zh | 4 p | ORI | CC BY 4.0 | pub | K-HISTEQ, K-FREQFILT, K-FOURIER, K-HIST | s_k = (L−1) Σ p_r(r_j); p.4 「整張照片太暗、對比度低：先試直方圖等化。」 (demo excerpt) |
| R32 | 生成式AI原理與應用｜擴散模型與 Transformer 入門 | slides | AIID-GENAI · 115-1 | zh | 10 s | SYN | CC BY 4.0 | pub | K-GENAI | |
| R33 | Usability Heuristics Checklist for AI Interfaces | study_guide | AIID-UIUX · 115-1 | en | 3 p | ORI | CC BY 4.0 | pub | K-UXHEUR, K-DT | The author's own wording; no copied checklist text |
| R34 | 統計學(一)｜敘述統計與資料視覺化 | slides | AIM-STAT1 · 114-1 | zh | 10 s | SYN | CC BY 4.0 | pub | K-DESCSTAT, K-HIST | Slides 4–6: frequency table, histogram, cumulative relative frequency |
| R35 | MOSFET 次臨界導通與基體效應筆記 (second sample file) | note | EE-ELEC2 · 115-1 | zh | 3 p (PDF) | ORI | CC BY-NC 4.0 when submitted | **Not indexed** until approved | K-SUBTH, K-BODY, K-VT | Kept for regression Q22 (a math-heavy PDF); not used in the video |
| R36 | OpenStax *University Physics Volume 3*, §9.6 "Semiconductors and Doping" | oer | external | en | record | OPEN | LINK-ONLY (book: CC BY-NC-SA 4.0, checked 2026-12-12) | pub | K-DOPING | **Not ingested**; author-written description only |
| R37 | 數位影像處理｜影像增強：直方圖與直方圖等化 | slides | MDC-DIP · 114-2 | zh | 12 s + 1 figure | SYN | CC BY 4.0 | pub | K-ENHANCE, K-HIST, K-HISTEQ, K-COLOR | *Added in the Phase 4 revision (D-58).* Slide 8 figure: author-made synthetic night scene equalized with OpenCV (pixels 14–69 before, 0–255 after). Demo top result. |
| R38 | 用 Python 讓太暗的照片變清楚：直方圖等化實作筆記 (contribution sample) | note | AIM-AIPY · 115-1 | zh | 3 p (PDF) | ORI | Chosen in the demo (CC BY-NC 4.0) | **Not indexed** until approved | K-HISTEQ, K-HIST, K-PYDATA, K-COLOR | *Added in the Phase 4 revision.* Used live in S5 by P-CHEN; code checked by running it |

**Published and sample content**

- Of 33 entries, 31 are public. R14 is course-restricted and R15 is DYU-internal. The interface filters by the current persona. Both fictional texts remain in the same downloadable corpus.
- R16 and R17 are bibliographic. R27 and R36 are links. The index can match local descriptions and titles. No book text is stored.
- R35 and R38 are sample submissions. SUB-SEED-01 is the seeded review item. Precomputed vectors alone never publish a submission.

## 7. Open and external sources

| Source | Evidence | Handling |
| --- | --- | --- |
| Proposed MIT OCW R05 and Wikipedia R08 and R11 | Not assembled, D-75 | No excerpts, vectors or permission assumptions for these IDs. |
| OpenStax R27 and R36 | [Publisher catalogue checks](../LICENSES.md#3-records-that-point-to-outside-works-no-text-stored) support CC BY-NC-SA 4.0 for both books. | Link only, local description and attribution. Verify current publisher terms and the exact section before changing use. |
| Commercial textbooks R16 and R17 | Title-level checks only | No source text, verified edition, ISBN or library holding is asserted. |
| DYU listings | Chinese names and source context in §4 | No claim that a lecturer supplied or approved the demonstration text. |

## 8. Personas (`personas.json`; all fictional)

| Id | Display | Roles | Unit · year | Enrolled (for restricted test) | UI language | Used in |
| --- | --- | --- | --- | --- | --- | --- |
| P-GUEST | 訪客 Guest | guest | — | — | zh-TW | Access-scope demo (public only) |
| P-LIN | 林同學 (fictional) | student | U-SEMI · 3 | — | zh-TW | S6 (technical depth), Q19, Q22 |
| P-LINH | Linh (fictional) | student | U-SEMI · 2 | — | en | S2 (multilingual) |
| P-CHEN | 陳同學 (fictional) | student | U-AIM · 2 | — | zh-TW | **S1, S4, S5 (main story)**, S3 |
| P-WANG | 王同學 (fictional) | student | U-EE · 2 | EE-ELEC1 | zh-TW | Restricted-access check (Q19) |
| P-REV | 審核人員 Reviewer (fictional) | reviewer | Library (simulated) | — | zh-TW | S5 review |
| P-COORD | 課程規劃 Coordinator (fictional) | coordinator | University-wide, 教務處 (simulated) | — | zh-TW | Coverage view (cross-college table) |

**Demo reset** restores this state:
- One seeded submission, `SUB-SEED-01` (below). No other submissions.
- R35 and R38 not indexed.
- Three sample collections for P-CHEN:
  - 期末專題：照片前處理 (due 2027-01-11, with a checklist; holds R37 投影片 8, R31 第 4 頁, R30 投影片 6, R34 投影片 6).
  - 統計學(一) 複習 (R34 投影片 4 and 投影片 7).
  - 會計：調整分錄 (R25 第 1 頁, R26 第 5 頁, R24 第 3 頁).
- Search history empty.

**Seeded review item `SUB-SEED-01`** (added in Phase 4, D-49). It exists so the integrity flag is visible in the review queue:

| Field | Value |
| --- | --- |
| Title | 期中考古題整理 |
| Contributor | P-WANG, shown as 王同學（虛構） |
| Course · semester | EE-ELEC1 電子學(一) · 115-1 |
| Type, language, size | note, zh, 1 page (Markdown) |
| Content | Synthetic topic headings only (e.g. 「二極體偏壓、BJT 小訊號模型：期中考範圍整理」 and 「解答方向：先畫小訊號等效電路」). **No real exam questions or answers.** |
| License and access chosen | 校內分享 (DYU members only; `dyu_internal`) |
| Flags | `exam_keywords`: 期中考、解答 |
| Status | `pending_review`. Never approved in the demo script. If someone approves it live, it is harmless synthetic text. |

## 8a. Authored content status (Phase 4 revision, 11 Dec)

The text of the dataset now exists in `content/` of the Phase 4 pack:
- **resources:** 33 published files. Excluded proposals and the two contribution samples are outside this directory.
- **submissions:** R38, R35 and SUB-SEED-01.
- **atlas** JSON, **personas.json**, and the R37 figure.
- **samples:** R38.pdf, R35.pdf.

**Checkpoint E follow-up.** The [Engineering checklist](CONTENT_REVIEW_CHECKLIST.md) and [other subject reviews](CONTENT_AUDIT.md#management-and-design-and-arts-review) record preliminary findings. No human approvals or authoring-note changes. Course relationships are present in [course_relations.json](../content/atlas/course_relations.json). The current build reads licence fields from the individual sources.

## 9. Authoring guidelines for synthetic and original content

**Format:** Markdown files in `content/resources/` with the front-matter from DATA_SCHEMA.md.
- One `<!-- slide: n | title: … -->` or `<!-- page: n -->` marker per unit.
- LaTeX between `$…$`.
- Figures are described by captions in both languages.

**Original drafting targets for length** (actual examples can be shorter)
- Slides: 60–150 Chinese characters, or 40–110 English words, each.
- Note pages: 300–600 characters.
- Varied length keeps chunks realistic.

**Style:**
- Write as a Taiwanese university course would.
- Use Traditional Chinese with Taiwan terminology (e.g. 臨界電壓; mention the alternative 閾值電壓 once where natural).
- Give English terms in parentheses on first use.

**Mix:**
- Some slides are bullet-heavy.
- Notes are conversational, as students write.
- Exercises include answers.

**AI assistance:**
- Allowed, and disclosed in `authoring_note`.
- Never paste copyrighted textbooks, OpenStax text or real DYU materials into an AI tool as source.
- Every item awaits human technical verification. This is still pending.

**Reference formulas** (check each against an open reference such as MIT OCW before publishing):
- Threshold voltage (n-channel, uniformly doped p-substrate):
  $V_T = V_{FB} + 2\phi_F + \frac{\sqrt{2\varepsilon_s q N_A (2\phi_F)}}{C_{ox}}$, where $\phi_F = \frac{kT}{q}\ln\frac{N_A}{n_i}$ and $C_{ox} = \varepsilon_{ox}/t_{ox}$.
- Body effect: $V_T = V_{T0} + \gamma\left(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F}\right)$, $\gamma = \frac{\sqrt{2q\varepsilon_s N_A}}{C_{ox}}$.
- Subthreshold swing: $S = \frac{kT}{q}\ln 10\left(1 + \frac{C_d}{C_{ox}}\right)$ (≈ 60 mV/dec × the factor at 300 K).
- Carriers: $np = n_i^2$; for n-type with full ionization, $n \approx N_D$; $E_F - E_i = kT\ln(n/n_i)$.
- Pump-down time (constant pumping speed): $t = \frac{V}{S}\ln\frac{P_0}{P}$.
- Histogram equalization: $s_k = (L-1)\sum_{j=0}^{k} p_r(r_j)$.

**Never include:**
- Real lecturer or student names.
- Exam questions presented as real exams.
- Personal data.
- DYU logos on synthetic slides.
- Text copied from commercial textbooks.

## 10. Selected file sizes

These are uncompressed file sizes. They do not establish a submission archive size.

| File | Bytes |
| --- | --- |
| `public/data/corpus.json` | 75,957 |
| `public/data/atlas.json` | 44,183 |
| `public/data/vectors.bin` (227 × 384 × 4, Float32) | 348,672 |
| `content/samples/R35.pdf` | 180,761 |
| `content/samples/R38.pdf` | 277,642 |

## 11. Assembly and review status

- [x] Account for all 33 published resources and separate the three submission files.
- [x] Compare generated data with the saved data and reproduce the existing regression results.
- [ ] Record human decisions for the exact materials examined. Leave all other items pending.
- [ ] Verify unresolved textbook editions, use terms, historical offerings and laboratory assumptions with qualified sources.
- [ ] For approved indexed changes only, follow the [regression plan](IMPROVEMENT_ROADMAP.md#5-re-validation-required-after-any-search-change-p2-1-to-p2-5-p1-7-text-edits).
