# Engineering content review checklist

**12 December 2026 · 20 resources · 0 human approvals recorded**

Use the links below to open the exact Markdown files. The numbers refer to the viewer’s slide or page markers. Sixteen items have Engineering course IDs, R21 belongs to the semiconductor programme, and R16, R17 and R36 are independent records grouped by topic. No course assignment is implied for those records.

Start with **R04** for the strict inequality, **R10, R12 and R13** for laboratory review, then **R09, R19 and R20** for statements that need conditions. None of the lab material authorizes equipment use. Refer equipment limits and procedures to the responsible instructor.

## How to record a decision

Each entry has a **Preliminary AI-assisted review**. Its human status starts at **Awaiting human verification**. A checked box records a step you performed. It never grants approval automatically.

| Status | When to use it |
| --- | --- |
| Not reviewed | A new item or a changed passage has not yet been examined. |
| Preliminary AI-assisted review | The initial source, arithmetic or consistency check is recorded. |
| Awaiting human verification | The author still needs to examine the material and decide. |
| Requires correction | A human reviewer has requested a specific change. Record the passage, proposed wording and evidence. |
| Human verified | Only the author may record this after personal review of the exact revision and resolution of open issues. |

Record the decision, revision and date in a working copy. Leave uncertain items open and identify the specialist or document needed. Check permissions separately. Do not edit indexed text until the author approves the change. See the [full inventory and issue log](CONTENT_AUDIT.md) for the remaining subjects, software findings and metadata.

The flags apply to particular findings. **A** means a specific check passed, **B** marks a possible inconsistency, **C** needs an external check, **D** needs a subject reviewer and **E** raises a rights or permission question. A single entry can carry several flags.

## Quick access

