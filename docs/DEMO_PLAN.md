# Competition Demo Plan

**Checkpoint D · 12 December 2026** · [Presentation and rehearsal guide](#4-competition-presentation) · [Presentation QA](PRESENTATION_QA.md)

Video production remains deferred under D-74. Sections 2 and 5 retain the script, subtitles and specifications for that stage. The presentation is delivered separately.

**Confirmed:**
- English narration with burned-in Traditional Chinese subtitles (D-52).
- No LLM in the build or the video (D-55).
- Problem description option C (D-53).
- Recording at a 1280 × 720 viewport, 100% zoom (D-50).

---

## 1. Which scenarios, and why

**Structure (D-68):** one deep dive plus three short demonstrations from other disciplines, under the core message **"One University. Every Discipline. One Search."** The selection and its test results are in DEMO_STRATEGY.md §9.

| Scenario | In the video? | Why |
| --- | --- | --- |
| A. Deep dive: 陳同學, 「照片太暗…」 (S1 with the Atlas, S4) | **Yes, 45 s** | The student finds a design lecture and follows a related concept to Engineering. Slide 8 of the lecture shows the image comparison. |
| 1. Business: 「公司付了這個月的水電費，帳要怎麼記？」 | **Yes, 12 s** | Everyday words, no accounting terms; a student's worked example comes first (hybrid mode). Fallback without the model: 「怎麼找出帳上金額異常的交易？」 |
| 2. Engineering: Linh, "What is the difference between PVD and CVD?" (S2) | **Yes, 14 s** | English question, Chinese course slides |
| 3. Design: signed-out visitor, 「AI 介面的易用性要注意什麼？」 | **Yes, 12 s** | Chinese question, English checklist; public material without signing in |
| S5 Contribution → review → searchable | **Yes, 30 s** | Students choose a license and a reviewer checks the submission |
| Curriculum coverage (coordinator) | **12 s** | Ties the product to Smart Campus Administration |
| Reserve: 「薪水的平均數比中位數高很多，代表什麼？」 | Live demo only | Best question for a judge to type; in the video it would repeat the deep dive |
| S3 Previous-semester discovery | No | Shown implicitly by semester labels (114-2 slides, 115-1 note) |

---

## 2. Video script (≈ 2:30)

**Setup before recording:**
- Run the demo reset.
- Turn on semantic search once (「啟用語意搜尋？」 → 下載並啟用, or Settings; D-71), then pre-warm it: run one search and wait for 混合檢索. The model stays cached in that browser; the demo reset keeps it.
- Browser viewport exactly **1280 × 720 at 100% zoom** (D-50). This is the layout the design was drawn for; browser zoom would switch to the narrower tablet layout. For sharper text, record on a display with 150–200% OS scaling and let the recorder downscale, then use zoom-ins in the editor.
- Notifications off; bookmarks bar hidden.
- Use the hosted build or `npm run preview`.
- **Record in hybrid mode:** wait until the mode chip shows 混合檢索. The browser results below follow `eval/results-browser-hybrid.md` (DEMO_STRATEGY.md §7.4, §9.7).
- **Check before recording.** Run Q24, Q25, E-ACC1 and E-UX3 and compare the top results with `eval/results-browser-hybrid.md`. If the model is not ready, record the fallback business question 「怎麼找出帳上金額異常的交易？」 instead of E-ACC1. Approve R38 only before the re-run at 1:48. In the build, R38 is the note the contribution scene creates from the sample PDF (「使用範例檔案」); it gets its own id, and after approval it is first for the main query in hybrid mode (DEMO_STRATEGY.md §7.7).
  - The narration names the kinds of material (slides, a student note, colour-theory slides), not ranks.
  - If hybrid ranking changes them, adjust the line before recording.

Narration is English. Subtitles are Traditional Chinese translations of the narration, burned into the video (§5). A " / " in the subtitle column marks a new subtitle cue.

| Time | Screen and action | Narration (English) | Subtitles (zh-TW) |
| --- | --- | --- | --- |
| 0:00–0:10 | Title card and Home, including the coverage line | The goal is one search across DYU. Today, the demo covers nineteen courses in three colleges. | 目標是跨校內各學院搜尋。 / 目前示範涵蓋三個學院、十九門課。 |
| 0:10–0:20 | Persona 陳同學 (會計與資訊管理學系). Type 「照片太暗、對比度很低，怎麼讓細節變清楚？」. The understanding chip shows 影像增強. | Chen studies accounting. Her Python project has photos that are too dark, so she describes the problem in her own words. | 陳同學讀會計與資訊管理。 / 專題照片太暗，／她用自己的話描述問題。 |
| 0:20–0:33 | Show R37 slide 2, R31 page 4 and R30 slide 6. Point to 「整張照片太暗、對比度低：先試直方圖等化。」 in the second excerpt. | A note from Design and Arts names a technique called histogram equalization. Chen can check the exact wording on page four. | 設計暨藝術學院的筆記提到直方圖等化。 / 陳同學可到第四頁核對原文。 |
| 0:33–0:42 | Open R37 at slide 2. Select slide 8 in the rail. | The lecture opens at the matching slide. On slide eight, Chen can compare the same image before and after equalization. | 先開啟符合的投影片。 / 第八張可比較等化前後的影像。 |
| 0:42–0:55 | Open 直方圖等化 in the Atlas. Show the histogram link and the separate filtering branch. | Histograms come from Statistics. A related topic, frequency filtering, leads to Fourier analysis in Engineering. I selected the links in this map. | 直方圖連到統計學。 / 相關的頻域濾波連到工程數學的傅立葉分析。 / 圖中的關聯由作者整理。 |
| 0:55–1:07 | Still 陳同學. Type 「公司付了這個月的水電費，帳要怎麼記？」. Result 1: 分錄練習筆記 第 2 頁 (a student's note), showing 「支付本月水電費 3,500 元：借 水電費 3,500；貸 現金 3,500。」; then 初級會計(二) and 初級會計(一). Zoom on result 1 and its meaning meter. | For her accounting class, she asks how to record this month's electricity bill, with no accounting terms. A senior student's note with the exact example comes first. | 會計課上，她問水電費帳要怎麼記，／沒用任何會計術語。 / 學長姐筆記裡的例題排在第一。 |
| 1:07–1:21 | Switch persona to Linh: the interface switches to English. Type `What is the difference between PVD and CVD?`. Results: 薄膜工程與實務 slides (投影片 1), the bilingual glossary, a Chinese student note; Chinese excerpts with an English key-terms table. | Linh, an international engineering student, asks in English. Her slides are in Chinese, so Navigator matches across languages and quotes them, with key terms in English. | 工程學程的國際生 Linh，／用英文提問。 / 教材是中文的：系統跨語言比對，／引用原文並附英文術語。 |
| 1:21–1:33 | Switch to 訪客 (not signed in). Type 「AI 介面的易用性要注意什麼？」. Result 1: the English AI-interface checklist from AI 創新設計 (original), labelled "Matched across languages". | A visitor who is not signed in asks a design question in Chinese, and finds an English checklist from the AI design program. | 未登入的訪客，／用中文問設計問題。 / 找到 AI 創新設計學程的／英文檢查清單。 |
| 1:33–1:48 | Return to 陳同學 and use the R38 sample in 分享筆記. Check the proposed tags and course. Choose CC BY-NC 4.0, confirm the three statements and submit. | The glossary and the model suggest topics. A rule suggests the course. Chen confirms the details and chooses her own license. | 詞彙表和模型建議主題，課程依規則推薦。 / 陳同學確認資料並自行選擇授權。 |
| 1:48–2:03 | Switch to Reviewer: the queue holds her note and a flagged item → checklist → 核准並加入索引. Re-run her first question: her note now appears first. | A reviewer checks rights and academic integrity, then approves. The next student with the same question finds her note. | 審核人員檢查授權與學術誠信後核准。 / 下一位同學問同樣問題，／就會找到她的筆記。 |
| 2:03–2:15 | Switch to the coordinator and open 課程覆蓋. | The coordinator can see where the collection has gaps. An empty cell tells us about the available materials. It says nothing about teaching quality. | 課程規劃人員可檢視教材缺口。 / 空格只反映可見教材的分布，無法判斷教學品質。 |
| 2:15–2:25 | About page (real versus simulated) | Search and indexing are real. Sign-in and LMS connections are simulated, and every demo material is labeled. | 檢索與索引是真實運作。 / 登入與教學平台串接為模擬，／示範教材皆有標示。 |
| 2:25–2:32 | Closing card | One university. Every discipline. One search. | 一所大學、每個領域、一個搜尋。 |

**Closing card:**
- 「一所大學、每個領域、一個搜尋」 / "One University. Every Discipline. One Search."
- 大葉知識導航 DYU Knowledge Navigator, with the demo URL.
- 「學生競賽原型，非大葉大學官方服務」 / "Student prototype, not an official DYU service".

**Editing notes:**
- Speed up the typing and upload segments (1.5–2×).
- Use zoom-ins on:
  - the excerpt that names 直方圖等化;
  - result 1 of each supporting search (the persona chip stays visible);
  - the slide 8 figure;
  - the college labels in the Concept Atlas;
  - the licence step.
- Keep subtitle cues on screen for at least 1.2 s.

**Optional LLM mode:** not used (D-55). The video must not show or mention generated explanations.

---

## 3. Live demo variant (if judges ask)

- Use the walkthrough in §4 for the comparison. Run it before approving a new note. Then show the three supporting examples, contribution, review and the coverage matrix. Invite a judge to try a question.
- **Safe judge queries** (from the test set): 「薪水的平均數比中位數高很多，代表什麼？」 (E-STAT1), "doping", "調整分錄", "histogram equalization", "lithography".
- **Only when the chip shows 混合檢索:** everyday questions without dictionary words, such as 「公司付了這個月的水電費，帳要怎麼記？」 (E-ACC1). In keyword mode they rank the right note first but show 「沒有足夠的來源」 (DEMO_STRATEGY.md §9.2).
- **Show honesty:** type a negative query such as "quantum tunneling in MRAM" to show the insufficient-evidence state.

**Fallbacks:**

| Problem | Fallback |
| --- | --- |
| No internet | Use a local build and the same browser and origin where the model was cached after consent. If the model is unavailable, demonstrate keyword + concept mode and show the two captured results on slide 8. |
| Hosted site down | Run `npm run build` and then `npm run preview` in a prepared checkout. |
| Google Fonts blocked | Nothing to do: the app falls back to system fonts. |
| Demo interruption | Use slides 6–10 of the verified PDF while the video remains deferred. |

---

## 4. Competition presentation

**Checkpoint D · 12 December 2026.** The competition copy is an edit of the supplied 12-slide PowerPoint. The editable file and its 12-page PDF share the stem `DYU-Knowledge-Navigator-presentation`. The PDF is 843,818 bytes, within the 1.8 MB limit. See [presentation QA](PRESENTATION_QA.md) for the export checks and test conditions.

**Private submission files.** Slide 1 identifies Izzudin Priyambodo, Electrical Engineering, Da-Yeh University, as the individual participant. Only that slide and its PDF page carry the student ID. Keep both files out of the public repository. The public About page shows the name, department and university.

The presentation uses English and Traditional Chinese. The deck keeps the original widescreen format and green theme, with updated speaker notes on every slide. Use the notes for the demo steps, sources and caveats. The PDF shows slides only.

| Slide | What to show | Evidence or qualification |
| --- | --- | --- |
| 1 | Introduce the individual entry and open the [demo](https://izzud1308.github.io/dyu-knowledge-navigator-release/). | The tagline describes a goal. First use of semantic search requires consent to download about 135 MB. |
| 2 | Ask who may reuse a file next semester. Show the registration statement in §6, option C. | Public documentation did not establish one process for recording permission and finding materials across courses. Internal practice and effects on students still need verification. |
| 3 | Follow the same note from an informal chat to licensed submission, checks, review, discovery and coverage. | The informal handoff is an example. Review works locally. The proposed reporting and takedown process needs an institutional owner. |
| 4 | Compare the purpose of TronClass, Uedu, the library and NotebookLM with cross-course discovery. | [Product specification](PRODUCT_SPEC.md) §2. Uedu adoption across DYU remains unverified. No live integrations. |
| 5 | Show how Discovery, Repository and Atlas share course, resource and concept records. | The directory covers 7 colleges and 45 units. The demo has 33 resources and records, 19 courses across 3 colleges and 39 curated concepts. |
| 6 | Ask about a dark photo as 陳同學. Read the R31 excerpt on page 4. Open R37 at slide 2, select slide 8, then use the Atlas. | Statistics introduces histograms. The related filtering branch leads to Fourier analysis in Engineering. The figure belongs to R37. |
| 7 | Run the accounting, thin-film and guest usability examples. | R24 page 2, R09 slide 1 with glossary R21, and R33 page 3. Both modes found an expected Chinese resource in the top three for 2 of 7 English test questions. |
| 8 | Compare the same P02 query in both modes using the steps below. | [Search core](../src/search/core.mjs) and [held-out results](../eval/results-heldout.md). The browser retrieves and quotes text. The competition build uses no LLM. |
| 9 | Show the exam flag in Review and the restriction on R14. | [Governance](GOVERNANCE.md). People choose licenses and approve notes. Authentication, roles, lecturer sharing, LMS links and access requests are simulated. Static files are downloadable. |
| 10 | Read the coverage matrix and propose roles for lecturers, the Library, Academic Affairs and campus IT. | The cells count visible materials. A pilot could measure time to a useful result, review time and coverage. No efficiency gains have been measured. |
| 11 | Show the held-out comparison and the separate concept-suggestion test. | [Retrieval](../eval/results-heldout.md) and [concept suggestions](../eval/results-ai.md). Keep the development checks separate from the held-out questions. |
| 12 | Propose validation in January–February 2027, approval, a one-semester Engineering pilot and conditional expansion. | [Implementation plan](IMPLEMENTATION_PLAN.md). Sign-in, server-side authorization and takedown handling must precede use of protected material. The pilot is a proposal. |

### Reproduce the comparison on slide 8

1. In a clean demo, select 陳同學 and use keyword + concept mode. Ask 「電晶體開關的門檻電壓要怎麼算？」. The evidence check withholds results.
2. Enable semantic search with consent and wait for 混合檢索. Keep the persona, query and filters the same. The first results are R13 page 4, R04 page 1 and R15 page 4.
3. Explain that the browser filters access before ranking. Keyword mode uses BM25 and a bilingual glossary. Hybrid mode combines that ranking with multilingual-e5-small embedding matches using reciprocal rank fusion. Source excerpts quote retrieved sentences and link back to the material.

### Read the results on slide 11

A hit means that at least one expected resource ranked in the first three. The author wrote 37 questions before testing. Of the 25 answerable questions, keyword + concepts scored **11/25** and hybrid **18/25**. Chinese paraphrases accounted for the difference, from 5/13 to 12/13. English-to-Chinese questions stayed at 2/7 and short queries at 4/5. Both modes withheld results on all 11 off-topic questions. Both wrongly returned R29 for a separate Python loop question, B01.

For the separate tagging test, 16 texts deliberately avoided glossary terms. The model offered the expected concept for **9/16**, gave no suggestion for 7 and displayed 5 incorrect suggestions across the set. One text can receive several suggestions. Contributors confirm tags. These small tests provide no estimate of campus-wide success.

---

## 5. Video production specification

| Setting | Value |
| --- | --- |
| Length | ≈ 150 s (≤ 165 s) |
| Resolution and frame rate | 1280×720, 15 fps (UI footage; record at 30 fps and downsample) |
| Video codec | H.264 (libx264), two-pass, target ≈ 240 kbps, `-preset slow` |
| Audio | AAC mono, 48 kbps, 44.1 or 48 kHz |
| Container | MP4 with `+faststart` |
| Target size | ≤ 5.5 MB (≈ 293 kbps × 150 s ≈ 5.5 MB) |

**Encoding (PowerShell; on macOS or Linux replace `NUL` with `/dev/null`):**
```
ffmpeg -y -i raw.mp4 -vf "scale=1280:-2:flags=lanczos,fps=15" -c:v libx264 -preset slow -b:v 240k -pass 1 -an -f mp4 NUL
ffmpeg -i raw.mp4 -vf "scale=1280:-2:flags=lanczos,fps=15" -c:v libx264 -preset slow -b:v 240k -pass 2 -c:a aac -b:a 48k -ac 1 -movflags +faststart DYU-Knowledge-Navigator-demo.mp4
```

**If the file is over budget:**
- Lower `-b:v` in steps of 20k.
- Or trim to 140 s.

**Subtitles (zh-TW, burned in):**
- **Why burned in:** the ZIP's MP4 must show them in any player, and soft subtitles are often hidden by default.
- **Style:**
  - Noto Sans TC or Microsoft JhengHei, about 30 px at 720p, white.
  - On an ink box (#182B25 at about 75% opacity), centred at the bottom, 24 px from the edge.
  - At most 2 lines and 18 characters per line.
- **Content:**
  - Cue text comes from the subtitle column in §2; " / " starts a new cue and "／" a new line.
  - Keep important interface details above the bottom 100 px while subtitles are on screen.
- **Easiest path:** add the subtitles in the video editor before encoding.
- **Command-line path:** write `subs-zh.srt` in the same folder and add the filter to both passes:
  ```
  -vf "scale=1280:-2:flags=lanczos,fps=15,subtitles=subs-zh.srt:force_style='FontName=Noto Sans TC,FontSize=12,PrimaryColour=&H00FFFFFF,OutlineColour=&H40252B18,BackColour=&H40252B18,BorderStyle=3,Outline=4,Shadow=0,MarginV=10'"
  ```
  - `FontSize` and `MarginV` are in a 288-line space: 12 ≈ 30 px and 10 ≈ 25 px at 720p.
  - This needs an ffmpeg build with libass; the common Windows builds include it.
  - Test on a 10-second clip first.

**Check before packaging:**
- Text on slides and results must stay readable. If it is not, increase the browser zoom and re-record rather than raising the bitrate.
- Captions or zoom callouts are added in the editor before encoding.

---

## 6. Registration form: problem description (≤ 50 characters)

Counts include full-width punctuation, counted with Python `len()`.

| Option | 中文 (characters) | English translation | Notes |
| --- | --- | --- | --- |
| A | 全校教學資源分散於各課程與學期，缺乏統一管理、授權與檢索流程，學生難以跨課查找，知識隨畢業流失。 (48) | University teaching resources are scattered across courses and semesters, with no unified process for managing, licensing or searching them. Students find it hard to locate materials across courses, and knowledge is lost when students graduate. | Most complete. The last two clauses are hypotheses that the Phase 2 survey is meant to test. |
| B | 教學資源散落各課程與學期，缺乏統一管理與檢索，學生難跨課查找，知識隨畢業流失。 (39) | Teaching resources are scattered across courses and semesters, with no unified management or search. Students struggle to find them across courses, and knowledge leaves with graduates. | Shorter; drops "licensing" (授權), which is part of the administrative angle |
| **C (chosen, D-53)** | 課程教材與學習資源缺乏全校統一的管理、授權與檢索機制，跨課跨學期查找困難。 (37) | Course and learning resources lack a university-wide mechanism for management, licensing and search, so finding materials across courses and semesters is difficult. | Closest to the Phase 1 evidence (no such system found) |

---

## 7. Judge questions: prepared answers

| Question | Answer (short) |
| --- | --- |
| How is this different from Uedu? | Uedu is a course tutor in this comparison. DYU-wide adoption is unverified. Navigator searches permitted materials across courses, semesters and departments. The demo has no Uedu connection. |
| Why use Navigator alongside Gemini or NotebookLM? | A student can start with a question and find a permitted resource in the demo collection without knowing which course or file to open. Each result carries course and source information. |
| Is the AI real? | The browser runs multilingual embeddings for hybrid retrieval, duplicate checks and concept suggestions when enabled. BM25 and glossary search work without the model. Excerpts quote sources. The build uses no LLM. See slide 8. |
| Are these actual DYU teaching materials? | Public course names give context. The examples use synthetic teaching materials, original demo notes and clearly marked records. The collection contains no actual lecturer slides or textbook passages. |
| Who owns lecturer slides? | It depends on employment terms and DYU policy, so Navigator requires lecturer opt-in plus university policy. AI never decides rights. |
| What if a student uploads an exam? | The contributor must attest that the file contains no exam questions. Rules flag exam terms for human review. Pending notes stay out of search. A campus reporting and takedown process is proposed for a pilot. |
| What would it cost DYU? | The prototype runs as static files with no API fees. Production needs a database, a search service, storage and optionally a campus-hosted model. Sizing would come from a pilot. |
| How does the demo protect restricted text? | A browser filter excludes it before ranking for an ineligible persona. The static files remain downloadable, so the restricted content is synthetic. A campus server must authorize access before sending protected data. |
| What if the AI is wrong? | Readers can check a page or slide. The evidence check can miss mistakes, as B01 shows. Contributors can reject suggested tags. The author curated the Atlas links. |
| How would it connect to TronClass? | The demo simulates the connection. A live integration would need an approved API or export and agreement from DYU and the vendor. |
| Why would students contribute? | Credit (attribution), their own license choice, visibility to juniors, and collections that help their own study. Whether this motivates enough students is a pilot question. |
| How do you measure success? | On the held-out set the top three contained an expected resource on 11 of 25 questions with keywords and concepts, and 18 with hybrid search. A pilot would separately measure review time, time to a useful result and course coverage. |
