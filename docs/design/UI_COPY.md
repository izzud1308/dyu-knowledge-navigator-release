# UI Copy: zh-TW and English strings

Status: Phase 4 · Date: 2026-12-11

**Purpose:** the string table for `src/i18n/zh-TW.json` and `src/i18n/en.json`.
- Keys are suggestions; the text is final unless the author edits it.
- The strings match the canvas artboards.
- Interface default: zh-TW. English is a complete toggle (D-44).

---

## 1. Rules

**Voice:**
- Plain, calm and specific. Say what happened and what to do next.
- No exclamation marks, no apologies, no marketing words ("powerful", "seamless", "smart").
- Buttons name the action ("儲存到收藏" / "Save to collection"). The toast repeats the verb ("已儲存" / "Saved").

**What gets translated:**
- Resource text defaults to the original. D-85 adds optional catalog titles and labeled AI translations for public previews and reading. Evidence and citations stay verbatim.
- Concept and course names show the label for the interface language when one exists; otherwise the original.
- English course names are working translations, shown with 「（英文為暫譯）」 / "(working translation)" on course and unit pages.

**Fictional people:**
- Names always carry 「（虛構）」 in zh and "(fictional)" in en, e.g. 林同學（虛構） / Lin (fictional).
- Linh stays "Linh".
- Synthetic instructors are 示範教師 A / Demo Lecturer A (DATA_SCHEMA.md `instructor_display`).
- Original notes that the author wrote in a student's voice show a fictional author from an allow-list, e.g. 「學生筆記：張同學（虛構）」 / "Student note: Zhang (fictional)". Their provenance badge still says 作者原創 / Original demo.

**Formatting:**

| Thing | zh-TW | en |
| --- | --- | --- |
| Semester | `114-1` (ROC year + term) | `114-1`; tooltip "Academic year 2025–26, fall term" |
| Date | 2026-12-11; relative: 2 分鐘前 | 2026-12-11; relative: 2 min ago |
| Counts | 7 份資源、12 段符合 | 7 resources, 12 matching passages |
| Reference tag | 投影片 9 / 14、第 3 頁 | Slide 9 of 14, p. 3 |
| Punctuation | Full-width （），、：；「」 | ASCII; curly quotes in prose |
| Between Latin and CJK | No added spaces in prose, except around Latin words and numbers (MOSFET 臨界電壓) | — |

**Terminology (use these and only these):**

| zh-TW | en | Notes |
| --- | --- | --- |
| 搜尋 | Search | |
| 理解為 | Understood as | Understanding chips |
| 同時搜尋 | Also searching | Expanded aliases |
| 為何符合 | Why it matched | Signals |
| 來源摘錄 | Source excerpts | Extractive evidence; never "AI answer" |
| 跨語言符合 | Matched across languages | |
| 混合檢索 | Hybrid | Only when embeddings are active |
| 關鍵字＋概念 | Keyword + concepts | Lexical mode; never call it semantic |
| 人工整理 | Curated | Solid edges and confirmed fields |
| AI 推論，待確認 | AI-inferred, unconfirmed | Dashed edges, pencil fields |
| AI 建議 | AI suggestion | In the wizard |
| 官方課名 | Official course name | Badge |
| 示範 | Demo | Top-bar badge |
| 合成示範內容 | Synthetic demo content | Banner and badge |
| 模擬 | Simulated | Features that pretend to connect to DYU systems |
| 未啟用 | Not enabled | LLM features |
| 校內分享 | DYU members only | License card in the wizard |
| 校內 | DYU internal | Access badge |
| 私人 | Private | |
| 收藏 | Collection(s) | Verb: 儲存到收藏 / Save to collection |
| 分享筆記 | Share a note | Contribution |
| 投稿 | Submission | |
| 審核 | Review | |
| 知識地圖 | Concept Atlas | |
| 課程覆蓋 | Coverage | Insights screen |
| 我的空間 | My Space | |

---

## 2. Shell and navigation

| Key | zh-TW | en |
| --- | --- | --- |
| app.name | 大葉知識導航 | DYU Knowledge Navigator |
| brand.seal | 知 | 知 |
| brand.zh | 大葉知識導航 | 大葉知識導航 |
| brand.en | DYU Knowledge Navigator | DYU Knowledge Navigator |
| lang.zhShort | 中 | 中 |
| lang.enShort | EN | EN |
| app.tagline | 跨課程、跨學期、跨系所，找到大葉的知識。 | Find DYU knowledge across courses, semesters and departments. |
| nav.search | 搜尋 | Search |
| nav.explore | 探索 | Explore |
| nav.contribute | 分享筆記 | Share a note |
| nav.myspace | 我的空間 | My Space |
| nav.review | 審核 | Review |
| nav.coverage | 課程覆蓋 | Coverage |
| nav.curriculum | 課程洞察 | Curriculum |
| nav.label | 主要導覽 | Main navigation |
| nav.breadcrumbs | 麵包屑導覽 | Breadcrumbs |
| tab.search / explore / curriculum / contribute / me | 搜尋／探索／洞察／分享／我的 | Search / Explore / Curriculum / Share / Mine |
| quick.label | 搜尋概念或課程 | Search concepts or courses |
| quick.kbd | / | / |
| lang.label | 介面語言 | Interface language |
| lang.zh / lang.en | 中 / EN | 中 / EN |
| persona.menu | 切換示範身分 | Switch demo persona |
| persona.settings | 示範身分設定 | Persona settings |
| demo.badge | 示範 | Demo |
| demo.badgeTitle | 這是學生競賽原型。點這裡看哪些是真的、哪些是模擬的。 | This is a student competition prototype. See what is real and what is simulated. |
| footer.note | 大葉知識導航｜學生競賽原型，非大葉大學官方服務。 | DYU Knowledge Navigator · Student competition prototype, not an official Da-Yeh University service. |
| footer.about / settings / sources | 關於此示範／設定／資料來源與授權 | About this demo / Settings / Sources and licenses |
| crumb.home | 首頁 | Home |

**Personas** (Settings and the persona menu):

| Id | zh-TW | en |
| --- | --- | --- |
| P-LIN | 林同學（虛構）・半導體學程 三年級，學生 | Lin (fictional) · Semiconductor program, year 3, student |
| P-LINH | Linh（虛構）・國際學生，英文介面 | Linh (fictional) · International student, English interface |
| P-CHEN | 陳同學（虛構）・會計與資訊管理學系 二年級 | Chen (fictional) · Accounting and Information Management, year 2 |
| P-WANG | 王同學（虛構）・電機系 二年級，修「電子學(一)」 | Wang (fictional) · Electrical Engineering, year 2, enrolled in Electronics I |
| P-REV | 審核人員（虛構）・圖書館，可核准投稿 | Reviewer (fictional) · Library, can approve submissions |
| P-COORD | 課程規劃（虛構）・教務處（模擬），可看全校課程覆蓋 | Coordinator (fictional) · Academic Affairs (simulated), can view university-wide coverage |
| P-GUEST | 訪客・未登入，只看公開資源 | Guest · Not signed in, public resources only |

---

## 3. Home

| Key | zh-TW | en |
| --- | --- | --- |
| home.title | 這門課要先懂什麼？／AI 找出大葉哪門課教過。 | What does this course expect you to know? / AI finds where DYU already teaches it. |
| home.lead | 知識導航結合 AI 學術探索與課程智慧，把大葉的課程連成一張知識地圖。用自己的話問，AI 語意搜尋找到概念和講到它的那一頁；上課前，準備度檢查依你的回答排出閱讀路徑；系所可以看到可能的跨系重複與先修落差。與 TronClass 互補：TronClass 支援每門課的教學，知識導航負責課程之間。 | Navigator combines AI-powered academic discovery with curriculum intelligence, mapping DYU's courses into one knowledge map. Ask in your own words and AI semantic search finds the concept and the page that explains it; before a course, the readiness check turns your answers into a reading path; departments see possible overlaps and prerequisite gaps. It complements TronClass, which supports teaching in each course, by handling what lies between courses. |
| home.hint | 中英文皆可 | Chinese or English |
| home.stats | 36 份資源，19 門課程，5 個學期 | 36 resources, 19 courses, 5 semesters |
| home.try | 試試看 | Try |
| home.try.1–4 | 照片太暗怎麼辦？／預付租金怎麼記帳？／通勤時間怎麼比較？／How can I check an AI answer? | Why is my photo too dark? / How can I check an AI answer? / What does a balance sheet show? / 為什麼螢幕上的顏色印不出來？ |
| home.atlas.title | 知識地圖 | Concept Atlas |
| home.atlas.sub | 從全班的通勤時間到夜景照片，分組計數能幫我們看出什麼？選一張卡片開始。 | What do commute times and dark photos have in common? Both become easier to understand when you count things in groups. |
| home.atlas.open | 開啟知識地圖 | Open the Concept Atlas |
| home.colleges | 依學院探索 | Explore by college |
| home.colleges.all | 全部 39 個系所學程 | All 39 departments and programs |
| home.recent | 最近分享 | Recently shared |
| home.browseAll | 瀏覽全部資源 | Browse all resources |
| home.about.title | 關於這個示範 | About this demo |
| home.about.body | 這是學生競賽的原型，不是大葉大學的官方服務。課程名稱來自大葉大學與教育部大學選才的公開資料；教材是作者撰寫的原創筆記與合成示範內容，開放教材只提供連結，每一份都有標示。 | This is a student competition prototype, not an official Da-Yeh University service. Course names come from public DYU and Ministry of Education (ColleGo) data. The materials are original notes and synthetic demo content written by the author; open textbooks appear only as links. Every item is labeled. |
| home.loop.title | 從問題到讀懂 | From question to understanding |
| home.loop.1.t | AI 語意搜尋 | AI semantic search |
| home.loop.1.d | 用自己的話問，依意思找到相關概念和講到它的那一頁，不必先知道課名或術語。 | Ask in your own words; it matches meaning to find the concept and the page that explains it, without knowing the course or the term. |
| home.loop.2.t | 知識地圖 | Knowledge Atlas |
| home.loop.2.d | 看這個概念在大葉哪些課、哪個學院教，前面要先懂什麼、後面會用到哪裡。 | See which DYU courses and colleges teach the concept, what comes before it and where it leads. |
| home.loop.3.t | 準備度檢查 | Readiness check |
| home.loop.3.d | 上課前勾出你已經會的觀念，其餘依學習順序排成你的閱讀路徑。 | Before a course, tick what you already know; the rest becomes your reading path, in learning order. |
| home.loop.4.t | 讀原始出處 | Read the source |
| home.loop.4.d | 路徑上每一步都連到有授權、經審核、師生分享的教材原頁。 | Every step links to the original page of shared material, licensed and reviewed. |
| home.loop.share | 分享教材 | Share material |
| home.loop.tc | 和 TronClass 怎麼分工？ | How does this fit with TronClass? |
| home.loop.try | 試試上課前檢查：電子學(二) | Try the readiness check: Electronics (II) |
| home.loop.insights | 看課程洞察 | See curriculum insights |
| home.about.link | 看看哪些功能是真的 | See which features are real |
| home.recent.empty | 還沒有新的分享。你可以分享第一份筆記。 | Nothing shared yet. You can share the first note. |

Each interface shows one example in the other language, so every homepage shows a cross-language search. The eight examples were tested (DEMO_STRATEGY.md §6); change them only after re-running the harness.

---

## 4. Search

### Field, mode and understanding
| Key | zh-TW | en |
| --- | --- | --- |
| search.placeholder | 用自己的話問，或輸入概念、課程 | Ask in your own words, or type a concept or course |
| search.submit | 搜尋 | Search |
| search.clear | 清除 | Clear |
| mode.hybrid | 混合檢索：語意＋關鍵字 | Hybrid: semantic + keyword |
| mode.hybridReady (Home) | 混合檢索已就緒：語意＋關鍵字 | Hybrid search ready: semantic + keyword |
| mode.lexical | 關鍵字＋概念 | Keyword + concepts |
| mode.loading | 語意模型下載中 {pct}% | Semantic model downloading {pct}% |
| mode.loadingNow | 目前使用關鍵字＋概念 | Using keywords + concepts |
| mode.loadingHint (Home) | 可以先搜尋 | You can search now |
| mode.failed | 關鍵字＋概念（語意模型無法載入） | Keyword + concepts (semantic model unavailable) |
| mode.off | 關鍵字＋概念（已關閉語意模型） | Keyword + concepts (semantic model turned off) |
| mode.enable | 啟用 AI 語意搜尋 | Turn on AI semantic search |
| mode.enableHint | 一次下載約 135 MB 的模型，之後存在這個瀏覽器；問題留在你的裝置上。 | Downloads a model of about 135 MB once and keeps it in this browser; your questions stay on your device. |
| mode.reranked (screen reader) | 結果已依語意更新 | Results updated with semantic ranking |
| understand.label | 理解為 | Understood as |
| understand.concept | 概念 | Concept |
| understand.need | 需求 | Need |
| understand.need.derivation | 推導，含數學式 | Derivation, with math |
| understand.need.intro | 入門 | Introduction |
| understand.need.practice | 練習 | Practice |
| understand.also | 同時搜尋：{aliases} | Also searching: {aliases} |
| understand.remove | 移除「{chip}」 | Remove "{chip}" |
| understand.langSet | 已依你的問題設定語言篩選。 | Language filter set from your question. |