- **Device physics and circuits** · [R01](#r01) · [R02](#r02) · [R03](#r03) · [R04](#r04) · [R06](#r06) · [R07](#r07) · [R14](#r14) · [R15](#r15) · [R22](#r22)
- **Processes and laboratory work** · [R09](#r09) · [R10](#r10) · [R12](#r12) · [R13](#r13) · [R20](#r20)
- **Mathematics and terminology** · [R18](#r18) · [R19](#r19) · [R21](#r21)
- **External records** · [R16](#r16) · [R17](#r17) · [R36](#r36)

## R01

**[半導體元件物理｜MOS 電容與臨界電壓推導](../content/resources/R01.md)**<br>
Semiconductor Device Physics | MOS capacitor and threshold voltage derivation

**Course** · 半導體元件物理 (`SEMI-DEVPHY`) · 半導體學士學位學程<br>
**Subject** · MOS electrostatics · 14 slides · A B D

**Preliminary check** — Slide 10 is consistent within rounding. With 300 K, εSi = 11.7ε₀, εox = 3.9ε₀ and ε₀ = 8.8542 × 10⁻¹⁴ F/cm, the calculation gives φF = 0.416685 V, Cox = 3.4531 × 10⁻⁷ F/cm², the depletion term 0.48166 V and VT = 0.36503 V.

**Review point** — Slide 7 calls its figure “MOS 結構在強反轉時的能帶圖”. The figure has a searchable caption but no attached drawing. Either describe the bends in words and label it as a description or supply a licensed drawing with labeled axes. Distinguish voltage ψs from the electron energy shift −qψs.

**References** · [Hu §5.4][hu5], [§6.4][hu6]

- [ ] Re-derive slides 8–11 for p-type silicon and zero source–body bias first. Check per-area units, charge sign, ψs = 2φF, body effect and high vs low frequency C–V.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R02

**[半導體元件物理｜能帶與費米能階](../content/resources/R02.md)**<br>
Semiconductor Device Physics | Energy bands and the Fermi level

**Course** · 半導體元件物理 (`SEMI-DEVPHY`) · 半導體學士學位學程<br>
**Subject** · Band structure and occupancy · 12 slides · A B D

**Preliminary check** — Slide 6 gives f(EF) = 1/2 at finite temperature. The approximate room-temperature silicon gap on slide 3 is reasonable.

**Review point** — Slide 2 says “被電子填滿的最高能帶是價帶，其上的空能帶是導帶”. Limit that picture to an ideal undoped semiconductor at 0 K. The later warm, doped and metallic cases need different occupations. Slide 9’s “本質、n 型與 p 型半導體的能帶圖” is a caption without an attached plot.

**References** · [Hu ch. 1][hu1], [MIT 6.012, lectures 1–4][devices]

- [ ] Check intrinsic versus doped EF, the flat equilibrium Fermi level, temperature dependence and how position and energy appear on a band diagram.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R03

**[電子學(二)｜MOSFET 臨界電壓推導筆記](../content/resources/R03.md)**<br>
Electronics II | Notes on deriving the MOSFET threshold voltage

**Course** · 電子學(二) (`EE-ELEC2`) · 電機工程學系<br>
**Subject** · Bias regions and threshold derivation · 4 pages · A B D

**Preliminary check** — The body-effect substitution on page 4 gives 0.68687 V, consistent with 0.69 V.

**Review point** — Page 1 says `飽和區：$V_{DS} \ge V_{GS} - V_T$`. Below threshold this inequality alone can also hold. State the on-state condition VGS > VT for the elementary long-channel nMOS model. Page 2 says “老師說考試不會考完整推導”. Replace this fictional exam prediction with a study objective so no reader relies on it.

**References** · [Hu §6.4][hu6], [Hu §5.4][hu5]

- [ ] Check page 3 against R01 slide 9 and verify the polarity of VSB. Check which voltages are measured from the source.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R04

**[臨界電壓練習題](../content/resources/R04.md)**<br>
Threshold Voltage Practice Set

**Course** · 電子學(二) (`EE-ELEC2`) · 電機工程學系<br>
**Subject** · Threshold practice and strict limits · 3 pages · A B D

**Preliminary check** — Page 1 gives 0.98945 V. On page 2, doubling oxide thickness doubles the depletion term at fixed depletion charge. The stated 300 K Fermi potential agrees with R01.

**Review point** — Page 3 asks for “below 0.7 V” but prints a non-strict bound for the “largest allowed” γ in the answer. For the stated requirement use γ < 0.25 / (√1.8 − √0.8) = 0.55901699… V¹ᐟ². There is no attained largest value. At 0.56 the predicted VT is 0.70044 V. Ask for the admissible range, or change the specification to *at most* and retain the exact inclusive bound.

**References** · [Hu §6.4][hu6] and the inequality below

- [ ] Solve problems 1–5 independently. Check the units of γ, the sign of the square-root difference and whether equality meets the specification.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R06

**[半導體物理｜摻雜與載子濃度](../content/resources/R06.md)**<br>
Semiconductor Physics | Doping and carrier concentration

**Course** · 半導體物理 (`EE-SEMIPHYS`) · 電機工程學系<br>
**Subject** · Carrier concentrations and compensation · 10 slides · A B C D

**Preliminary check** — Slide 6 gives p = (10¹⁰)² / 10¹⁶ = 10⁴ cm⁻³ under its approximation. The older plan includes the course name.

**Review point** — Slide 8 says “$N_D > N_A$ 時 $n \approx N_D - N_A$”. The sign sets the majority type, but the approximation needs ND − NA much larger than ni. Near compensation solve n = (Δ + √(Δ² + 4ni²))/2 for Δ = ND − NA under the same assumptions. Confirm the historical course attribution before calling it current.

**References** · [Hu ch. 1][hu1], [older EE plan][old]

- [ ] Check thermal equilibrium, complete ionization and the nondegenerate approximation. Compare slide 8 against charge neutrality and np = ni² as donors approach acceptors.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R07

**[固態電子學｜摻雜濃度與費米能階筆記](../content/resources/R07.md)**<br>
Solid-State Electronics | Notes on doping concentration and the Fermi level

**Course** · 固態電子學 (`EE-SSE`) · 電機工程學系<br>
**Subject** · Fermi energy and temperature · 3 pages · A C D

**Preliminary check** — Page 2 gives 0.0259 ln(10⁶) = 0.35782 eV, consistent with 0.36 eV. The older plan lists 固態電子學.

**Review point** — No arithmetic correction identified. Ask the course owner whether page 1 is intended for nondegenerate equilibrium only. The current Electrical Engineering listing did not establish a present offering.

**References** · [Hu ch. 1][hu1], [older EE plan][old]

- [ ] Check both signs on page 1, the use of natural logs, consistent energy units, compensation and the range where Boltzmann statistics apply.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R09

**[薄膜工程與實務｜PVD、CVD 與 ALD 比較](../content/resources/R09.md)**<br>
Thin Film Engineering and Practice | Comparing PVD, CVD and ALD

**Course** · 薄膜工程與實務 (`SEMI-TFE`) · 半導體學士學位學程<br>
**Subject** · Deposition mechanisms and process limits · 12 slides · A B D

**Preliminary check** — Slides 4–7 distinguish physical transport from reaction at a surface. [Hybrid Q25](../eval/results-browser-hybrid.md) lands on slide 1, an overview. [Keyword Q25](../eval/results-final.md) lands on slide 9, about step coverage. Slide 4 contains the actual comparison.

**Review point** — Slide 8 says “一個循環只長約一層原子”. Growth can be submonolayer and depends on chemistry. Describe alternating self-limiting reactions and measured growth per cycle. Slide 11 says “三種方法都需要穩定的真空系統”. MIT’s atmospheric-pressure CVD example is a counterexample. Specify the low-pressure variants in this example.

**References** · [MIT CVD][cvd], [Beneq][ald], [Puurunen, abstract][gpc], [Hu §3.7][hu3]

- [ ] Check gas exposure, surface saturation, conformality, temperature and rate trade-offs. Distinguish typical trends from guarantees.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R10

**[濺鍍製程參數筆記](../content/resources/R10.md)**<br>
Notes on sputtering process parameters

**Course** · 薄膜工程與實務 (`SEMI-TFE`) · 半導體學士學位學程<br>
**Subject** · Sputtering and film measurements · 3 pages · A B C D

**Preliminary check** — Page 2 distinguishes thickness from sheet resistance and identifies profilometry and a four-point probe. It contains no measurement data to validate.

**Review point** — Page 1 states “功率提高，沉積速率上升”. Qualify this as a possible trend with other settings fixed over a stable range. Page 3’s “再看電源” is vague. Direct students to trained staff and the approved lab procedure for faults.

**References** · [Hu §3.7][hu3], local tool manual needed

- [ ] Check power, pressure, flow, target material, temperature, recording units and repeatability. Have a lab instructor check the troubleshooting list against the specific tool.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R12

**[半導體設備真空系統實務｜實驗手冊：抽氣與漏氣檢測](../content/resources/R12.md)**<br>
Semiconductor Equipment Vacuum Systems Practice | Lab manual: pump-down and leak detection

**Course** · 半導體設備真空系統實務 (`SEMI-VAC`) · 半導體學士學位學程<br>
**Subject** · Vacuum measurements and lab safety · 6 pages · A B C D

**Preliminary check** — The time equation on page 3 has units of time for constant effective speed and negligible gas load. The product of volume and pressure rise per time has units of throughput.

**Review point** — Page 4 calls “$Q = V \frac{\Delta P}{\Delta t}$” the leak rate. It measures total gas load under the isolation assumptions. Account for gas release from surfaces and other sources before attributing it to leakage. Page 2’s “規定的前級壓力” needs the actual instrument manual, with no generic operating limit inferred here.

**References** · [Leybold pressure-rise test][rise], model-specific operating procedure needed

- [ ] Distinguish inlet and backing pressures. Verify the pump model, gauges, interlocks, local safety rules and authorized procedures for pages 2 and 5 with the lab supervisor. Do not use these notes alone to operate equipment.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R13

**[電子電路學實驗｜MOSFET 特性曲線量測](../content/resources/R13.md)**<br>
Electronic Circuits Laboratory | Measuring MOSFET characteristic curves

**Course** · 電子電路學實驗 (`EE-ELAB`) · 電機工程學系<br>
**Subject** · MOSFET transfer curves · 5 pages · A B C D

**Preliminary check** — Under a long-channel square-law approximation the positive straight segment in √ID versus VGS extrapolates to VT. This supports the method on page 4.

**Review point** — Page 3 says “固定 $V_{DS} = 5$ V”. Without a part number and circuit limits this cannot be validated as a safe setting. Make the procedure conditional on approved equipment limits. Page 4 says “截距就是臨界電壓”. Call it a model-dependent x-intercept estimate and distinguish the manufacturer’s constant-current definition.

**References** · [Hu ch. 6][hu6], device data sheet and board manual needed

- [ ] Check which points are in saturation, source reference, body connection, temperature, current limit, voltage ratings and the specified threshold test condition. Ask the laboratory supervisor to authorize any procedure.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R14

**[電子學(一)｜第 9 週講義](../content/resources/R14.md)**<br>
Electronics I | Week 9 handout

**Course** · 電子學(一) (`EE-ELEC1`) · 電機工程學系<br>
**Subject** · Diodes, bias and the saturation model · 10 slides · A B C D E

**Preliminary check** — The slide 7 current law has units of amperes for mobility in cm²/(V·s) and oxide capacitance per cm². This is a course-restricted simulation.

**Review point** — Slide 2 says “逆向偏壓時只有很小的飽和電流”. Limit this approximation to reverse bias below breakdown. On slide 7 specify a long-channel nMOS in strong inversion and saturation with negligible channel-length modulation. Slide 9 asks “計算給定偏壓下的汲極電流” without numbers. Supply a separate instructor-approved example or label it a discussion prompt. No real sharing grant is established.

**References** · [MIT 6.012 lecture notes][mit], [Hu ch. 6][hu6]

- [ ] Check the slide 3 constant-drop approximation, rectifier ripple, the four device terminals and the assumptions of the square law. Check whether slide 9 contains enough givens to find an operating point.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R15

**[電子學(二)｜期中複習指引](../content/resources/R15.md)**<br>
Electronics II | Midterm review guide

**Course** · 電子學(二) (`EE-ELEC2`) · 電機工程學系<br>
**Subject** · Small-signal models and CMOS inverter review · 4 pages · A C D E

**Preliminary check** — Page 3 says “這份指引只列出主題，不包含考試題目。” All four pages are topic lists or self-checks. The DYU-internal access setting is simulated.

**Review point** — No numerical error identified. Check the scope with an instructor before treating “必會的觀念” as actual exam guidance. Keep the fictional scope explicit. A real handout would need permission.

**References** · [MIT 6.012 lecture notes][mit], [Hu ch. 6][hu6]

- [ ] Sketch the small-signal equivalent circuit and the inverter transfer curve for page 4. Check gm, ro, gain, noise margins and the sign of the body effect. There is no worked calculation to audit.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R16

**[Sedra & Smith《Microelectronic Circuits》](../content/resources/R16.md)**<br>
Sedra & Smith, Microelectronic Circuits

**Course** · No assigned course or department · external record grouped by topic<br>
**Subject** · Circuit textbook catalogue entry · metadata only · A C D E

**Preliminary check** — The record contains the title and an author-written description, with zero pages. The Oxford listing corroborates the title. No licensed book text or circuit diagram is available for review here.

**Review point** — “Sedra & Smith, Microelectronic Circuits” is an abbreviated reference. Oxford also lists Carusone and Gaudet for the eighth edition. Do not infer an edition from this record. Confirm it before expanding the byline or adding a publisher link. Retain metadata-only access.

**References** · [Oxford Learning Link, 8th edition][r16b]

- [ ] Match the intended edition and ISBN against the actual title page. Check the named authors and whether the stated MOSFET, BJT and small-signal topics appear in its contents.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R17

**[Neamen《Semiconductor Physics and Devices》](../content/resources/R17.md)**<br>
Neamen, Semiconductor Physics and Devices: Basic Principles

**Course** · No assigned course or department · external record grouped by topic<br>
**Subject** · Semiconductor physics textbook catalogue entry · metadata only · A C D E

**Preliminary check** — The publisher lists Donald Neamen and the textbook on semiconductor physics and devices. The resource holds no book pages.

**Review point** — No clear title error identified. A publisher listing cannot establish the particular edition used by a course. Keep the generic citation until the edition, topic coverage and any authorized destination are confirmed.

**References** · [McGraw Hill, Neamen][r17]

- [ ] Check “Neamen, Semiconductor Physics and Devices: Basic Principles” against the intended edition, ISBN and contents for bands, carrier statistics and pn junctions. No equations or figures from the book are present.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R18

**[工程數學｜傅立葉級數與傅立葉轉換](../content/resources/R18.md)**<br>
Engineering Mathematics | Fourier series and the Fourier transform

**Course** · 工程數學 (`SEMI-EMATH`) · 半導體學士學位學程<br>
**Subject** · Fourier conventions and harmonic content · 12 slides · A B D

**Preliminary check** — Slides 2–3 use the mean for the constant term. For nonzero harmonics the factor 1/π is consistent with a 2π period. Slide 7 uses angular frequency and a negative forward exponent.

**Review point** — Slide 5 says “方波只含奇次諧波”. State the symmetric, zero-mean, half-period antisymmetric case used in R19. An offset adds DC and an unequal duty cycle can add even harmonics. The Gibbs overshoot is about 9% of the jump height.

**References** · [MIT 6.003 lecture 15][feriespdf], [lecture 16][ftranspdf], [course notes][fourier]

- [ ] Integrate a constant and one sinusoid. Specify n ≥ 1 in the sine and cosine coefficient formulas. Check the inverse factor 1/(2π), convolution convention and how the DFT relates to the FFT.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R19

**[傅立葉轉換習題](../content/resources/R19.md)**<br>
Fourier transform exercises

**Course** · 工程數學 (`SEMI-EMATH`) · 半導體學士學位學程<br>
**Subject** · Transform pairs, convolution and filtering · 4 pages · A B D

**Preliminary check** — Page 1 gives the odd sine series for ±1. Integrating a unit pulse from −a to a gives 2 sin(aω)/ω on page 2, with limit 2a at zero. The time-shift phase agrees with R18.

**Review point** — Page 3 says “兩個矩形脈波的卷積是三角形脈波”. Require equal widths. Unequal widths generally give a trapezoid. For two copies of the page 2 pulse the transform is [2 sin(aω)/ω]². Page 4’s “50 Hz 附近” should include the conjugate region at −50 Hz in a two-sided spectrum of a real signal.

**References** · [MIT 6.003 lectures][fourier], [transform conventions][ftranspdf]

- [ ] Work all eight exercises. Sketch the overlap length of equal and unequal pulses. Check the height, support, sinc normalization and paired frequency bins in a real signal.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R20

**[半導體製程與量測技術｜微影與蝕刻](../content/resources/R20.md)**<br>
Semiconductor Process and Measurement Technology | Lithography and etching

**Course** · 半導體製程與量測技術 (`EE-SEMIPROC`) · 電機工程學系<br>
**Subject** · Pattern transfer and directional etching · 12 slides · A B D

**Preliminary check** — Slide 4 matches the dependence of minimum feature size on k₁λ/NA at fixed process factor k₁. Slide 8 defines a ratio of etch rates.

**Review point** — Slide 6 says “但屬於等向性蝕刻” about wet etching. Crystal-dependent wet etches are counterexamples. Slide 12 says “乾蝕刻得到垂直側壁”. Some dry processes are isotropic. Give one named material and process for each profile, with conditions.

**References** · [ASML Rayleigh criterion][safety], [MIT etching notes][wetreadpdf], [Hu ch. 3][hu3]

- [ ] Check resist tone, exposure, overlay, selectivity, endpoint detection and cross-sections for undercut versus vertical sidewalls. Verify the conditions for a directional plasma process.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R21

**[半導體術語中英對照表 Semiconductor Glossary](../content/resources/R21.md)**<br>
Semiconductor Glossary (Chinese–English)

**Course** · 半導體學士學位學程 (`U-SEMI`) · programme-wide, no single course<br>
**Subject** · Bilingual semiconductor vocabulary · 4 pages · A D

**Preliminary check** — Four pages contain ten Chinese–English pairs each. PVD appears on page 2 and CVD on page 3. Both expansions agree with R09.

**Review point** — Page 4 uses “非等向性 | anisotropic”. The English word is adjectival. Decide whether the intended entry is the property (anisotropy) or a modifier such as anisotropic etching. The glossary alone does not guarantee retrieval for every translation.

**References** · [Hu ch. 1][hu1], [ch. 3][hu3], [ch. 5][hu5], [ch. 6][hu6]

- [ ] Check all 40 pairs against normal usage in Taiwan, especially depletion region, body effect, step coverage, outgassing and selectivity. Compare the vocabulary with the separate curated search aliases. There are no worked equations or figures.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R22

**[MOSFET 臨界電壓一頁摘要](../content/resources/R22.md)**<br>
MOSFET Threshold Voltage: One-Page Summary

**Course** · 半導體元件物理 (`SEMI-DEVPHY`) · 半導體學士學位學程<br>
**Subject** · Threshold summary and consistency with R01 · 2 pages · A B D

**Preliminary check** — The page 2 depletion term and the added bias term agree with R01 and R03 when φF denotes a positive magnitude and Cox is per unit area.

**Review point** — The title promises “One-Page Summary” and “一頁摘要”, but the viewer contains two numbered pages. Drop the page count in both titles if approved. Qualify “Higher substrate doping raises V_T.” with the p-type body and fixed device assumptions.

**References** · [Hu §5.4][hu5], [body effect §6.4][hu6]

- [ ] Check the zero-bias reference, the square-root difference at VSB = 0 and which parameters remain fixed when doping changes. Compare page 1 with R01 slide 10.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

## R36

**[OpenStax《University Physics Volume 3》§9.6 Semiconductors and Doping](../content/resources/R36.md)**<br>
OpenStax, University Physics Volume 3, section 9.6 Semiconductors and Doping

**Course** · No assigned course or department · external record grouped by topic<br>
**Subject** · Doping reference and publisher terms · link only · A C D E

**Preliminary check** — The OpenStax catalogue identifies University Physics Volume 3 and CC BY-NC-SA 4.0. Only a local description and link are present. Both ingestion and external AI flags are false.

**Review point** — “section 9.6 Semiconductors and Doping” needs a direct section check. The catalogue confirms the book-level licence only. The publisher-specific restriction in the record note remains unverified here. Keep the project’s link-only treatment and obtain the current terms before any change in use.

**References** · [OpenStax catalogue data][osbook2], [book page][os36], [section link to check][section36], [Hu ch. 1][hu1]

- [ ] Follow the exact section link in an ordinary browser. Check the section number, title, doping coverage, attribution, edition and current use terms. There is no external derivation or illustration in this record to review.
- [ ] Compare the flagged wording with the source. Record any change, evidence or referral below.

**Human status** · Awaiting human verification<br>
**Correction notes** · __________________________________________<br>
**Decision, revision and date** · __________________________________

[ald]: https://beneq.com/atomic-layer-deposition/
[cvd]: https://ocw.mit.edu/courses/6-152j-micro-nano-processing-technology-fall-2005/cvd.pdf
[devices]: https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/
[feriespdf]: https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/72c3d01402fa6b7c109b7b88d399115e_MIT6_003F11_lec15.pdf
[fourier]: https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/pages/lecture-notes/
[ftranspdf]: https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/d74bab2dfa6e465d61fed45763d50528_MIT6_003F11_lec16.pdf
[gpc]: https://api.crossref.org/works/10.1063/1.1940727
[hu1]: https://www.chu.berkeley.edu/wp-content/uploads/2020/01/Chenming-Hu_ch1-3.pdf
[hu3]: https://www.chu.berkeley.edu/wp-content/uploads/2020/01/Chenming-Hu_ch3.pdf
[hu5]: https://www.chu.berkeley.edu/wp-content/uploads/2020/01/Chenming-Hu_ch5-1.pdf
[hu6]: https://www.chu.berkeley.edu/wp-content/uploads/2020/01/Chenming-Hu_ch6-1.pdf
[mit]: https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/
[old]: https://ee.dyu.edu.tw/provision-slick/files/ee202001203342-pdf.pdf
[os36]: https://openstax.org/details/books/university-physics-volume-3
[osbook2]: https://openstax.org/apps/cms/api/v2/pages/95/
[r16b]: https://learninglink.oup.com/access/sedra8e
[r17]: https://www.mheducation.com/highered/product/semiconductor-physics-and-devices-neamen.html
[rise]: https://www.leybold.com/en/knowledge/vacuum-fundamentals/leak-detection/pressure-rise-and-drop-tests
[safety]: https://www.asml.com/en/technology/lithography-principles/rayleigh-criterion
[section36]: https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping
[wetreadpdf]: https://ocw.mit.edu/courses/6-152j-micro-nano-processing-technology-fall-2005/lecture16.pdf