### Filters and header
| Key | zh-TW | en |
| --- | --- | --- |
| filter.unit | 學院／系所 | College / department |
| filter.course | 課程 | Course |
| filter.semester | 學期 | Semester |
| filter.type | 類型 | Type |
| filter.language | 語言 | Language |
| filter.provenance | 來源類型 | Source type |
| filter.access | 存取 | Access |
| filter.search | 篩選選項 | Filter options |
| filter.clearAll | 清除篩選 | Clear filters |
| filter.sheet (phone) | 篩選 | Filters |
| filter.apply (phone) | 顯示 {n} 份資源 | Show {n} resources |
| type.slides / note / handout / lab / glossary / oer / book | 投影片／筆記／講義／實驗講義／術語表／開放教材／教科書 | Slides / Note / Handout / Lab handout / Glossary / Open textbook / Textbook |
| lang.zhName / enName | 中文／English | Chinese / English |
| lang.content.zh (meta row: the resource's language) | 中文 | Chinese |
| lang.content.en | 英文 | English |
| lang.content.mixed | 中英 | Chinese and English |
| results.count | {r} 份資源，{p} 段符合 | {r} resources, {p} matching passages |
| results.browseCount | 全部 {r} 份資源 | All {r} resources |
| results.group.resource / passage | 依資源／依段落 | By resource / By passage |
| results.sort.relevance / semester / title | 依相關性／依學期（新到舊）／依標題 | Most relevant / Newest semester / Title |
| results.more | 顯示另外 {n} 份資源 | Show {n} more resources |
| results.moreMatches | 另有 {n} 處符合 | {n} more matches |

### Result row and badges
| Key | zh-TW | en |
| --- | --- | --- |
| ref.slide | 投影片 {n} | Slide {n} |
| ref.page | 第 {n} 頁 | p. {n} |
| ref.of (after slide or page, when the total is known) | / {total} | of {total} |
| ref.section | 第 {n} 節 | Section {n} |
| why.label | 為何符合 | Why it matched |
| why.concept | 概念 {name} | Concept {name} |
| why.term | 詞 {term} | Term {term} |
| why.symbol | 符號 {symbol} | Symbol {symbol} |
| why.meaning | 語意相近 | Similar meaning |
| why.crossLang | 跨語言符合 | Matched across languages |
| meta.studentNote | 學生筆記：{author} | Student note: {author} |
| meta.instructor | 授課：{instructor} | Lecturer: {instructor} |
| prov.official_public | 官方公開資料 | Official public data |
| prov.open_licensed | 開放授權 | Open licensed |
| prov.original_demo | 作者原創 | Original demo |
| prov.synthetic_demo | 合成示範 | Synthetic demo |
| prov.simulated_integration | 模擬串接 | Simulated integration |
| prov.bibliographic | 書目資料 | Bibliographic record |
| access.dyu_internal | 校內 | DYU internal |
| access.course_restricted | 修課限定 | Course restricted |
| access.private | 私人 | Private |
| badge.xlang | 跨語言符合 | Matched across languages |
| badge.linkOnly | 僅提供連結 | Link only |
| badge.officialCourse | 官方課名 | Official course name |
| badge.aiInferred | AI 推論，待確認 | AI-inferred, unconfirmed |
| badge.curated | 人工整理 | Curated |
| action.save / cite / similar | 儲存／引用／相似 | Save / Cite / Similar |
| action.saveToCollection | 儲存到收藏 | Save to collection |
| toast.saved | 已儲存到「{collection}」 | Saved to "{collection}" |
| toast.citeCopied | 已複製引用 | Citation copied |
| stub.restricted | 僅限「{course}」修課學生閱讀（示範）。內容不會出現在摘錄或來源摘錄中。 | Only students enrolled in {course} can read this (demo). Its content never appears in excerpts or source excerpts. |
| stub.request | 申請閱讀（模擬） | Request access (simulated) |

Badge labels are the short forms of the DATA_SCHEMA.md display labels (which stay the long forms for banners and tooltips). License badges show the license id as is: CC BY 4.0, CC BY-NC 4.0, CC BY-SA 4.0, CC BY-NC-SA 4.0, 校內分享 / DYU members only.

### Source excerpts (evidence panel)
| Key | zh-TW | en |
| --- | --- | --- |
| evidence.title | 來源摘錄 | Source excerpts |
| evidence.note | 擷取自 {n} 份來源的原文，非 AI 生成 | Quoted from {n} sources, not AI-generated |
| evidence.noteLang | 擷取自 {n} 份來源的中文原文，非 AI 生成 | Quoted in Chinese from {n} sources, not AI-generated |
| evidence.sources | 來源 | Sources |
| evidence.copy | 複製 | Copy |
| evidence.keyTerms | 重要詞彙 | Key terms |
| evidence.llmOff | 由 AI 撰寫的說明在此示範中未啟用。 | English explanations written by AI are turned off in this demo. |
| evidence.expand / collapse | 展開／收合 | Show more / Show less |
| concept.card.def | 作者撰寫的定義。 | Definition written by the author. |
| concept.card.prereq | 先備概念 | Prerequisites |
| concept.card.parts (concept card: curated part_of children) | 包含 | Includes |
| taught.title | 在這些課程教授 | Taught in |
| taught.note | 課程與概念的對應由作者依課名整理，尚未核對課綱。 | Course–concept links were compiled by the author from course names and have not been checked against syllabi. |

`evidence.llmOff` appears only in the English interface, under the key-terms table (artboard SearchEN).

### States
| Key | zh-TW | en |
| --- | --- | --- |
| state.loading.banner | 目前使用關鍵字＋概念，語意模型下載中 {pct}%。下載完成後結果會重新排序一次。 | Using keyword + concepts while the semantic model downloads ({pct}%). Results re-rank once when it is ready. |
| state.weak.title | 這個問法還找不到合適的教材 | No close match for that wording |
| state.weak.body | 「{q}」沒有找到相符的段落。目前的示範教材只涵蓋 {c} 個學院的 {n} 門課程。 | No passages matched "{q}". The demo material currently covers only {n} courses in {c} colleges. |
| state.weak.semOff | 語意搜尋尚未啟用。啟用後，用日常說法提問通常更容易找到答案。 | Semantic search is off. Turning it on usually helps with questions in everyday words. |
| state.weak.semOn | 啟用語意搜尋（約 135 MB） | Turn on semantic search (about 135 MB) |
| state.weak.semFailed | 語意模型無法載入，現在只用關鍵字＋概念搜尋；用日常說法提問可能找不到答案。 | The semantic model could not load, so search uses keywords and concepts only; everyday wording may find nothing. |
| state.weak.semSettings | 到設定查看 | Open Settings |
| state.weak.related | 相關概念 | Related concepts |
| state.weak.browse | 瀏覽全部資源 | Browse all resources |
| state.weak.contribute | 分享相關的筆記 | Share a related note |
| state.weak.evidence | 來源摘錄在證據不足時不顯示。 | Source excerpts are hidden when the evidence is insufficient. |
| state.noFilterResults | 沒有符合這些篩選的資源。 | No resources match these filters. |
| state.guestEmpty | 沒有可公開的結果。登入後可能看到更多（模擬）。 | No public results. Signing in may show more (simulated). |
| state.permissionNote | 權限在檢索之前套用：沒有權限的內容不會被比對，也不會出現在摘錄、篩選數量或來源摘錄中。示範版的權限在瀏覽器內執行，只用於合成資料。 | Permissions apply before retrieval: content you cannot access is never matched, and never appears in excerpts, filter counts or source excerpts. In this demo, permissions run in the browser and apply only to synthetic data. |
| state.dataError | 無法載入資料檔。請重新整理頁面。 | The data files could not be loaded. Reload the page. |
| browse.popular | 熱門概念 | Popular concepts |
| palette.concepts / courses / recent | 概念／課程／最近的搜尋 | Concepts / Courses / Recent searches |
| palette.hints | ↑↓ 選擇　Enter 開啟　/ 隨時開啟 | ↑↓ Select  Enter Open  / Open anytime |
| palette.empty | 沒有符合的概念或課程。按 Enter 搜尋全文。 | No matching concepts or courses. Press Enter to search all text. |

---

## 5. Resource viewer

| Key | zh-TW | en |
| --- | --- | --- |
| viewer.back | 返回搜尋結果 | Back to results |
| viewer.context | 搜尋「{q}」在這份文件有 {n} 處符合 | "{q}" matches {n} places in this document |
| viewer.matchPos | 符合 {i} / {n} | Match {i} of {n} |
| viewer.prevMatch / nextMatch | 上一個符合／下一個符合 | Previous match / Next match |
| viewer.banner.synthetic | 合成示範內容，非官方課程教材。 | Synthetic demo content. Not official course material. |
| viewer.banner.syntheticDetail | 「{course}」是大葉大學真實課名（{source}），這份投影片由作者撰寫，授課教師為虛構。 | {course} is a real DYU course name ({source}). The author wrote these slides; the instructor is fictional. |
| viewer.banner.source (examples) | 教育部大學選才，2026 年 10 月／多媒體數位內容學程 113 學年課程規劃 | ColleGo, Oct 2026 / Multimedia Digital Content curriculum, 113 intake |
| viewer.figureCaption | 圖：{caption} | Figure: {caption} |
| viewer.save / cite / more | 儲存到收藏／引用／更多 | Save to collection / Cite / More |
| viewer.slideOf | {n} / {total} | {n} / {total} |
| viewer.zoom | 縮放 | Zoom |
| viewer.zoomIn | 放大 | Zoom in |
| viewer.zoomOut | 縮小 | Zoom out |
| viewer.zoomPct | {n}% | {n}% |
| viewer.plus | + | + |
| viewer.minus | − | − |
| viewer.findInDoc | 在這份文件中搜尋 | Search in this document |
| viewer.fullscreen | 全螢幕 | Full screen |
| viewer.cite.title | 引用這張投影片 | Cite this slide |
| viewer.cite.titlePage | 引用這一頁 | Cite this page |
| viewer.cite.copy | 複製 | Copy |
| viewer.cite.text (R37 example) | 示範教師 A。〈影像增強：直方圖與直方圖等化〉，投影片 8。數位影像處理（114-2，示範資料）。大葉知識導航。CC BY 4.0。 | Demo Lecturer A. "影像增強：直方圖與直方圖等化" [Image enhancement: histograms and histogram equalization], slide 8. Digital Image Processing (114-2, demo data). DYU Knowledge Navigator. CC BY 4.0. |
| viewer.tab.info / rights / related | 資訊／來源與授權／相關 | Info / Source and license / Related |
| viewer.why | 為何符合你的搜尋 | Why it matched your search |
| viewer.concepts | 本資源的概念 | Concepts in this resource |
| viewer.field.status.verified | 已查證 | Verified |
| viewer.field.status.curated | 由作者標註並確認 | Tagged and confirmed by the author |
| viewer.field.status.confirmed | 由投稿者確認 | Confirmed by the contributor |
| viewer.field.status.ai | AI 推論，待確認 | AI-inferred, unconfirmed |
| viewer.field.status.unverified | 未查證 | Unverified |
| viewer.restricted | 此資源僅限「{course}」修課學生閱讀（示範）。 | Only students enrolled in {course} can read this resource (demo). |
| viewer.linkOnly.title | 這份資源只提供連結 | This resource is available as a link only |
| viewer.linkOnly.body | 依照授權條款，大葉知識導航不收錄它的內容，也不把它用於 AI。 | Under its terms, DYU Knowledge Navigator does not store its content or use it with AI. |
| viewer.linkOnly.open | 開啟 {publisher} | Open {publisher} |
| viewer.linkOnly.library | 在大葉圖書館查詢 | Search the DYU Library |
| viewer.missingPage | 找不到第 {n} 頁，這份文件共 {total} 頁。 | Page {n} does not exist. This document has {total} pages. |
| viewer.toPage1 | 回到第 1 頁 | Go to page 1 |

---

## 6. Explore and Course

| Key | zh-TW | en |
| --- | --- | --- |
| explore.title | 探索學院、系所與課程 | Explore colleges, departments and courses |
| explore.sub | 從學院選一個領域，看看有哪些課程和教材。簡介是入門提示，正式名稱以學校總覽為準。 | Pick a college, then a field to see its courses and materials. The introductions are guides. Official names come from the university directory. |
| explore.filter | 找領域、系所或課程 | Find a field, program or course |
| explore.col.colleges | 學院 | Colleges |
| explore.col.units | {college}的系所與學程 | Departments and programs in {college} |
| explore.unit.withResources | {n} 門課有示範資源 | {n} courses with demo resources |
| explore.unit.none | 尚無示範資源 | No demo resources yet |
| explore.unit.facts | {c} 門課，其中 {d} 門有示範資源。共 {r} 份資源，涵蓋 {k} 個概念。 | {c} courses, {d} with demo materials. The catalog lists {r} resources and {k} topics. |
| explore.unit.search | 搜尋這個學程的資源 | Search this program's resources |
| explore.unit.coverage | 查看課程概念覆蓋 | View concept coverage |
| explore.table.course / year / resources / concepts | 課程／年級／示範資源／涵蓋概念（依課名整理） | Course / Year / Demo resources / Concepts (from course names) |
| explore.year.unlisted | 未標示 | Not listed |
| explore.yearNote | 年級取自課程地圖；「未標示」表示來源沒有列出年級。開課學期與教材為示範資料。 | Years come from the course map; "Not listed" means the source gives no year. Semesters and materials are demo data. |
| explore.empty | 這個系所還沒有示範資源。 | This department has no demo resources yet. |
| explore.noMatch | 沒有符合的系所或課程 | No matching departments or courses |
| course.tab.overview / resources / concepts / relations | 總覽／資源／概念／課程關係 | Overview / Resources / Concepts / Course relations |
| course.search | 搜尋這門課的資源 | Search this course's resources |
| course.share | 分享這門課的筆記 | Share a note for this course |
| course.timeline | 依學期排列的資源 | Resources by semester |
| course.timeline.sub | {n} 份資源，跨 {s} 個學期 | {n} resources across {s} semesters |
| course.simNote | 開課學期與授課教師為示範資料，不代表這門課在該學期實際開設。真實資料需要教師同意分享後才會出現。 | Semesters and instructors are demo data and do not mean the course ran that semester. Real material would appear only after instructors agree to share it. |
| course.concepts | 這門課涵蓋的概念 | Concepts this course covers |
| course.concepts.note | 由作者依課名整理，尚未核對課綱。 | Compiled by the author from course names; not checked against the syllabus. |
| course.rel.official | 官方課程地圖的順序 | Order in the official course map |
| course.rel.officialNote | 依年級順序排列，並非課綱明訂的先修規定。 | Ordered by year; not a prerequisite rule stated in the syllabus. |
| course.rel.noOfficial | 來源沒有列出這門課的年級或前後順序，所以這裡不顯示官方順序。 | The source lists no year or order for this course, so no official order is shown. |
| course.rel.ai | 依共同概念計算的相關課程，待確認 | Related courses by shared concepts (computed, unconfirmed) |
| course.rel.shared | {unit}，共同概念 {n} 個 | {unit}, {n} shared concepts |
| course.rel.sharedList | {unit}，共同概念 {n} 個：{concepts} | {unit}, {n} shared concepts: {concepts} |
| course.rel.aiNote | 依兩門課整理出的共同概念計算，不是先修規定。 | Computed from concepts both courses cover; not a prerequisite rule. |
| course.empty | 這門課還沒有示範資源。 | This course has no demo resources yet. |
| course.source | 課名與年級：教育部大學選才 ColleGo {code}（{date} 更新） | Course name and year: Ministry of Education ColleGo {code} (updated {date}) |
| course.sourceCurriculum | 課名：{unit} {year} 學年課程規劃（{host}） | Course name: {unit} curriculum, {year} intake ({host}) |
| course.yearUnknown | 年級：來源未標示 | Year: not stated in the source |
| unit.enWorking | （英文為暫譯） | (working translation) |

---

## 7. Concept Atlas

| Key | zh-TW | en |
| --- | --- | --- |
| atlas.name | 知識地圖 | Concept Atlas |
| concept.provenance | 定義由作者撰寫，{level}概念，領域：{domain} | Definition written by the author · {level} concept · Domain: {domain} |
| concept.level.intro / mid / adv | 入門／中階／進階 | Introductory / Intermediate / Advanced |
| concept.aliases | 別名 | Also called |
| concept.search | 搜尋這個概念 | Search this concept |
| concept.save | 儲存 | Save |
| graph.title | 這些想法怎麼連起來？ | How do these ideas connect? |
| graph.depth1 / depth2 | 1 層／2 層 | 1 step / 2 steps |
| graph.hint | 選一個主題繼續探索。箭頭表示學習順序或所屬關係，虛線表示相關。下方逐一說明。 | Pick a topic to explore it. Arrows show learning order or how one idea fits inside another. Dotted lines link related ideas. |
| graph.partOf | 屬於 | Part of |
| graph.here | 你在這裡 | You are here |
| legend.curated | 學習順序或所屬關係 | Learning order or part of a topic |
| legend.ai | AI 推論，待確認 | AI-inferred, unconfirmed |
| legend.related | 相關主題 | Related ideas |
| relation.title | 選取的關聯 | Selected relation |
| relation.ai.body | 相似度 {score}（示意），依據 {n} 段同時提到兩者的段落。審核人員確認後才會改為實線。 | Similarity {score} (illustrative), based on {n} passages that mention both. It becomes a solid line only after a reviewer confirms it. |
| relation.ai.pending (until the build computes it) | 示意：分數與依據段落由建置版依概念描述的向量計算，這裡尚未計算。審核人員確認後才會改為實線。 | Illustrative: the build computes the score and evidence passages from concept-description vectors; not computed here. A reviewer must confirm it before it turns solid. |
| relation.evidence | 查看依據 | View evidence |
| relation.report | 回報錯誤 | Report an error |
| path.title | 學習路徑 | Learning path |
| path.sub | 這是建議的理解順序，不是選課規定。 | A suggested order for learning these ideas. It does not set course requirements. |
| concept.resources | 相關資源 | Related resources |
| concept.empty | 還沒有整理這個概念的關係。 | Relations for this concept have not been compiled yet. |
| graph.listView (phone) | 先備概念／延伸概念／相關概念 | Prerequisites / Extensions / Related concepts |

---

## 8. Contribution wizard

| Key | zh-TW | en |
| --- | --- | --- |
| contrib.title | 分享筆記 | Share a note |
| contrib.lead | 把你自己寫的筆記分享給之後修課的同學。送出後由審核人員檢查，核准後才會出現在搜尋結果。 | Share notes you wrote with students who take the course after you. A reviewer checks every submission; it appears in search only after approval. |
| contrib.simBadge | 示範：檔案只存在這個瀏覽器 | Demo: files stay in this browser |
| contrib.stepOf | 步驟 {n} / 6 | Step {n} of 6 |
| step.1 / 1.sub | 上傳／PDF、Markdown 或純文字 | Upload / PDF, Markdown or plain text |
| step.2 / 2.sub | 擷取內容／擷取的文字 | Extract / Extracted text |
| step.3 / 3.sub | AI 建議／概念、課程、類型與語言 | AI suggestions / Concepts, course, type and language |
| step.4 / 4.sub | 確認資訊／標題、學期與描述 | Confirm details / Title, semester and description |
| step.5 / 5.sub | 授權與分享／由你選擇授權與可見範圍 | License and sharing / You choose the license and who can see it |
| step.6 / 6.sub | 檢查並送出／相似內容檢查與摘要 | Check and submit / Similarity check and summary |
| upload.drop | 把檔案拖到這裡，或選擇檔案 | Drop a file here, or choose one |
| upload.limits | PDF、MD、TXT，最大 10 MB。掃描的 PDF 無法擷取文字。 | PDF, MD or TXT, up to 10 MB. Scanned PDFs have no extractable text. |
| upload.sample | 使用範例檔案 | Use the sample file |
| upload.extract | 擷取內容 | Extract text |
| upload.err.type | 只能上傳 PDF、MD 或 TXT 檔案。 | Only PDF, MD or TXT files can be uploaded. |
| upload.err.size | 檔案超過 10 MB。請壓縮或分成幾份。 | The file is larger than 10 MB. Compress it or split it. |
| upload.err.scanned | 這份 PDF 沒有可擷取的文字，可能是掃描檔。請上傳有文字的版本。 | This PDF has no extractable text; it may be a scan. Upload a version with text. |
| extract.summary | {p} 頁，{w} 字，偵測到 {m} 個數學式 | {p} pages, {w} characters, {m} formulas detected |
| extract.summaryNoMath | {p} 頁，{w} 字 | {p} pages, {w} characters |
| extract.mathWarning | 這份 PDF 裡的數學式可能無法正確擷取。筆記裡公式很多的話，建議改傳 Markdown 或文字檔，並用 $…$ 標示公式。 | Formulas in this PDF may not extract correctly. If your note has many formulas, upload Markdown or text instead, with formulas marked as $…$. |
| extract.pageNote | 第 {i} 頁，共 {p} 頁。這段文字會被切成段落並建立索引。 | Page {i} of {p}. This text will be split into passages and indexed. |
| suggest.title | 確認這份筆記的主題 | Confirm what this note covers |
| suggest.privacy | 系統先找出筆記中出現的課程用語。語意模型就緒後，也會比對意思並檢查是否有相似內容。檔案留在你的瀏覽器裡。 | The browser looks for known terms in your notes. When the model is ready it also compares meanings and checks for similar material. Your file stays in this browser. |
| suggest.licenseLater | 授權、可見範圍與原創聲明在第 5 步由你決定。 | You decide the license, visibility and originality statement in step 5. |
| suggest.concepts | 概念 | Concepts |
| suggest.alias | 依別名比對 | Matched by alias |
| suggest.semantic | 語意相似 | Similar meaning |
| suggest.acceptAll | 全部接受 | Accept all |
| suggest.addConcept | 加入其他概念，例如：MOS 電容 | Add another concept, e.g. MOS capacitor |
| suggest.course | 課程 | Course |
| suggest.searchCourse | 搜尋其他課程 | Search other courses |
| suggest.aiLabel | 詞表比對 {score} | Glossary match {score} |
| suggest.aliasCount | 依別名比對・出現 {n} 次 | Dictionary match · {n} mentions |
| suggest.courseShared | 依共同概念建議・{n} 個 | Suggested from {n} shared concepts |
| suggest.illustrative | 示意 | Illustrative |
| suggest.type / lang | 類型／語言 | Type / Language |
| suggest.langBasis | 依字元比例判斷 | Based on character ratio |
| suggest.next | 確認並繼續 | Confirm and continue |
| confirm.title | 標題 | Title |
| confirm.semester | 學期 | Semester |
| confirm.desc | 描述（選填） | Description (optional) |
| license.title | 選擇授權與分享範圍 | Choose a license and who can see it |
| license.note | 這一步只由你決定：沒有預設選項，AI 也不會建議授權。 | Only you decide this step. Nothing is preselected, and AI does not suggest a license. |
| license.ccby | CC BY 4.0・任何人都可以使用與改作，需標示你的名字。・全校與訪客都能搜尋到 | CC BY 4.0 · Anyone may use and adapt it with your name credited. · Searchable by DYU and guests |
| license.ccbync | CC BY-NC 4.0・可以使用與改作，需標示你的名字，不可用於商業用途。・全校與訪客都能搜尋到 | CC BY-NC 4.0 · Use and adaptation allowed with credit, non-commercial only. · Searchable by DYU and guests |
| license.internal | 校內分享・只有登入的大葉成員看得到，保留所有權利。・只有登入的大葉成員能搜尋到 | DYU members only · Visible only to signed-in DYU members; all rights reserved. · Searchable only by signed-in DYU members |
| license.private | 私人・只有你看得到，不會出現在別人的搜尋結果。・只有你 | Private · Only you can see it; it never appears in others' results. · Only you |
| license.displayName | 顯示名稱 | Display name |
| license.displayNameHint | 會顯示在你的筆記上。可以改用暱稱；學號永遠不會顯示。 | Shown on your note. You can use a nickname; your student ID is never shown. |
| attest.title | 聲明 | Statements |
| attest.1 | 這是我自己寫的筆記，沒有大量複製投影片、教科書或考題。 | I wrote this note myself and did not copy large parts of slides, textbooks or exams. |
| attest.2 | 內容沒有考試題目、作業解答或其他人的個人資料。 | It contains no exam questions, assignment solutions or other people's personal data. |
| attest.3 | 我了解審核人員可能修正描述資料或退回投稿，被檢舉的內容可能先下架。 | I understand a reviewer may correct the details or return the submission, and reported content may be hidden first. |
| attest.required | 請勾選全部 3 項聲明 | Tick all 3 statements |
| license.required | 請選擇授權 | Choose a license |
| license.withdraw | 你可以隨時撤回，筆記會立即從搜尋中移除。已依 CC 授權被他人取得的副本，撤回後無法收回。 | You can withdraw at any time and the note leaves search immediately. Copies others already obtained under a CC license cannot be recalled. |
| license.externalAI | 這個示範版本不會把任何內容送到外部 AI。若未來啟用，非商業授權（NC）與校內內容也不會送出。 | This demo sends nothing to outside AI services. If that is ever enabled, NC-licensed and DYU-only content will still not be sent. |
| license.next | 下一步：檢查並送出 | Next: check and submit |
| check.similar | 相似內容檢查 | Similarity check |
| check.similarNote | 相似度 0.92 以上才標示為疑似重複；最後由審核人員判斷。 | Only similarity of 0.92 or higher is flagged as a possible duplicate; a reviewer makes the final call. |
| check.related / dup | 相關／疑似重複 | Related / Possible duplicate |
| check.flags | 提醒審核人員 | Flags for the reviewer |
| check.flag.exam | 含考題關鍵字：{words} | Contains exam keywords: {words} |
| check.summary | 投稿摘要 | Submission summary |
| check.submit | 送出審核 | Submit for review |
| done.title | 已送出審核 | Submitted for review |
| done.timeline | 已送出 → 審核中 → 可被搜尋 | Submitted → In review → Searchable |
| done.toMySpace / toSearch | 到我的空間查看／回到搜尋 | View in My Space / Back to search |
| nav.back / next | 上一步／下一步 | Back / Next |

---

## 9. Review

| Key | zh-TW | en |
| --- | --- | --- |
| review.title | 審核投稿 | Review submissions |
| review.note | 學生投稿在核准前不會出現在搜尋結果。審核人員身分為模擬。 | Student submissions stay out of search until approved. The reviewer identity is simulated. |
| review.tab.pending / approved / rejected / reports | 待審核 {n}／已核准／已退回／檢舉 | Pending {n} / Approved / Returned / Reports |
| review.queue | 待審核投稿 | Pending submissions |
| review.preview | 內容預覽 | Content preview |
| review.attestSummary | 投稿者聲明：原創、無考題與個資、了解審核規則，{n} 項皆已勾選。 | Contributor statements: original, no exams or personal data, understands review rules. All {n} ticked. |
| review.meta | 描述資料 | Details |
| review.meta.field / student / ai | 欄位／學生確認的值／系統建議 | Field / Confirmed by student / System suggestion |
| review.meta.licenseAi | 不提供：由學生決定 | None: the student decides |
| review.meta.none | 無（學生填寫） | None (student entered) |
| review.similar | 相似內容檢查 | Similarity check |
| review.similar.passage / where / score / verdict | 最相似的段落／位置／相似度／判斷 | Most similar passage / Location / Similarity / Verdict |
| review.similar.placeholder | 語意模型尚未就緒，目前依重要字詞的重疊程度比較（TF-IDF）。分數達 0.92 會提醒你檢查，是否重複由你判斷。 | The meaning model is unavailable here, so the score compares distinctive words in common (TF-IDF). A score of 0.92 or more flags a possible duplicate for you to check. |
| review.similar.notRun | 這份示範投稿是預先放入的，沒有執行相似內容檢查。 | This demo submission was preloaded, so no similarity check was run. |
| review.queue.topSim | 最高相似 {score}（示意） | Top similarity {score} (illustrative) |
| review.checklist | 審核清單 | Review checklist |
| review.check.1 | 描述資料正確，系統建議已核對 | Details are correct; system suggestions checked |
| review.check.2 | 授權與內容相符 | License matches the content |
| review.check.3 | 看起來是投稿者自己的作品 | Appears to be the contributor's own work |
| review.check.4 | 沒有考題、答案或作業解答 | No exam questions, answers or assignment solutions |
| review.check.5 | 沒有個人資料 | No personal data |
| review.check.6 | 第三方圖片或引文已移除或有授權 | Third-party images or quotes removed or licensed |
| review.reject | 退回 | Return |
| review.rejectReason | 退回原因 | Reason for returning |
| review.reasons | 可能含考題或解答／大量複製他人內容／含個人資料／描述資料需要修正／其他 | May contain exam questions or answers / Copies others' work substantially / Contains personal data / Details need correcting / Other |
| review.approveNote | 核准後會立即加入索引，可被搜尋 | Approving adds it to the index immediately, so it becomes searchable |
| review.approve | 核准並加入索引 | Approve and index |
| review.checklistCount | 已完成 {done} / 6 項 | {done} of 6 checked |
| review.toast.approved | 已核准並加入索引 | Approved and indexed |
| review.toast.returned | 已退回，投稿者會在「我的空間」看到原因 | Returned. The contributor sees the reason in My Space. |
| review.empty | 目前沒有待審核的投稿。 | No submissions are waiting for review. |
| review.desktopOnly | 請在電腦上審核 | Review on a computer |

---

## 10. My Space

| Key | zh-TW | en |
| --- | --- | --- |
| me.title | 我的空間 | My Space |
| me.collections | 收藏 | Collections |
| me.newCollection | 新增收藏 | New collection |
| me.history | 搜尋紀錄 | Search history |
| me.submissions | 我的投稿 | My submissions |
| me.localNote | 把想再讀的段落放進收藏，之後就能回到原來的頁面。收藏只存在這個瀏覽器（示範）。 | Save a passage in a collection to return to its page later. Collections stay in this browser (demo). |
| me.due | 到期日 {date} | Due {date} |
| me.overdue | 已過期 | Overdue |
| me.items | {n} 個項目 | {n} items |
| me.private | 只有你看得到 | Only you can see this |
| me.edit / changeDue | 編輯／變更到期日 | Edit / Change due date |
| me.todo | 待辦 | To-do |
| me.addTodo | 新增待辦 | Add a to-do |
| me.saved | 收藏的段落 | Saved passages |
| me.addNote | 加上筆記 | Add a note |
| me.remove | 從收藏移除 | Remove from collection |
| me.sub.status | 已送出／審核中／可被搜尋／已退回 | Submitted / In review / Searchable / Returned |
| me.sub.withdraw | 撤回投稿 | Withdraw submission |
| me.recent | 最近的搜尋 | Recent searches |
| me.empty | 從搜尋結果按「儲存」，把段落收進這裡。 | Press "Save" on a search result to collect passages here. |
| me.emptyAction | 前往搜尋 | Go to search |
| me.collectionEmpty | 這個收藏還沒有段落。從搜尋結果加入。 | This collection is empty. Add passages from search results. |

Seeded collections (P-CHEN, demo reset):
- 期末專題：照片前處理 / Final project: preparing the photos (due 2027-01-11; to-do list).
- 統計學(一) 複習 / Statistics I review.
- 會計：調整分錄 / Accounting: adjusting entries.

---

## 11. Insights (coverage)

| Key | zh-TW | en |
| --- | --- | --- |
| cov.title | 哪些主題有教材？ | Which topics have materials? |
| cov.lead | 每一格顯示一門課有幾份教材談到這個主題。沿著同一列看，就能比較不同課程。 | Each cell counts materials about one topic in one course. Read across a row to compare courses. |
| cov.banner | 依示範資料計算。這張表只呈現教材分布，不代表教學品質或行政效率。課程與概念的對應由作者依課名整理，尚未核對課綱。 | Calculated from demo data. The table shows how materials are distributed; it says nothing about teaching quality or administrative efficiency. Course–concept links were compiled by the author from course names and have not been checked against syllabi. |
| cov.filter.unit / sem / access | 系所／學期／存取 | Department / Semester / Access |
| cov.legend.1 / 2 / 3 | 1 份／2 份／3 份以上 | 1 / 2 / 3 or more |
| cov.legend.zero | 0：有對應但沒有資源 | 0: linked but no resources |
| cov.legend.found | 教材中出現，未列入課程對應 | Found in course materials; not in the course map |
| cov.legend.none | —：未對應 | —: not linked |
| cov.permissionNote | 依你的權限計算：修課限定的資源不計入。 | Counted with your permissions: course-restricted resources are not included. |
| cov.hiddenInCourse | 另有 {n} 份修課限定資源，不計入 | {n} course-restricted resource(s) not counted |
| cov.filter.scope | 範圍：全校示範資料 | Scope: all demo data |
| cov.gaps.concepts | 有對應但沒有資源的概念 | Linked concepts with no resources |
| cov.gaps.courses | 尚無示範資源的課程 | Courses with no demo resources |
| cov.pending | {course}；{n} 份學生筆記待審核 | {course}; {n} student note pending review |
| cov.table.dataImage | 資料、影像與統計（跨學院） | Data, images and statistics (across colleges) |
| cov.table.devices | 半導體元件 | Semiconductor devices |
| cov.desktopOnly | 請在電腦上查看完整表格 | View the full table on a computer |

---

## 12. Settings

| Key | zh-TW | en |
| --- | --- | --- |
| set.title | 設定 | Settings |
| set.sections | 語言／示範身分／語意搜尋／AI 說明／資料與隱私／無障礙 | Language / Demo persona / Semantic search / AI explanations / Data and privacy / Accessibility |
| translation.label | AI 學術內容翻譯（預先產生的示範譯文） | AI academic content translation (pre-generated demo translations) |
| translation.short | AI 譯文 | AI translation |
| translation.badge | AI 譯文（預先產生） | AI translation (pre-generated) |
| translation.original | 僅有原文 | Original only |
| translation.hint | 切換教材內容的原文與譯文：中文教材譯成英文、英文教材譯成中文，跟著介面語言。譯文是事先用 AI 產生並存在資料集中的示範，不是即時翻譯，可能有誤；來源摘錄和引用一律保留原文。 | Switch course material between the original and a translation: Chinese material into English and English material into Chinese, following the interface language. Translations were generated with AI in advance and stored with the demo data, not translated live, and may contain errors; source excerpts and citations always keep the original. |
| set.lang.ui | 介面語言 | Interface language |
| set.lang.uiHint | 所有頁面、按鈕與提示都會切換。 | Every page, button and hint switches. |
| set.lang.results | 結果語言偏好 | Preferred result language |
| set.lang.resultsHint | 跨語言符合的結果仍會顯示。 | Cross-language matches still appear. |
| set.lang.any | 不限 | Any |
| set.persona.hint | 切換身分會改變你能看到的資源與可用的功能。這些身分皆為虛構。 | Switching persona changes which resources and features you can use. All personas are fictional. |
| set.reset | 重設示範資料 | Reset demo data |
| set.resetHint | 清除投稿、收藏與搜尋紀錄，回到示範的初始狀態。 | Clears submissions, collections and search history, returning the demo to its starting state. |
| set.resetConfirm | 確定要重設？投稿、收藏與搜尋紀錄都會清除。 | Reset? Submissions, collections and search history will be cleared. |
| set.sem.hint | 語意搜尋會比對問題和教材的意思。多語言模型在瀏覽器裡執行，問題留在你的裝置上。 | Search by meaning compares your question with the ideas in a passage. The multilingual model runs in this browser, so your query stays on your device. |
| set.sem.ready | 已就緒：multilingual-e5-small | Ready: multilingual-e5-small |
| set.sem.size | 約 135 MB，已下載並快取在這個瀏覽器 | About 135 MB, downloaded and cached in this browser |
| set.sem.loading | 下載中 {pct}% | Downloading {pct}% |
| set.sem.failed | 無法載入語意模型。搜尋改用關鍵字＋概念。 | The semantic model could not load. Search uses keyword + concepts. |
| set.sem.retry / clear | 重新下載／清除快取 | Download again / Clear cache |
| set.sem.lexicalOnly | 只用關鍵字＋概念 | Use keyword + concepts only |
| set.sem.lexicalHint | 開啟後只比對字詞和已知概念，不用下載模型。找不到時，試試較短的關鍵字。 | Turn this on to match words and known topics without a model download. Try fewer words if nothing matches. |
| set.ai.title | 以 AI 解釋來源 | Explain sources with AI |
| set.ai.hint | 用大型語言模型根據搜尋到的來源寫出說明。 | Uses a large language model to write explanations from the sources found. |
| set.ai.off | 此示範版本未啟用。來源摘錄只擷取原文，不需要外部 AI 服務。 | Not enabled in this demo. Source excerpts quote the original text and need no outside AI service. |
| set.data.hint | 收藏、搜尋紀錄與投稿都只存在這個瀏覽器。示範不使用分析或追蹤工具。 | Collections, search history and submissions stay in this browser. The demo uses no analytics or tracking. |
| set.data.history / collections | 清除搜尋紀錄／清除收藏 | Clear search history / Clear collections |
| set.a11y.motion | 減少動態效果 | Reduce motion |
| set.a11y.size | 文字大小：標準／大 | Text size: Standard / Large |

---

## 13. About this demo

| Key | zh-TW | en |
| --- | --- | --- |
| about.title | 關於此示範 | About this demo |
| about.lead | 大葉知識導航是學生參加大葉大學與 D∞ 學院 AI 智慧校園創新應用競賽的原型。它示範學生如何用概念搜尋全校的課程教材、直接打開在正確的頁面，以及如何把自己的筆記分享出去、經過審核後留在學校。它不是大葉大學的官方服務。 | DYU Knowledge Navigator is a student prototype for the Da-Yeh University × D∞ Academy "My AI Smart Campus Innovative Application Competition". It shows how students could search course materials across the university by concept, open them at the right page, and share their own notes so that, after review, the knowledge stays at DYU. It is not an official Da-Yeh University service. |
| about.amber | 看到琥珀色標示的內容，就是合成或模擬的示範資料。 | Anything marked in amber is synthetic or simulated demo data. |
| about.table | 哪些是真的，哪些是模擬的 | What is real and what is simulated |
| about.col.feature / status / how | 功能／狀態／說明 | Feature / Status / How it works |
| about.status.real / sim / off | 真實運作／模擬／未啟用 | Real / Simulated / Not enabled |
| about.how | 搜尋怎麼運作 | How search works |
| about.sources | 資料來源與授權 | Data sources and licenses |
| about.sources.units | 學院、系所與課程名稱：大葉大學學術單位總覽、教育部大學選才 ColleGo，每筆都附查閱日期。 | College, department and course names: DYU's overview of academic units and the Ministry of Education's ColleGo, each with the date it was checked. |
| about.sources.materials | 教材：作者撰寫的合成示範內容與原創筆記，授權依各資源標示（CC BY 4.0 或 CC BY-NC 4.0）。沒有收錄任何教師的真實教材，也沒有收錄教科書內文。 | Materials: synthetic demo content and original notes written by the author, under the license each resource shows (CC BY 4.0 or CC BY-NC 4.0). No real lecturer material and no textbook text is included. |
| about.sources.openstax | OpenStax 教科書只提供連結與作者撰寫的簡介，因為 OpenStax 不允許未經許可把它的書匯入生成式 AI 產品；商業教科書只有書目紀錄。 | OpenStax textbooks appear only as a link with a description written by the author, because OpenStax does not allow its books to be ingested into generative AI offerings without permission. Commercial textbooks have a bibliographic record only. |
| about.sources.people | 授課教師與學生身分皆為虛構；合成教材不代表任何教師的實際授課內容。 | Instructors and students are fictional. Synthetic materials do not represent any instructor's actual teaching. |
| about.privacy | 隱私 | Privacy |
| about.privacy.body | 沒有帳號、分析或追蹤工具。搜尋、收藏與投稿都只存在你的瀏覽器，可在設定中清除。字型由 Google Fonts 載入；語意模型在第一次使用時由 Hugging Face 下載，執行元件隨網站一起提供。查詢內容不會送出。 | No accounts, analytics or tracking. Searches, collections and submissions stay in your browser and can be cleared in Settings. Fonts load from Google Fonts; the semantic model downloads from Hugging Face on first use, and its runtime is served with the site. Your queries are never sent. |
| about.participant | 參賽者 | Participant |
| about.participant.body | Izzudin Priyambodo，大葉大學電機工程學系（個人參賽） | Izzudin Priyambodo, Department of Electrical Engineering, Da-Yeh University (individual entry) |
| bridge.title | 先修與後續：在大葉哪裡學 | Before and after: where DYU teaches it |
| bridge.before | 開始之前先懂 | Know this first |
| bridge.after | 學完可以接著學 | Where it leads next |
| bridge.needFor | 是「{c}」的先備 | needed for "{c}" |
| bridge.buildsOn | 建立在「{c}」之上 | builds on "{c}" |
| bridge.taughtIn | 開課： | Taught in: |
| bridge.read | 先讀： | Read first: |
| bridge.none | 示範資料沒有為這門課的概念標出先修或後續關係。 | The demo data marks no prerequisites or follow-ons for this course's concepts. |
| bridge.note | 先修關係由作者整理（概念地圖），開課資料依課名對應，尚未經教師或課綱確認。 | Prerequisites come from the author-curated Concept Atlas, matched to courses by name; not yet confirmed by teachers or syllabi. |
| ready.title | 上課前準備度檢查 | Readiness check |
| ready.lead | 這門課預設你懂下面這些觀念（依學習順序，包含它們的前一步）。勾出已經會的，其餘會排成你的閱讀路徑。 | This course assumes the concepts below, in learning order and including the steps before them. Tick the ones you know; the rest become your reading path. |
| ready.assumes | 先修觀念：已會 {n} / {total} | Assumed concepts: {n} of {total} known |
| ready.know | 我會「{c}」 | I know "{c}" |
| ready.path | 你的閱讀路徑 | Your reading path |
| ready.done | 你把這門課的先修觀念都標成會了。 | You marked every assumed concept as known. |
| ready.noRead | 目前沒有你可以開啟的示範教材。 | No demo material you can open yet. |
| ready.ask | 用 AI 語意搜尋問「{c}」 | Ask AI semantic search about "{c}" |
| ready.note | 勾選是你自己的判斷，只存在這個瀏覽器。先修關係由作者整理（示範），尚未經教師確認。 | Your ticks are self-reported and stay in this browser. Prerequisites were curated by the author (demo) and have not been confirmed by teachers. |
| curr.title | 課程洞察 | Curriculum insights |
| curr.lead | 把示範的課程–概念對應和先修關係放在一起看：哪些概念在不同系所重複出現，哪些課預設的先修在自己系所的課程中找不到對應。 | The demo course–concept map and prerequisite links, read together: which concepts recur across departments, and which courses assume a prerequisite that no course in their own department is mapped to. |
| curr.banner | 依示範資料計算，不是大葉的課程事實。課程與概念的對應由作者依課名整理，未核對課綱；「未對應」不代表沒教，可能在其他課、通識或修課規定中涵蓋。每一項都需要系所確認。 | Computed from demo data; these are not facts about DYU's curriculum. The course–concept map was curated by the author from course titles, without checking syllabi. "Not mapped" does not mean "not taught": a topic may be covered in another course, general education or programme rules. Every item needs a department to check it. |
| curr.gaps.title | 可能的先修落差（{n}） | Possible prerequisite gaps ({n}) |
| curr.gaps.lead | 這些課預設的先修概念，在同系所的示範對應中沒有出現。 | Concepts these courses assume that do not appear in their own department's demo mapping. |
| curr.check | 待系所確認 | To be checked |
| curr.gaps.assume | 預設學生懂 | assume students know |
| curr.gaps.elsewhere | 示範對應中在這裡教： | In the demo mapping, taught in: |
| curr.gaps.nowhere | 示範對應中沒有任何課程標出這個概念。 | No course in the demo mapping is linked to this concept. |
| curr.gaps.path | 看學生的準備度檢查：{c} | See the student readiness check: {c} |
| curr.ov.title | 可能的跨系重複（{n}） | Possible overlaps across departments ({n}) |
| curr.ov.lead | 同一個概念出現在不同系所的課程中，可能值得協調教學或共用教材。 | The same concept appears in courses of different departments; teaching or shared material may be worth coordinating. |
| curr.ov.count | {c} 門課，{u} 個系所，{r} 份你可開啟的教材 | {c} courses, {u} departments, {r} items you can open |
| curr.method | 方法：課程–概念對應（course_concepts.json）加上已採用的先修關係（concept_edges.json），在瀏覽器中計算。 | Method: the course–concept map (course_concepts.json) and accepted prerequisite links (concept_edges.json), computed in the browser. |
| curr.atlas | 打開知識地圖 | Open the Knowledge Atlas |
| curr.coverage | 教材覆蓋表（協調人員） | Material coverage table (coordinators) |
| companion.try | 在學習平台中的樣子（模擬） | See it inside a learning platform (simulated) |
| companion.title | 在課程頁旁邊的知識導航 | Navigator beside the course page |
| companion.lead | 學生不必離開課程頁：右側面板依這門課的概念，顯示先修在大葉哪裡教、學長姐留下的教材，以及跨課程搜尋。 | Students stay on their course page: the side panel shows where DYU teaches the course's prerequisites, what earlier cohorts shared, and cross-course search. |
| companion.sim | 模擬畫面：左側是一般學習平台課程頁的示意，不是 TronClass 的實際畫面，也沒有任何串接。右側面板的內容是真的，依目前身分的權限顯示。 | Simulated view: the left side is a generic learning-platform course page, not a real TronClass screen, and nothing is connected. The panel on the right is real and follows the current persona's permissions. |
| companion.lms | 學習平台課程頁（示意） | Learning-platform course page (placeholder) |
| companion.lmsNote | 課程內容由學習平台管理，這裡只用灰色區塊表示。 | Course content stays in the learning platform; grey blocks stand in for it here. |
| companion.week | 第 {n} 週 | Week {n} |
| companion.panel | 大葉知識導航 | DYU Knowledge Navigator |
| companion.ask | 用自己的話問，搜尋全校教材 | Ask in your own words across DYU |
| companion.bridge | 這門課的先修與後續 | Before and after this course |
| companion.cohort | 這門課過去分享的教材 | Shared in this course before |
| companion.share | 分享到知識導航 | Share to Navigator |
| companion.open | 開啟完整課程頁 | Open the full course page |
| about.tc.demo | 看看嵌入學習平台的樣子（模擬） | See how it would sit inside a learning platform (simulated) |
| about.tc.title | 與 TronClass 的分工 | How this fits with TronClass |
| about.tc.lead | TronClass 是大葉的數位學習平台，支援每門課的教學與學習活動。知識導航不取代它，而是與它互補：負責跨課程的知識發現與保存。 | TronClass is DYU's learning platform and supports teaching and learning in each course. Navigator does not replace it; it complements it with cross-course knowledge discovery and preservation. |
| about.tc.col.aspect | 面向 | Aspect |
| about.tc.col.tc | TronClass | TronClass |
| about.tc.col.nav | 知識導航 | Navigator |
| about.tc.row.1.a | 主要焦點 | Main focus |
| about.tc.row.1.tc | 每門課的教學與學習活動 | Teaching and learning activities in each course |
| about.tc.row.1.nav | 跨課程找到教材，並把它保存下來 | Finding material across courses and keeping it |
| about.tc.row.2.a | 組織方式 | Organised by |
| about.tc.row.2.tc | 以課程為主 | Mainly by course |
| about.tc.row.2.nav | 以概念連結不同課程與學期 | Concepts that link courses and semesters |
| about.tc.row.3.a | 可見範圍 | Who can see it |
| about.tc.row.3.tc | 依課程與學校設定 | Set per course and by the university |
| about.tc.row.3.nav | 依每份教材的授權與可見範圍 | Each item's licence and access level |
| about.tc.row.4.a | 授權與審核 | Licence and review |
| about.tc.row.4.tc | 依學校設定 | Set by the university |
| about.tc.row.4.nav | 投稿者選授權，審核者核准 | The contributor picks a licence; a reviewer approves |
| about.tc.row.5.a | AI 的角色 | Role of AI |
| about.tc.row.5.tc | 課程內 AI 功能，例如問答、出題與字幕（依廠商公開資料） | In-course AI features such as Q&A, quizzes and subtitles (as the vendor advertises) |
| about.tc.row.5.nav | 跨課程語意搜尋與標籤建議；只引用原文，不生成答案 | Cross-course semantic search and tag suggestions; quotes sources, never generates answers |
| about.tc.bridge | 銜接方式（提案，尚未串接）：老師在 TronClass 勾選「允許跨課程分享」，知識導航只建立索引、概念標籤與授權紀錄，並連回 TronClass 原檔，不複製檔案。正式串接需要學校資訊單位與廠商同意；示範中的 LMS 連線是模擬的。 | How they would connect (a proposal, not built): a teacher ticks "allow sharing beyond this course" in TronClass; Navigator records only an index, concept tags and the licence, and links back to the original file without copying it. A real connection needs DYU's IT office and the vendor; the LMS connection in this demo is simulated. |
| about.tc.owner | 建議由圖書館管理授權紀錄與下架流程，教務處維護概念地圖。兩個單位都尚未接洽。 | Proposed owners: the library for licence records and takedowns, Academic Affairs for the concept map. Neither office has been contacted. |
| about.tc.note | TronClass 的功能依廠商公開資料整理；大葉實際啟用哪些功能未經查證。 | TronClass features are taken from the vendor's public material; which of them DYU has enabled is unverified. |
| about.enforcement | 這個原型的權限規則在你的瀏覽器內執行：所有示範資料（包括「修課限定」與「校內」的合成替代品）都會下載到瀏覽器，所以它不是安全邊界。正式的校園部署必須在伺服器端套用權限，讓沒有權限的內容根本不會傳到瀏覽器。 | In this prototype, permission rules run in your browser: all demo data, including the synthetic "Course restricted" and "DYU internal" stand-ins, is downloaded to it, so this is not a security boundary. A real campus deployment must enforce permissions on a server, so that text a user may not read never reaches their browser. |
| error.title | 這個頁面發生錯誤 | Something went wrong on this page |
| error.body | 頁面沒有正確顯示。你的收藏與投稿仍存在這個瀏覽器，可以重新整理，或回到首頁繼續。 | This page could not be shown. Your collections and submissions are still in this browser. Reload the page, or go back to the home page. |
| error.reload | 重新整理 | Reload |
| error.home | 回到首頁 | Go to the home page |
| error.detail | 錯誤訊息 | Error message |

**Real or simulated table** (11 rows; keep the order):

| Feature (zh / en) | Status | How it works (zh / en) |
| --- | --- | --- |
| 多語言語意搜尋 / Multilingual semantic search | Real | 瀏覽器內的 multilingual-e5-small 模型，查詢不會離開你的裝置 / The multilingual-e5-small model in your browser; queries never leave your device |
| 關鍵字搜尋、概念擴充與融合排序 / Keyword search, concept expansion and rank fusion | Real | BM25 加上中英概念詞表，結果以融合排序合併 / BM25 plus the bilingual concept glossary, merged by rank fusion |
| 「理解為」與「為何符合」 / "Understood as" and "Why it matched" | Real | 依規則與計算結果顯示，不是 AI 生成的文字 / Shown from rules and scores, not AI-generated text |
| 來源摘錄 / Source excerpts | Real | 只擷取原文句子，並標示來源與頁碼 / Quotes original sentences only, with source and page |
| 投稿的文字擷取、概念建議與相似內容檢查 / Text extraction, concept suggestions and similarity check for submissions | Real | 在瀏覽器內完成，檔案不會上傳；概念建議來自中英概念詞表，語意模型就緒時也依語意建議概念，並檢查重複 / Done in the browser; files are not uploaded. Suggestions come from the bilingual concept glossary and, when the semantic model is ready, also by meaning; the duplicate check uses the same model |
| AI 推論的概念關聯 / AI-inferred concept relations | Not enabled | 已設計，但示範資料中沒有；畫面上的概念關聯都由作者整理 / Designed, but not in the demo data; every concept relation shown was curated by the author |
| 登入、角色與身分 / Sign-in, roles and identity | Simulated | 以虛構身分切換，不連接學校帳號 / Switch between fictional personas; no university accounts |
| 教學平台串接與教師分享 / LMS connection and instructor sharing | Simulated | 以「模擬串接」標示，沒有連接任何學校系統 / Labeled "simulated connection"; not connected to any DYU system |
| 申請閱讀與通知 / Access requests and notifications | Simulated | 只顯示流程，不會送出任何申請 / Shows the flow only; nothing is sent |
| 資料保存 / Data storage | Simulated | 收藏與投稿只存在這個瀏覽器，可在設定中清除 / Collections and submissions stay in this browser and can be cleared in Settings |
| AI 生成的說明 / AI-written explanations | Not enabled | 競賽版本未啟用，不使用外部 AI 服務 / Not enabled in the competition version; no outside AI services are used |

The permission rule (applied before retrieval, in the browser for this demo) is explained in the 搜尋怎麼運作 / How search works section, using `state.permissionNote`.


---

## 14. Phone-only strings (artboards MobileHome, MobileSearch, MobileViewer, MobileContribute)

| Key | zh-TW | en |
| --- | --- | --- |
| search.placeholderShort | 用自己的話問問題 | Ask in your own words |
| mode.hybridShort | 混合檢索 | Hybrid |
| mode.hybridReadyShort | 混合檢索已就緒，中英文皆可 | Hybrid search ready. Chinese or English. |
| evidence.noteShort | {n} 句，非 AI 生成 | {n} sentences, not AI-generated |
| evidence.expandAll | 展開全部摘錄 | Show all excerpts |
| viewer.touchHint | 左右滑動換頁，雙指縮放 | Swipe to change slides; pinch to zoom |
| viewer.sheet.title | 資訊與授權 | Info and license |
| viewer.sheet.more | 上滑查看全部 | Swipe up for more |
| suggest.leadShort | 以下建議由概念詞表比對產生；語意搜尋啟用時，也會依語意建議。請確認或修改。授權在第 5 步由你決定。 | These suggestions come from the concept glossary and, when semantic search is on, from the semantic model: confirm or change them. You choose the license in step 5. |
| suggest.meaning | 依語意：第 {p} 頁相似度 {score} | By meaning: page {p}, similarity {score} |
| suggest.meaning.note | 標示「依語意」的建議來自語意搜尋模型：文中不必出現詞表用語，但可能有誤，請逐一確認。 | Suggestions marked "by meaning" come from the semantic search model: they don't need the glossary's words, but they can be wrong, so check each one. |
| suggest.meaning.busy | 正在用語意模型比對內容與概念… | Comparing the content with the concepts by meaning… |
| suggest.meaning.none | 語意模型沒有找到夠接近的概念。 | The semantic model found no concept close enough. |
| suggest.meaning.loading | 語意模型載入中，完成後會加上依語意的建議。 | The semantic model is loading; suggestions by meaning will be added when it is ready. |
| suggest.meaning.failed | 語意模型無法載入，只顯示詞表比對的建議。 | The semantic model could not load, so only glossary suggestions are shown. |
| suggest.meaning.off | 啟用語意搜尋後，也會依內容的意思建議概念（文中不必出現詞表用語）。 | With semantic search on, concepts are also suggested by meaning, even when the glossary's words don't appear. |
| review.meta.byGlossary | 詞表：{concepts} | Glossary: {concepts} |
| review.meta.byMeaning | 依語意：{concepts} | By meaning: {concepts} |
| suggest.accept | 接受{concept} | Accept {concept} |
| suggest.reject | 移除 | Remove |

---

## 15. Accessibility labels (not visible)

| Key | zh-TW | en |
| --- | --- | --- |
| a11y.skip | 跳到主要內容 | Skip to main content |
| a11y.results | 搜尋結果 | Search results |
| a11y.resultPos | 第 {i} 筆，共 {n} 筆 | Result {i} of {n} |
| a11y.meter | 語意相近程度：{n} / 4 | Meaning similarity: {n} of 4 |
| a11y.highlight | 符合的文字 | Matching text |
| a11y.graph | {concept} 的概念關係圖。以下列表提供相同資訊。 | Concept relations for {concept}. The list below gives the same information. |
| a11y.edge.curated | {from} 是 {to} 的先備概念（人工整理） | {from} is a prerequisite of {to} (curated) |
| a11y.edge.ai | {from} 與 {to} 可能相關（AI 推論，待確認） | {from} may be related to {to} (AI-inferred, unconfirmed) |
| a11y.slideCanvas | 投影片 {n}：{title} | Slide {n}: {title} |
| a11y.close | 關閉 | Close |
| a11y.menu | 開啟選單 | Open menu |
| a11y.newTab | （在新分頁開啟） | (opens in a new tab) |

---

## Build additions (D-71)

Strings the build needed that the Phase 4 tables did not have. Same voice rules as §1.

| Key | zh-TW | en |
| --- | --- | --- |
| viewer.cite.format (citation built from the record; slide or page in {ref}) | {person}。〈{title}〉，{ref}。{course}（{semester}，示範資料）。大葉知識導航。{license}。 | {person}. "{title}" [{titleEn}], {ref}. {course} ({semester}, demo data). DYU Knowledge Navigator. {license}. |
| viewer.cite.ref.slide | 投影片 {n} | slide {n} |
| viewer.cite.ref.page | 第 {n} 頁 | p. {n} |
| viewer.cite.copied | 已複製引用 | Citation copied |
| viewer.count.slide | 投影片 {n} 張 | {n} slides |
| viewer.count.page | 共 {n} 頁 | {n} pages |
| viewer.internalOnly | 此資源僅限大葉成員閱讀（示範）。登入後可能看得到（模擬）。 | Only DYU members can read this resource (demo). Signing in may show it (simulated). |
| viewer.field.course | 課程 | Course |
| viewer.field.unit | 系所 | Department |
| viewer.field.semester | 學期 | Semester |
| viewer.field.person | 作者 | Author |
| viewer.field.type | 類型 | Type |
| viewer.field.lang | 語言 | Language |
| viewer.field.license | 授權 | License |
| viewer.field.access | 存取 | Access |
| viewer.field.source | 來源 | Source |
| viewer.field.aiUse | 可送外部 AI | May go to outside AI |
| viewer.field.ingest | 可建立索引 | May be indexed |
| viewer.yes / no | 是／否 | Yes / No |
| viewer.related.none | 還沒有共用概念的其他資源。 | No other resources share a concept yet. |
| viewer.related.shared | 共用概念：{concepts} | Shared concepts: {concepts} |
| viewer.matches.none | 這份文件沒有符合「{q}」的段落。 | No passage in this document matches "{q}". |
| viewer.find.count | {n} 處 | {n} found |
| viewer.notFound | 找不到這份資源。 | This resource could not be found. |
| type.slides.unit / page.unit | 投影片／頁 | Slides / Pages |
| results.passageMore | 顯示另外 {n} 段 | Show {n} more passages |
| evidence.noteOne | 擷取自 1 份來源的原文，非 AI 生成 | Quoted from 1 source, not AI-generated |
| evidence.noteLangOne | 擷取自 1 份來源的中文原文，非 AI 生成 | Quoted in Chinese from 1 source, not AI-generated |
| sem.consent.title | 用日常說法搜尋：要啟用語意搜尋嗎？ | Search in everyday words: turn on semantic search? |
| sem.consent.body | 語意搜尋會比較問題和教材的意思，換個說法也有機會找到資料。模型約 135 MB，下載一次後存在這個瀏覽器，載入後分頁約需 1 GB 記憶體。問題留在你的裝置上。也可以不下載，直接用關鍵字和概念搜尋。 | Search by meaning can help when your words differ from the material. The model downloads once (about 135 MB) and stays in this browser. The tab needs about 1 GB of memory when loaded. Queries stay on your device. You can skip the download and search with keywords and concepts. |
| sem.consent.accept | 下載並啟用（約 135 MB） | Download and turn on (about 135 MB) |
| sem.consent.later | 先不要 | Not now |
| mode.preparing | 語意模型載入中 | Loading the semantic model |
| set.sem.preparing | 載入中（已在這個瀏覽器） | Loading (already in this browser) |
| set.sem.notEnabled | 尚未啟用。啟用後會下載約 135 MB。 | Not turned on. Turning it on downloads about 135 MB. |
| set.sem.enable | 啟用語意搜尋 | Turn on semantic search |
| action.saved | 已儲存 | Saved |
| license.allRights (license badge for ALL-RIGHTS-RESERVED) | 保留所有權利 | All rights reserved |
| explore.source | 名稱：大葉大學學術單位總覽（{date} 查閱） | Name: DYU overview of academic units (checked {date}) |
| explore.other | 其他（院外單位） | Other units (outside colleges) |
| explore.count | {n} 個單位 | {n} units |
| explore.zhOnly | 校方總覽僅列中文名稱。 | The directory lists only the Chinese name. |
| course.sourceSyllabus | 課名：大葉大學課程大綱（{semester}，{host}） | Course name: DYU syllabus ({semester}, {host}) |
| course.resourcesCount | {n} 份 | {n} |
| course.conceptRow | {n} 份資源 | {n} resources |
| course.rel.basis.numbered_series | 官方課程清單中的編號系列 | Numbered series in the official course list |
| course.rel.basis.year_order | 官方課程地圖的年級順序（非先修規定） | Year order in the official course map (not a stated prerequisite) |
| course.rel.none | 還沒有可顯示的課程關係。 | No course relations to show yet. |
| concept.notFound | 找不到這個概念。 | This concept could not be found. |
| course.notFound | 找不到這門課程。 | This course could not be found. |
| concept.symbols | 符號 | Symbols |
| graph.more | 另外 {n} 個 | {n} more |
| graph.related | 相關 | Related |
| graph.aiNone | 關聯由作者整理，並非 AI 推測。 | The author selected these connections. None were inferred by AI. |
| path.empty | 這個概念沒有先備概念。 | This concept has no prerequisites. |
| path.here | 你在這裡 | You are here |
| domain.semiconductor_devices | 半導體元件 | Semiconductor devices |
| domain.thin_film_process | 薄膜製程 | Thin-film processes |
| domain.accounting | 會計 | Accounting |
| domain.image_processing | 影像處理 | Image processing |
| domain.data | 資料分析 | Data analysis |
| domain.design | 設計 | Design |
| domain.mathematics | 數學 | Mathematics |
| domain.ai | 人工智慧 | Artificial intelligence |
| wiz.step.1–6 | 上傳／擷取內容／建議標籤／確認資訊／授權與分享／檢查並送出 | Upload / Extract / Suggested tags / Confirm details / License and sharing / Check and submit |
| wiz.confirmContinue | 確認並繼續 | Confirm and continue |
| wiz.submit | 送出審核 | Submit for review |
| wiz.needConcept | 請至少保留一個概念，並選擇課程 | Keep at least one concept and choose a course |
| wiz.needTitle | 請填寫標題並選擇學期 | Enter a title and choose a semester |
| wiz.needLicense | 請選擇授權 | Choose a license |
| wiz.extracting | 正在擷取文字… | Extracting the text… |
| wiz.summary | 投稿摘要 | Submission summary |
| wiz.noFile | 請先選擇檔案 | Choose a file first |
| dup.title | 相似內容檢查 | Similar content check |
| dup.flag | 疑似重複 | Possible duplicate |
| dup.ok | 不同 | Different |
| dup.none | 沒有相似度 0.92 以上的段落。 | No passage is 0.92 similar or more. |
| dup.semantic | 依語意向量計算（multilingual-e5-small）。0.97 以上才標示為疑似重複（同主題的不同筆記約 0.91–0.93）；最後由審核人員判斷。 | Computed with semantic vectors (multilingual-e5-small). 0.97 or more is flagged as a possible duplicate (different notes on the same topic score about 0.91–0.93); the reviewer decides. |
| flag.exam | 含考題關鍵字：{words} | Contains exam keywords: {words} |
| flag.none | 沒有偵測到考題關鍵字 | No exam keywords found |
| review.notReviewer | 只有審核人員可以使用這個頁面。請在設定切換成「審核人員（虛構）」。 | Only reviewers can use this page. Switch to "Reviewer (fictional)" in Settings. |
| review.status.pending / approved / rejected | 待審核／已核准／已退回 | Pending / Approved / Returned |
| review.attest.ok | 投稿者已勾選 3 項聲明 | The contributor ticked all 3 statements |
| review.reasonRequired | 退回時請選擇原因 | Choose a reason to return it |
| set.resetDone | 已重設示範資料 | Demo data reset |
| suggest.langPct | 中文字 {pct}% | Chinese characters {pct}% |
| home.statsFmt (computed from the data; replaces the fixed home.stats) | {r} 份資源，{c} 門課程，{s} 個學期 | {r} resources, {c} courses, {s} semesters |
| home.collegeRow | {u} 個單位・{c} 門課有示範資源 | {u} units · {c} courses with demo resources |
| understand.removed | 已移除：{names} | Removed: {names} |
| understand.restore | 還原 | Restore |
| me.seed.final | 期末專題：照片前處理 | Final project: preparing the photos |
| me.seed.stats | 統計學(一) 複習 | Statistics I review |
| me.seed.acct | 會計：調整分錄 | Accounting: adjusting entries |
| me.seed.todo.1–3 | 讀完直方圖等化的投影片／用 Python 跑一次直方圖等化／比較 RGB 與 HSV 等化的結果 | Read the histogram-equalization slides / Run histogram equalization once in Python / Compare equalizing RGB and HSV |
| me.noteSave | 儲存筆記 | Save note |
| me.historyEmpty | 還沒有搜尋紀錄。 | No searches yet. |
| me.subEmpty | 你還沒有投稿。 | You have not shared anything yet. |
| me.newName | 新的收藏 | New collection |
| cov.notCoordinator | 只有課程協調人員可以使用這個頁面。請在設定切換成「協調人員（虛構）」。 | Only the coordinator can use this page. Switch to "Coordinator (fictional)" in Settings. |
| cov.cellList | {course} × {concept}：{n} 份 | {course} × {concept}: {n} |
| app.notFound | 找不到這個頁面。 | This page could not be found. |
| app.toHome | 回到首頁 | Back to home |
| action.cancel | 取消 | Cancel |
| access.public | 公開 | Public |
| cov.access.all | 全部可見資源 | All visible resources |
| cov.scopeUnit | 範圍：{unit} | Scope: {unit} |
| cov.scopeAll | 全校 | Whole university |
| cov.noColumns | 這個範圍內沒有這張表的課程。 | No course in this table belongs to this scope. |
| me.name | 收藏名稱 | Collection name |
| me.noDue | 沒有到期日 | No due date |
| me.clearDue | 清除到期日 | Clear due date |
| set.a11y.sizeLabel | 文字大小 | Text size |
| set.a11y.sizeStd / sizeLarge | 標準／大 | Standard / Large |
| set.data.confirm | 確定要清除？無法復原。 | Clear it? This cannot be undone. |
| set.data.cleared | 已清除 | Cleared |
| about.how.1–5 | 找出問題中的主題、語言和學期／只搜尋你有權閱讀的教材／先比對關鍵字（BM25）。啟用語意搜尋時，也比較意思並合併排名（RRF）／只列出有字詞、概念或足夠相近的段落支持的結果／來源摘錄直接引自教材，方便你查證 | Identify topics, language and semester in your question / Search only material you can access / Match keywords (BM25). When search by meaning is active, combine both rankings (RRF) / Show results supported by a word, topic or close passage match / Quote original sentences so you can check the source |

## Everyday questions and reading guides (D-86)

Editorial introductions are separate from source text. Program guides use public directory names. Course guides are starting points, not verified syllabi. Edge keys follow accepted concept IDs in the atlas.

| Key | 繁體中文 | English |
|---|---|---|
| guide.definition | 學術定義與其他名稱 | Academic definition and other names |
| guide.why | 這些連線代表什麼？ | What the connections mean |
| guide.directory | 從問題找主題 | Browse topics by question |
| guide.prerequisite_of | 先學這個，再看下一個 | Learn first, then explore |
| guide.part_of | 由小到大 | Part to whole |
| guide.related_to | 相關主題 | Related topics |
| guide.none | 這個主題還沒有已整理的連線。可以從相關課程或下方的其他問題繼續探索。 | No links have been recorded for this topic yet. Try a course or browse other questions below. |
| guide.noReading | 目前沒有你能開啟的相關教材。 | No linked material is available for you to open here. |
| guide.quick | 閱讀提示 | Reading guide |
| guide.catalog | 書目提示 | Catalog guide |
| guide.entry | 入門問題，依課名或主題整理，並非正式課綱 | Starting point based on the course title or topics, separate from the official syllabus |
| guide.field | 領域簡介 | Field guide |
| guide.suggest | 試著用日常問題搜尋。系統會帶你到教材中的相關段落，找不到時可改用幾個關鍵字。 | Try an everyday question. Search takes you to passages in course materials. If nothing matches, try a few key words. |
| guide.tryAgain | 換個問法，或只輸入幾個關鍵字，例如「暗照片」。也可以試試這些問題。 | Try a shorter phrase such as “dark photo” or pick a question below. |
| guide.usage | 入門提示會跟著介面語言顯示，與原始教材分開。開啟 AI 翻譯可閱讀已有的教材譯文，並不會翻譯搜尋問題。 | Reading guides follow the interface language and are separate from the sources. AI translation switches available readings into that language. It leaves your search query unchanged. |
| guide.college.COL-ENG | 從電路和晶片到機器與安全，看看工程如何讓物品運作。 | Explore how things work, from circuits and chips to machines and safety systems. |
| guide.college.COL-MGT | 從收據、企業決策到組織管理，看看人們怎麼運用資訊。 | See how people use information, from keeping receipts to running organizations. |
| guide.college.COL-INT | 從語言和旅遊認識不同文化之間的溝通。 | Explore language, travel and communication across cultures. |
| guide.college.COL-DA | 從照片、空間到數位介面，看看設計怎麼影響感受與使用方式。 | Explore how design shapes what people see and do in photos, spaces and apps. |
| guide.college.COL-BIO | 從身體、植物和食品認識生命與健康。 | Explore the links between living things, food and health. |
| guide.college.COL-THM | 從規劃旅行到準備餐點，認識旅遊與餐飲服務。 | Explore how people plan trips, prepare food and provide hospitality. |
| guide.college.COL-NH | 看看照護、運動和醫療技術怎麼幫助日常生活。 | See how care, exercise and medical technology support daily life. |
| guide.college.other | 認識跨領域學習、語言、體育和校園安全等單位。 | Explore campus units for general education, languages, physical activity and safety. |
| guide.ask.K-BAND | 為什麼有些材料容易導電？ | Why do some materials carry electricity more easily? |
| guide.idea.K-BAND | 電子在材料裡只能有某些範圍的能量。兩個範圍之間的落差越大，電子通常越難跨過去參與導電。 | Electrons in a solid can have energies in certain ranges. A wider gap between ranges usually makes it harder for electrons to move into a range where they can carry current. |
| guide.ask.K-FERMI | 電子比較可能在哪裡？ | Which energy levels are likely to be occupied? |
| guide.idea.K-FERMI | 想像一排排座位，能量較低的座位通常先坐滿。這個能量基準能幫我們估計哪些位置可能有電子。 | Imagine rows of seats that tend to fill from the bottom up. A reference energy helps estimate which seats are likely to hold electrons. |
| guide.ask.K-DOPING | 一點點雜質能改變什麼？ | How can a tiny addition change a chip? |
| guide.idea.K-DOPING | 在矽裡加入少量特定原子，就能改變可移動的電子或空位數量，調整導電能力。 | Adding a few atoms of another element to silicon changes how many electrons or empty spaces can carry current. |
| guide.ask.K-NTYPE | 多出來的電子有什麼用？ | What do extra electrons do? |
| guide.idea.K-NTYPE | 在矽裡加入磷等原子，可以提供額外的電子，讓電流主要靠電子移動。 | Adding atoms such as phosphorus to silicon supplies extra electrons. Moving electrons then carry most of the current. |
| guide.ask.K-PTYPE | 空位也能移動嗎？ | How can an empty space move? |
| guide.idea.K-PTYPE | 想像一排人輪流挪進隔壁的空位，空位就往反方向移動。電子留下的空位也能這樣傳遞電荷。 | Think of people sliding into the next empty seat. The gap travels the other way, much like an empty spot left by an electron can carry charge. |
| guide.ask.K-PN | 兩種矽接在一起會怎樣？ | What happens where two kinds of silicon meet? |
| guide.idea.K-PN | 當電子多的一側遇上空位多的一側，交界會形成一道看不見的電壓屏障，影響電流怎麼通過。 | One side has extra electrons and the other has extra gaps. A voltage barrier forms at the boundary and affects how current can flow. |
| guide.ask.K-MOSCAP | 隔著一層材料也能控制電荷嗎？ | How can voltage act through an insulating layer? |
| guide.idea.K-MOSCAP | 在薄薄的絕緣層一側改變電壓，另一側矽表面的電荷就會重新排列。 | Changing the voltage on one side of a thin insulator rearranges electric charge at the silicon surface on the other side. |
| guide.ask.K-MOSFET | 晶片裡的小開關怎麼運作？ | How does a tiny switch in a chip work? |
| guide.idea.K-MOSFET | 改變控制端的電壓，就能讓電流更容易或更難通過，就像轉動水龍頭調整水量。 | A control voltage adjusts how easily current flows through a path, much like turning a tap adjusts the flow of water. |
| guide.ask.K-VT | 小開關何時開始明顯導電？ | When does the switch start conducting strongly? |
| guide.idea.K-VT | 控制電壓到達一個關鍵值時，矽表面就會形成明顯的導電通道。 | At a characteristic control voltage, a conducting path becomes well established along the silicon surface. |
| guide.ask.K-BODY | 為什麼開關的啟動電壓會變？ | Why can the switch point move? |
| guide.idea.K-BODY | 開關底下那層材料的電壓也有影響。它與電流入口之間的電壓差改變時，啟動條件也會變。 | The material under the switch matters too. Changing its voltage relative to the current path’s source changes the voltage needed to turn the switch on. |
| guide.ask.K-SUBTH | 開關關了還有電流嗎？ | Can current flow through an off switch? |
| guide.idea.K-SUBTH | 就像沒關緊的水龍頭仍會滴水，電壓低於開關的啟動值時，仍可能流過微小電流。 | Like a tap that still drips, a transistor can pass a tiny current even below its usual turn-on voltage. |
| guide.ask.K-SMALLSIG | 如何預測一點點變化的影響？ | How much difference does a small change make? |
| guide.idea.K-SMALLSIG | 先選定電路平常運作的狀態，再用簡單的直線近似，估計輸入稍微改變時輸出會變多少。 | Start at the circuit’s usual operating point. A straight-line approximation nearby helps predict how a small input change affects the output. |
| guide.ask.K-CMOSINV | 晶片如何把 1 變成 0？ | How does a chip flip a 1 to a 0? |
| guide.idea.K-CMOSINV | 兩種小開關互相配合，輸入高電壓時輸出低電壓，反過來也一樣。 | Two complementary switches work together to turn a high input voltage into a low output voltage and vice versa. |
| guide.ask.K-TFDEP | 晶片上一層層的材料從哪裡來？ | How do chips get their layers? |
| guide.idea.K-TFDEP | 製造時把極薄的材料加到表面上，有些層負責導電，有些層隔開電流。 | Manufacturers add extremely thin coatings to a surface. Some layers carry electricity and others keep conducting paths apart. |
| guide.ask.K-CVD | 氣體怎麼變成一層薄膜？ | How can a gas leave a solid coating? |
| guide.idea.K-CVD | 氣體在材料表面發生化學反應，留下固體薄層，連凹槽內側也能覆蓋。 | Gases react chemically at a surface and leave a thin solid layer that can even cover the inside of grooves. |
| guide.ask.K-PVD | 材料怎麼從一處移到另一處？ | How can a coating travel from one surface to another? |
| guide.idea.K-PVD | 讓原子離開原來的材料，再落到另一個表面，就能逐漸形成薄膜。 | Atoms leave a source material and settle on a different surface, gradually building a film. |
| guide.ask.K-ALD | 怎麼把膜的厚度控制得很準？ | How do you control a coating one layer at a time? |
| guide.idea.K-ALD | 輪流通入兩種氣體，每次表面反應到一定程度就會停止。重複次數決定膜有多厚。 | Two gases take turns reacting with a surface. Each reaction stops on its own, so counting cycles helps control thickness. |
| guide.ask.K-VACUUM | 怎麼讓密閉空間裡的空氣變少？ | How do you get most of the air out of a chamber? |
| guide.idea.K-VACUUM | 幫浦抽走氣體，壓力計顯示還剩多少。觀察壓力回升的速度也能幫忙找漏氣。 | Pumps remove gas and gauges track pressure. Watching how fast pressure rises again helps detect leaks. |
| guide.ask.K-LITHO | 如何把微小圖案印在晶片上？ | How do you print tiny patterns on a chip? |
| guide.idea.K-LITHO | 讓光穿過有圖案的遮罩，改變感光塗層的部分區域，沖洗後就留下圖案。 | Light passes through a patterned mask and changes parts of a light-sensitive coating. Developing the coating reveals the pattern. |
| guide.ask.K-ETCH | 怎麼只移除指定位置的材料？ | How do you remove just the right parts of a layer? |
| guide.idea.K-ETCH | 像用模板保護要保留的圖案，露出的部分才會被移除，留下需要的形狀。 | A protective pattern acts like a stencil. Exposed material is removed to leave the desired shape. |
| guide.ask.K-PACKAGE | 晶片做好後怎麼保護它？ | How do you protect a finished chip? |
| guide.idea.K-PACKAGE | 用外殼保護脆弱的晶片，再測試它是否能正常工作。 | A package shields the delicate chip, and tests check that it works as intended. |
| guide.ask.K-FOURIER | 複雜的訊號能拆開來看嗎？ | Can you pick apart a complicated signal? |
| guide.idea.K-FOURIER | 就像從和弦中聽出不同的音，可以把訊號分成快慢不同的波，找出哪些變化最明顯。 | Think of hearing individual notes in a chord. Splitting a signal into waves of different speeds reveals which patterns stand out. |
| guide.ask.K-ENHANCE | 怎麼讓照片裡的細節更清楚？ | How can you make a photo easier to see? |
| guide.idea.K-ENHANCE | 調整明暗差異或讓邊緣更清楚，就可能看見原本藏在陰影裡的窗戶。 | Changing the difference between light and dark areas or sharpening edges can reveal a window hidden in shadow. |
| guide.ask.K-FREQFILT | 怎麼減少照片裡的雜點？ | How can you reduce grain in a photo? |
| guide.idea.K-FREQFILT | 把大範圍的明暗變化和細小變化分開，就能減弱部分雜點。調整太多也會讓邊緣變模糊。 | Separate broad changes in brightness from fine ones and soften some fine variations. Too much softening blurs edges as well. |
| guide.ask.K-HISTEQ | 暗照片裡藏了什麼？ | What is hiding in a dark photo? |
| guide.idea.K-HISTEQ | 把擠在一起的亮度值重新分配，讓相近的深色更容易分辨。夜景裡的樹影就可能浮現。 | Spreading out crowded brightness levels can make similar dark shades easier to tell apart. The outline of a tree may come into view. |
| guide.ask.K-COLOR | 為什麼照片印出來顏色會變？ | Why do photos look different in print? |
| guide.idea.K-COLOR | 螢幕把不同顏色的光加在一起，印表機則用油墨吸收部分光線。兩者能呈現的顏色範圍不同。 | Screens combine colored light, while printers use inks that absorb light. They can reproduce different ranges of colors. |
| guide.ask.K-GENAI | 電腦怎麼依照一句話畫圖？ | How can a computer draw from a description? |
| guide.idea.K-GENAI | 模型從許多例子學到規律，再依照提示產生新的圖像或文字。看起來合理的結果仍可能有錯。 | A model learns patterns from many examples and uses a prompt to create an image or text. A convincing result can still be wrong. |
| guide.ask.K-UXHEUR | 怎麼看出一個介面好不好用？ | How can you spot a confusing interface? |
| guide.idea.K-UXHEUR | 試著送出一份表單，看看能否知道進度、發現錯誤並復原操作。這些簡單檢查能找出使用上的困難。 | Try submitting a form and check whether you can follow its progress, spot mistakes and undo an action. |
| guide.ask.K-DT | 如何設計出真正有用的東西？ | How do you design something people actually need? |
| guide.idea.K-DT | 先了解使用者遇到的問題，再做出簡單版本讓他們試用，根據回饋反覆改進。 | Understand where people struggle, make a simple version and watch them try it. Use what you learn to improve the next version. |
| guide.ask.K-ACCEQ | 一家店擁有的東西從哪裡來？ | Where did a shop’s resources come from? |
| guide.idea.K-ACCEQ | 店裡的現金與設備等資產，總額等於欠別人的錢加上業主的權益。 | What the shop owns, including cash and equipment, equals what it owes plus the owners’ share. |
| guide.ask.K-DEBCRED | 帳簿為什麼分左右兩邊？ | Why does a ledger have two sides? |
| guide.idea.K-DEBCRED | 每筆交易記在左邊和右邊的金額合計必須相等。哪一邊代表增加，要看記的是現金、收入還是其他項目。 | Each transaction must put equal totals on the left and right. Which side means an increase depends on what you are tracking. |
| guide.ask.K-JOURNAL | 一筆買賣要記下什麼？ | What do you write down after a purchase? |
| guide.idea.K-JOURNAL | 用現金買設備時，同一筆紀錄要寫出設備增加了多少，以及現金減少了多少。 | If a shop pays cash for equipment, one record shows both the equipment gained and the cash spent. |
| guide.ask.K-ACCRUAL | 還沒收到錢也能算收入嗎？ | Can a shop earn money before it gets paid? |
| guide.idea.K-ACCRUAL | 提供完服務就可能已經賺得收入，即使客戶下個月才付款。費用也要記在實際發生的期間。 | A completed service can count as revenue even if the customer pays next month. Expenses also belong to the period when they arise. |
| guide.ask.K-ADJ | 預付一年的租金怎麼算本月費用？ | How much of a year’s prepaid rent belongs to this month? |
| guide.idea.K-ADJ | 月底把已使用的部分從預付租金轉成費用，讓每個月的帳反映當月實際用掉的部分。 | At month-end, move the portion already used from prepaid rent into rent expense so the books reflect this month’s cost. |
| guide.ask.K-FS | 一家店賺了錢就一定有現金嗎？ | Does making a profit mean a shop has cash on hand? |
| guide.idea.K-FS | 不同報表分別顯示賺了多少、擁有和積欠多少，以及現金如何進出。 | Different reports show what it earned, what it owns and owes, and how cash moved in and out. |
| guide.ask.K-AIS | 訂單怎麼變成報表？ | How does an order become part of a report? |
| guide.idea.K-AIS | 系統把接單、出貨和收款的紀錄整理成帳目與報表，並在過程中檢查錯誤。 | A system collects orders, deliveries and payments, checks for errors and turns those records into accounts and reports. |
| guide.ask.K-PYDATA | 怎麼快速整理一大堆收據？ | How do you sort a pile of receipts quickly? |
| guide.idea.K-PYDATA | 用程式統一日期和金額的格式，依類別加總，再找出特別大的支出。 | A short program can standardize dates and amounts, total spending by category and flag unusually large purchases. |
| guide.ask.K-DESCSTAT | 怎麼用幾個數字說明全班的通勤時間？ | How would you describe a class’s commute times? |
| guide.idea.K-DESCSTAT | 先看典型的通勤時間，再看同學之間差多少。搭配圖表就能看出時間集中在哪裡。 | Look at a typical journey and how much trips vary. A chart helps show where most times cluster. |
| guide.ask.K-HIST | 大部分同學通勤要多久？ | How long do most classmates spend commuting? |
| guide.idea.K-HIST | 把時間按每十分鐘分成一組，每根長條的高度代表該組的人數。最高的長條就是人數最多的時段。 | Group trips into ten-minute ranges and draw a bar for each count. The tallest bar marks the most common range. |
| guide.edge.E-0001 | 先看電子能佔據哪些能量範圍，再用費米能階估計哪些位置可能已有電子。 | Energy bands show which energies are available. The Fermi level helps tell which of them electrons are likely to occupy. |
| guide.edge.E-0002 | 加入少量其他原子會改變電子的數量，費米能階的位置能反映這個變化。 | Adding a few atoms changes the supply of electrons. A shift in the Fermi level helps track that change. |
| guide.edge.E-0003 | 知道電子需要多少能量才能參與導電，就比較容易理解為什麼加入少量其他原子會影響導電能力。 | Knowing which energies let electrons move helps explain why adding a small amount of another element changes conductivity. |
| guide.edge.E-0004 | 加入能提供額外電子的原子，是調整矽導電能力的一種方法，做出來的是 n 型材料。 | Adding atoms that supply extra electrons is one way to control conductivity. It produces n-type material. |
| guide.edge.E-0005 | 加入會接收電子的原子，能留下可移動的空位，形成 p 型材料。 | Adding atoms that accept electrons leaves mobile gaps that carry charge in p-type material. |
| guide.edge.E-0006 | 在相鄰區域加入不同種類的原子，讓一邊電子多、另一邊空位多，兩邊交界就形成 pn 接面。 | Different added atoms give one region extra electrons and its neighbor extra gaps. Their boundary is a pn junction. |
| guide.edge.E-0007 | 接面附近可移動的電荷會變少。理解這個現象，就能理解電壓如何在電容的矽表面造成類似區域。 | Near a junction, a region can lose mobile charges. The same idea helps explain what a voltage can do near the silicon surface in a capacitor. |
| guide.edge.E-0008 | 把表面的能量和費米能階相比，就能判斷改變電壓後，矽表面比較多的是電子還是空位。 | Comparing surface energies with the Fermi level helps tell whether electrons or gaps dominate as the capacitor voltage changes. |
| guide.edge.E-0009 | 逐漸提高控制端電壓，電容下方的矽表面就會聚集電子。形成明顯導電通道所需的電壓就是關鍵值。 | The capacitor shows how a voltage draws charge to a surface. The point where a conducting layer becomes well established gives the switch its threshold. |
| guide.edge.E-0010 | 電晶體用類似電容的結構控制表面電荷，藉此開啟或關閉電流通道。 | The transistor uses a capacitor-like structure to rearrange surface charge and control a path for current. |
| guide.edge.E-0011 | 臨界電壓是描述這種開關的重要數值，告訴我們它在什麼條件下開始明顯導電。 | The threshold is one property of this switch. It tells you the control voltage at which a strong conducting path forms. |
| guide.edge.E-0012 | 先知道原本的啟動電壓，才能看出下方材料的電壓改變時，啟動點移動了多少。 | The original switch point gives you a reference for measuring how much a change in the body voltage shifts it. |
| guide.edge.E-0013 | 先找出啟動電壓，才能分辨哪些微小電流是在還沒達到這個值時流過的。 | Knowing the usual turn-on voltage helps you identify the small current that still passes below it. |
| guide.edge.E-0014 | 知道電晶體如何控制電流後，就能估計控制電壓只變一點時，電流會跟著變多少。 | Once you know how the transistor controls current, you can estimate its response to a small change in voltage. |
| guide.edge.E-0015 | 把兩種開關配在一起，一個導通時另一個關閉，就能讓輸出的高低與輸入相反。 | Two kinds of transistor work as a pair. When one conducts and the other switches off, the output reverses the input. |
| guide.edge.E-0016 | 讓氣體在表面反應，是製作極薄塗層的一種方法。 | A chemical reaction between gases at a surface is one way to grow a thin coating. |
| guide.edge.E-0017 | 把原子從原料移到另一個表面，也能堆成薄膜，例如晶片上的金屬導線。 | Moving atoms from a source onto a surface builds a thin film, such as a metal layer for chip wiring. |
| guide.edge.E-0018 | 需要精準控制薄膜厚度時，可以讓表面反應一輪一輪地進行，每輪只增加極薄的一層。 | When coating thickness matters, repeating a controlled surface reaction adds a very thin layer each cycle. |
| guide.edge.E-0019 | 先抽走大部分氣體，能減少原子從原料飛向表面時遇到的碰撞。 | Removing most of the gas reduces collisions as atoms travel from the source to the surface being coated. |
| guide.edge.E-0020 | 控制腔體壓力有助於調整反應氣體到達表面的情況，影響最後的薄膜品質。 | Controlling pressure helps manage how gases reach the surface, which affects the quality of the coating they form. |
| guide.edge.E-0021 | 先用光做出保護圖案，再把外露的材料移除。兩步合起來，就把圖案轉移到薄膜上。 | Light defines the protective pattern first. Removing the exposed material then transfers that pattern to the film below. |
| guide.edge.E-0022 | 先在表面鋪一層材料，再用光標出哪些地方要保留，才能做出細小線路。 | A coating supplies material for a circuit layer. A pattern made with light marks which areas to keep. |
| guide.edge.E-0023 | 把影像拆成變化快慢不同的波，才方便選擇要減弱的部分，例如造成細小雜點的變化。 | Splitting an image into waves lets you choose which variations to soften, such as fine grain. |
| guide.edge.E-0024 | 把亮度和顏色分開，就能只調整亮度分布，減少照片變色的機會。 | Separating brightness from color lets you spread out dark tones with less risk of changing the colors. |
| guide.edge.E-0025 | 整張照片太暗時可拉開明暗差異，雜點太多時則可減弱細小變化。兩種方法處理的是不同問題。 | A dark photo may need more contrast, while a grainy one may need smoothing. These are two different ways to make details clearer. |
| guide.edge.E-0026 | 一筆交易後，資產仍須等於負債加權益。左右兩邊記錄等額變動，有助於維持這個平衡。 | Assets still have to equal liabilities plus equity after a purchase. Equal debit and credit totals help keep that equation balanced. |
| guide.edge.E-0027 | 用現金買設備時，借方記設備增加，貸方記現金減少，兩筆合起來就是一則分錄。 | For an equipment purchase, debit equipment and credit cash for the same amount. Together those lines form a journal entry. |
| guide.edge.E-0028 | 月底更新預付租金時，沿用平常記帳的方式，一邊增加租金費用，另一邊減少預付款。 | A month-end adjustment uses the same entry format as a purchase. Rent expense rises while prepaid rent falls. |
| guide.edge.E-0029 | 先把本月用掉的租金記成費用，報表才會顯示本月實際的成本與損益。 | Recording this month’s share of rent before preparing reports makes the cost appear in the right month’s profit or loss. |
| guide.edge.E-0030 | 先判斷費用屬於哪個月，再用調整分錄把它記到那個月，即使早已付款也一樣。 | The accrual rule tells you which month should carry a cost. An adjusting entry puts it there even if you paid earlier. |
| guide.edge.E-0031 | 系統把交易轉成一筆筆分錄，還能檢查每筆的借貸合計是否相等。 | The system turns transactions into entries and can check whether each entry’s debits and credits balance. |
| guide.edge.E-0032 | 統計告訴你該看平均值還是分布，Python 則能快速計算或畫圖，例如找出特別大的交易。 | Statistics helps you decide what to measure. Python can calculate averages and draw charts to reveal unusually large transactions. |
| guide.edge.E-0033 | 請人試用設計時，可以檢查他們能否看見進度、復原操作，找出下一步該改的地方。 | When people try a design, check whether they can see their progress or undo an action. Their experience helps you choose what to improve. |
| guide.edge.E-0034 | 把同學的通勤時間按區間分組畫成長條，就能看出時間集中在哪裡。這是摘要資料的一種方法。 | Grouping commute times into bars shows where journeys cluster. It is one way to summarize a class’s data. |
| guide.edge.E-0035 | 把像素按亮度分組，就能看出哪些深色擠在一起，也就知道在哪些地方拉開差異最有幫助。 | Counting pixels by brightness shows where dark shades crowd together and where spreading them apart could reveal detail. |
| guide.edge.E-0036 | 把相近的深色拉開，是讓照片細節更清楚的一種方法，例如讓夜景中的窗戶浮現。 | Spreading similar dark shades apart is one way to improve visibility, for instance by revealing windows in a night scene. |
| guide.edge.E-0037 | 減少細小雜點或強調邊緣都能改善影像，關鍵是挑選要保留或減弱的變化。 | Choosing which patterns to keep or weaken can improve an image by smoothing grain or making edges stand out. |
| guide.course.EE-ELEC1 | 從兩種矽的交界認識電流怎麼流，再看小開關如何控制電路。 | Start where two types of silicon meet, then see how a tiny switch controls current in a circuit. |
| guide.course.EE-ELEC2 | 看控制電壓改變時，電晶體怎麼反應，以及兩個開關如何把 1 變成 0。 | Explore how a transistor responds to voltage changes and how two switches can flip a 1 to a 0. |
| guide.course.EE-CIRC | 從電池和燈泡想起，看看電流要沿著什麼路徑，燈才會亮。 | Picture a battery and a lamp. What path must the current follow for the lamp to light? |
| guide.course.EE-EM | 從磁鐵和帶電物體出發，思考電與磁如何在一段距離外產生作用。 | Think about a magnet pulling on a nearby object. This field explores how electric and magnetic forces act across a distance. |
| guide.course.EE-ELAB | 調整電壓、量測電流，再用圖表找出電晶體開始明顯導電的位置。 | Change the voltage, measure the current and use a graph to find when a transistor starts conducting strongly. |
| guide.course.EE-SEMIPROC | 看看光怎麼畫出晶片線路，材料怎麼移除，以及如何檢查線路的寬度。 | Follow a chip pattern from light exposure to material removal, then see how to check the width of the lines. |
| guide.course.EE-SSE | 從固體中電子可以到達的能量範圍，理解為什麼改變材料成分能改變導電能力。 | Explore which energies electrons can have in a solid and why a small change in composition can change conductivity. |
| guide.course.EE-SEMIPHYS | 比較在矽裡加入不同原子的效果，了解電流主要靠電子還是空位移動。 | Compare what different added atoms do to silicon and learn when electrons or the gaps they leave carry most of the current. |
| guide.course.SEMI-BASICEE | 從日常電器認識電壓和電流，先弄清楚電源提供什麼、電路裡流動什麼。 | Use everyday appliances to think about the difference between the voltage a power source provides and the current that flows. |
| guide.course.SEMI-MSE | 從選材開始思考，為什麼導線和外面的保護層需要不同性質的材料？ | Start with a choice of materials. Why do a wire and its protective coating need different properties? |
| guide.course.SEMI-ELEC | 認識電晶體如何控制電流，再看輸入只改變一點時，輸出會如何反應。 | See how transistors control current and how a small input change affects the output. |
| guide.course.SEMI-EMATH | 把複雜訊號拆成不同的波，了解為什麼有些方法能減少雜訊或凸顯照片邊緣。 | Break a signal into waves to see why filtering can reduce noise or bring out edges in a photo. |
| guide.course.SEMI-TFE | 比較三種在表面加上薄層的方法，看看速度、均勻度和厚度控制如何取捨。 | Compare three ways to apply a film and weigh speed against even coverage and precise thickness. |
| guide.course.SEMI-PKG | 看看晶片怎麼受到保護，以及交付使用前為何需要檢查功能。 | Explore how chips are protected and why their functions need to be checked before use. |
| guide.course.SEMI-DEVPHY | 從電子在矽裡的移動，理解晶片上的開關如何啟動，以及關閉時為什麼還有微小電流。 | Follow electrons in silicon to understand how a chip switch turns on and why a little current can pass even when it is off. |
| guide.course.SEMI-EQUIP | 以真空系統為例，了解幫浦和壓力計怎麼配合，維持製造晶片所需的環境。 | Use a vacuum system to see how pumps and pressure gauges work together to maintain conditions for making chips. |
| guide.course.SEMI-PROC | 看看如何改變矽的導電能力、加上薄膜，再用光和蝕刻做出線路。 | See how a process changes silicon’s conductivity, adds layers and uses light and material removal to form a pattern. |
| guide.course.SEMI-VAC | 從壓力變化判斷設備是否可能漏氣，了解這對薄膜製作為什麼重要。 | Read pressure changes to spot a possible leak and see why pressure matters when applying a coating. |
| guide.course.AIM-ACC1 | 從一筆現金購買開始，學會記下得到什麼、付出什麼，再檢查兩邊是否平衡。 | Start with a cash purchase. Record what came in and what went out, then check that both sides balance. |
| guide.course.AIM-ACC2 | 以預付租金為例，判斷本月該記多少費用，看看調整後的數字怎麼影響報表。 | Use prepaid rent to work out this month’s expense and see how an adjustment changes financial reports. |
| guide.course.AIM-IACC1 | 思考收入和費用該記在哪一期，以及這個判斷會怎樣改變讀者看到的財務報表。 | Consider which period should include income and expenses and how that decision affects the reports people read. |
| guide.course.AIM-STAT1 | 用圖表和平均數整理通勤時間，看看大部分同學花多久、誰的情況特別不同。 | Use charts and averages to compare commute times, see what is typical and spot unusual journeys. |
| guide.course.AIM-AIS | 追蹤一張訂單如何變成報表上的數字，找出哪些核對步驟能減少錯誤。 | Follow an order into a financial report and identify checks that catch recording mistakes. |
| guide.course.AIM-AIPY | 用 Python 整理交易明細、加總支出，找出值得再確認的大額交易。 | Use Python to organize transaction records, total spending and flag large amounts worth checking. |
| guide.course.MDC-COLOR | 比較螢幕的光和印刷的油墨，了解照片為何會有色差，以及如何調亮又保留色相。 | Compare screen light with printing ink to explain color differences and learn how to brighten a photo while preserving its hue. |
| guide.course.MDC-DIP | 用夜景照片觀察明暗差異，看看怎麼讓細節浮現，又不讓雜點太明顯。 | Use a night photo to see how changes in brightness can reveal hidden details and why grain sometimes becomes more visible too. |
| guide.course.AIID-GENAI | 看看電腦怎麼從提示產生圖片和文字，以及為什麼看似合理的答案仍需查證。 | Explore how a prompt becomes an image or text and why even a convincing answer needs checking. |
| guide.course.AIID-UIUX | 從使用者遇到的問題出發，檢查 AI 介面能否說明進度、提示錯誤並讓人復原。 | Start with a user’s difficulty and check whether an AI interface shows progress, explains errors and lets people undo actions. |
| guide.course.GEC-UNI2 | 從如何適應大學生活想起，整理自己想探索的學習方向。 | Start with a question about university life. What would you like to explore as you settle into your studies? |
| guide.resource.R01 | 從矽表面的電荷變化，一步步看懂晶片開關需要多少電壓才會啟動。 | Follow changes in charge at the silicon surface to see how to calculate a chip switch’s turn-on voltage. |
| guide.resource.R02 | 用能量圖比較導體、半導體與絕緣體，找出電子在哪些情況下比較容易移動。 | Read energy diagrams to compare how easily electrons can move in conductors, semiconductors and insulators. |
| guide.resource.R03 | 這份筆記的主題是推算電晶體開始明顯導電所需的電壓。 | The topic of these notes is how to derive the voltage at which a transistor starts conducting strongly. |
| guide.resource.R04 | 練習計算改變電壓或絕緣層厚度後，小開關的啟動條件會怎麼變。 | Practice calculating how voltage and insulating layer thickness affect when a switch turns on. |
| guide.resource.R06 | 比較加入磷或硼後，矽裡能幫忙導電的電子和空位怎麼改變。 | Compare what happens to the electrons and gaps that carry current when phosphorus or boron is added to silicon. |
| guide.resource.R07 | 用一個算例了解材料成分如何影響電子的能量分布，並檢查常見的單位錯誤。 | Use a worked example to connect material composition to electron energies and check for common unit mistakes. |
| guide.resource.R09 | 比較三種薄膜製作方式，想想哪種能把深槽內側也覆蓋均勻。 | Compare three coating methods and consider which one can cover the inside of a deep groove evenly. |
| guide.resource.R10 | 這份筆記的主題是製作薄膜時，如何設定把原子移到表面上的製程條件。 | These notes concern the settings used in sputtering, a process that moves atoms onto a surface to form a coating. |
| guide.resource.R12 | 看幫浦抽氣時壓力怎麼變，再從壓力回升的形狀判斷漏氣的可能性。 | Read a pressure graph as a pump removes gas, then use the way pressure rises again to check for a possible leak. |
| guide.resource.R13 | 把量到的電壓和電流畫成圖，找出電晶體的啟動電壓，並和規格書比較。 | Plot measured voltage and current to estimate when a transistor turns on and compare that with its datasheet. |
| guide.resource.R16 | 這筆書目介紹電晶體電路，例如如何把微弱訊號放大。 | This book record points to transistor circuits, including how an amplifier strengthens a weak signal. |
| guide.resource.R17 | 這筆書目指向半導體物理，探討材料裡哪些電荷可以移動。 | This book record covers the physics of semiconductors, including what can carry charge through a material. |
| guide.resource.R18 | 把訊號拆成不同的波，了解為什麼照片的輪廓和大片陰影可以分開處理。 | Split a signal into waves to see why a photo’s fine outlines and broad shadows can be treated separately. |
| guide.resource.R19 | 練習把訊號拆開，再思考如何去除固定頻率的雜訊或辨認照片邊緣。 | Practice separating waves to isolate a steady source of noise or identify edges in a picture. |
| guide.resource.R20 | 追蹤晶片圖案從曝光到移除材料的過程，看看線路偏移或殘留是怎麼發生的。 | Follow a chip pattern from light exposure to material removal and see how misalignment or residue can arise. |
| guide.resource.R21 | 查找晶片、電路和製程的中英文對照詞，方便讀懂不同語言的教材。 | Look up Chinese and English terms for chips, circuits and manufacturing when switching between course materials. |
| guide.resource.R22 | 用一頁整理開關啟動電壓的來源，看看絕緣層厚度和材料成分如何影響結果。 | This one-page guide breaks down a switch’s turn-on voltage and shows how insulation thickness and composition affect it. |
| guide.resource.R23 | 跟著一筆現金買設備的交易，了解帳簿左右兩邊為什麼要平衡。 | Follow a cash purchase of equipment to see why the two sides of a journal entry must balance. |
| guide.resource.R24 | 用繳水電費和向銀行借錢練習記帳，分清楚哪些項目增加或減少。 | Practice recording a utility payment and a bank loan by identifying which balances rise or fall. |
| guide.resource.R25 | 用預付房租、未付薪資和利息算出本期真正該記的金額。 | Work out how much prepaid rent, unpaid wages and interest belongs in this period’s accounts. |
| guide.resource.R26 | 分清楚獲利、手上的現金和欠款，看看不同報表各能回答什麼問題。 | Distinguish profit, cash and debts, then see which financial report answers each question. |
| guide.resource.R27 | 這個連結提供財務會計入門讀物，適合從企業怎麼記帳開始認識報表。 | This link points to an introductory financial accounting book for exploring how business records relate to reports. |
| guide.resource.R28 | 跟著訂單從出貨走到收款，了解分工和核對紀錄怎麼減少錯誤。 | Trace an order from shipment to payment and see how dividing duties and checking records can catch mistakes. |
| guide.resource.R29 | 整理交易日期和金額，依類別加總，找出需要人工確認的大額交易。 | Clean transaction dates and amounts, total them by category and find large transactions worth checking by hand. |
| guide.resource.R30 | 看看螢幕和印刷品的顏色為何不同，再試著理解如何調亮照片而保留色相。 | See why print colors differ from screen colors and how a photo can get brighter while keeping the same hue. |
| guide.resource.R31 | 用夜景照片分辨太暗、雜點和模糊三種問題，了解何時該調整亮度或銳利度。 | Use a night scene to tell darkness, grain and blur apart and decide when to adjust brightness or sharpness. |
| guide.resource.R32 | 了解提示如何引導電腦一步步產生圖片，以及為什麼仍要查證生成的內容。 | See how a prompt guides a computer as it builds an image and why generated content still needs checking. |
| guide.resource.R33 | 用檢查清單試試 AI 介面是否能說明進度、讓人查證來源並復原操作。 | Use this checklist to see whether an AI interface shows progress, lets people check sources and makes actions easy to undo. |
| guide.resource.R34 | 用全班的通勤時間練習讀圖，看看大多數人的時間落在哪一段，哪些特別長。 | Read a chart of student commute times to see where trips cluster and which ones take unusually long. |
| guide.resource.R36 | 這個連結介紹為什麼加入少量其他原子就能改變半導體的導電能力。 | This linked section introduces how a small amount of another element changes a semiconductor’s ability to conduct electricity. |
| guide.resource.R37 | 比較第 8 張投影片的兩張夜景圖，看看調整明暗差異後，窗戶和樹的輪廓如何浮現。 | Compare the two night scenes on slide 8. Notice how changing contrast brings out windows and the outline of a tree. |
| guide.field.u1 | 機械與自動化：機器如何移動、重複工作？ | Machines and automation. How can a machine repeat a movement reliably? |
| guide.field.u2 | 消防安全：建築物怎麼降低火災風險？ | Fire safety. How can buildings reduce fire risk? |
| guide.field.u3 | 電機工程：從電路裡的電流到晶片上的小開關，看看用電裝置如何運作。 | Electrical engineering. Follow current through circuits and explore the tiny switches inside chips. |
| guide.field.u4 | 半導體：從矽的導電能力到一層層的薄膜，了解晶片如何製作。 | Semiconductors. Explore how silicon carries current and how thin layers form a chip. |
| guide.field.u5 | 資訊工程：電腦如何依照指令處理資料？ | Computer science. How do computers follow instructions to process data? |
| guide.field.u6 | 環境與安全：如何降低工作和生活環境中的風險？ | Environmental safety. How can we reduce risks where people live and work? |
| guide.field.u7 | 企業管理：一家公司怎麼安排人力和資源？ | Business management. How does a company organize people and resources? |
| guide.field.u8 | 財務金融：怎麼比較投資的風險與回報？ | Finance. How do you weigh an investment’s risks and rewards? |
| guide.field.u9 | 會計與資訊管理：從一張收據到整月報表，看看怎麼用資料找出異常支出。 | Accounting and information management. Follow a receipt into a monthly report and use data to spot unusual spending. |
| guide.field.u10 | 國際商業學士班：企業如何在不同市場做生意？ | International business, undergraduate. How do companies operate across markets? |
| guide.field.u11 | 國際商業碩士班：跨國經營如何影響商業決策？ | International business, master’s. How does operating across borders affect decisions? |
| guide.field.u12 | 管理研究：如何用研究釐清組織遇到的問題？ | Management research, doctorate. How can research explain problems in organizations? |
| guide.field.u13 | 資訊管理：如何把分散的資料整理成決策依據？ | Information management. How can scattered records help people make decisions? |
| guide.field.u14 | 在職管理碩士班：如何從工作經驗看組織管理？ | Management for working professionals. How does workplace experience inform management? |
| guide.field.u15 | 會計資訊：怎麼把交易紀錄整理成可信的數字？ | Accounting information. How do transaction records become reliable figures? |
| guide.field.u16 | 教育專業發展：教師怎麼改進教學？ | Professional development in education. How can teachers improve their practice? |
| guide.field.u17 | 英語：如何用英文理解文章、表達想法？ | English. How do people read and share ideas in English? |
| guide.field.u18 | 應用日語：如何在生活或工作中用日語溝通？ | Applied Japanese. How do you communicate in Japanese at work or in daily life? |
| guide.field.u19 | 歐洲文化與旅遊：地方文化如何改變旅遊體驗？ | European culture and travel. How do local traditions shape a visit? |
| guide.field.u20 | 國際生大一不分系：如何探索不同的學習方向？ | Undeclared first year for international students. What fields could you explore? |
| guide.field.u21 | 傳播藝術：聲音和畫面如何一起說故事？ | Communication arts. How do sound and images tell a story together? |
| guide.field.u22 | 設計：如何讓物品更容易使用？ | Design. How can an object be easier to use? |
| guide.field.u23 | 造形藝術：形狀與材料怎麼傳達感受？ | Visual arts. How do shape and materials express a feeling? |
| guide.field.u24 | 多媒體數位內容：從夜景照片到印刷品，看看亮度、細節與色彩如何影響畫面。 | Multimedia and digital content. Explore how brightness, detail and color affect a night photo or a print. |
| guide.field.u25 | 空間設計：空間配置怎麼影響人走動和停留？ | Spatial design. How does a layout affect where people move or stop? |
| guide.field.u26 | 設計與藝術碩士班：如何深入探討創作與設計問題？ | Graduate design and arts. What questions can guide creative work? |
| guide.field.u27 | 建築：建築物如何回應使用者和周圍環境？ | Architecture. How do buildings respond to people and their surroundings? |
| guide.field.u28 | AI 創新設計：從電腦生成草圖到介面試用，思考人如何判斷和修正結果。 | AI and design. From generated sketches to interface tests, consider how people judge and correct results. |
| guide.field.u29 | 生物醫學：身體的運作與健康有什麼關係？ | Biomedical science. How does the way the body works affect health? |
| guide.field.u30 | 藥用植物與食品保健：如何了解植物、食物與健康之間的關係？ | Medicinal plants and food. How do we study their relationship to health? |
| guide.field.u31 | 餐旅管理：餐廳和旅館怎麼安排服務？ | Hospitality. How do restaurants and hotels organize service? |
| guide.field.u32 | 觀光休閒：人們如何規劃旅行和休閒活動？ | Tourism and recreation. How do people plan trips and leisure activities? |
| guide.field.u33 | 烘焙與飲料：材料比例如何影響口感？ | Baking and beverages. How do ingredient ratios affect texture? |
| guide.field.u34 | 護理：如何觀察並回應病人的照護需求？ | Nursing. How do nurses recognize and respond to patients’ needs? |
| guide.field.u35 | 學士後護理：已有學位的人如何轉向護理專業？ | Nursing after a first degree. How can graduates move into nursing? |
| guide.field.u36 | 醫學工程：工程設計如何協助醫療照護？ | Biomedical engineering. How can device design help patient care? |
| guide.field.u37 | 職能治療：怎麼協助人重新完成日常活動？ | Occupational therapy. How can people regain skills for everyday tasks? |
| guide.field.u38 | 運動與健康管理：怎麼把運動安排進日常生活？ | Exercise and health. How can physical activity fit into a daily routine? |
| guide.field.u39 | 視光：眼睛如何看清遠近不同的物體？ | Vision care. How do eyes focus on objects at different distances? |
| guide.field.u40 | 師資培育：成為教師要做哪些準備？ | Teacher preparation. What does it take to start teaching? |
| guide.field.u41 | 國際語言：如何用不同語言與人溝通？ | International languages. How can people communicate across languages? |
| guide.field.u42 | 通識教育：跨出主修領域，從不同角度看大學生活。 | General education. Explore university life from perspectives outside your major. |
| guide.field.u43 | 華語學習：怎麼用華語處理日常大小事？ | Learning Mandarin. How do you use Mandarin in everyday situations? |
| guide.field.u44 | 體育：如何透過運動鍛鍊身體？ | Physical education. How does sport help build fitness? |
| guide.field.u45 | 校園安全：遇到校園安全問題時該注意什麼？ | Campus safety. What matters when a safety concern arises on campus? |
