# Improvement roadmap

12 December 2026 · Original audit recommendations and follow-up through Checkpoints D and E

## Current priorities after the evidence review

| Work | Status and evidence | Next decision |
| --- | --- | --- |
| P0-1 to P0-4 and P1-4 to P1-6 | Local app changes recorded in [D-77](PROJECT_STATE.md). E confirmed both participant strings, 686 keys per language and passing regression checks. | Preserve the individual attribution. Verify real devices and the eventual hosted revision separately. |
| P1-3 and D-78 | [Held-out retrieval](../eval/results-heldout.md) and [contribution tagging](../eval/results-ai.md) reproduced from stored vectors. | Report that both modes returned R29 incorrectly for B01 and scored 2/7 on English-to-Chinese retrieval. Keep the five incorrect tagging suggestions visible. Exclude held-out queries from tuning. |
| P0-5, P1-1 and P1-2 | [Presentation and rehearsal material](PRESENTATION_QA.md) verified locally at D. All six D output hashes still match. | The video remains deferred. No presentation rebuild is requested. |
| P1-7 | All 33 resources inventoried. All 20 Engineering review forms are open. | Resolve the R04 bound, process and Fourier qualifications and laboratory referrals. Obtain separate specialist review for 13 other resources. |
| P1-8 | Three tasks, two feedback questions and a blank workbook are available. | Conduct voluntary sessions with 5–10 enrolled students. No results exist yet. |
| Viewer issues | [Two medium and one low severity finding](CONTENT_AUDIT.md#software-findings). | Review source attribution, caption evidence and record labels separately before changing code or content. |

The priority list and estimates in §§1–3 record the original review, with updated status for P1-7 and P1-8. Completed recommendations are historical and should not be repeated. No deployment of this working branch is claimed.

**Principles for the last week:**
1. **Make the project better, not bigger.** No new features.
2. **Fix what a judge can find in minutes first:** participant details, the phone landing page, the first-visit path, and claims that overstate.
3. **Anything that changes ranking or τ needs the full re-validation** (§5) before it ships. If there isn't time, narrow the claim instead of changing the engine.
4. Preserve the completed local work. Any changes to indexed content need the author’s prior approval and the checks in §5.

---

## 1. Summary

| ID | Priority | Recommendation | Effort | Risk to what works | Impact |
| --- | --- | --- | --- | --- | --- |
| P0-1 | Critical | Participant details; remove "team" wording | 1.5–2 h | Low | High (credibility, form consistency) |
| P0-2 | Critical | Fix the phone landing page; make the overflow test able to fail | 1.5–2 h | Low | High (mobile first impression) |
| P0-3 | Critical | First visit: lead consent with the benefit; send weak results to semantic search; tell judges | 1–2 h | Low | High (judges see the real product) |
| P0-4 | Critical | Remove AI over-labels and the false coverage numbers in the app | 1–1.5 h | Low | High (claims a judge can disprove) |
| P0-5 | Critical | Deck: participant line; narrow two claims; add the permissions caveat | 1 h | None to the product | High |
| P1-1 | Important | Lead the story with the administrative process | 2–3 h (deck), then the video script | None to the product | High (form and theme fit) |
| P1-2 | Important | Show the AI moment and the held-out evidence | 1–1.5 h | None | High (non-technical judges) |
| P1-3 | Important | Keep the held-out set in the repository and report it | 1–2 h | Low | Medium (answers "overfitting?") |
| P1-4 | Important | Add a React error boundary | 1 h | Low | Medium (no blank screen mid-demo) |
| P1-5 | Important | Say that permissions are enforced in the browser in this prototype | 15 min | None | Medium (security credibility) |
| P1-6 | Important | Fix the one accessibility violation on Search | 15–30 min | Low | Low–medium |
| P1-7 | Important | Author checks 20 Engineering items and records decisions individually | 3–5 h estimate | Re-test after approved edits | Technical accuracy |
| P1-8 | Important, only if time | A small, real user check (5–10 DYU students) | 3–6 h | None | Medium–high (the "real need" criterion) |
| P2-1…P2-5 | Optional, re-validation needed | Search refinements: gate, tails, cross-language, typos, excerpts | 1–8 h each | Medium | Medium |
| P2-6…P2-15 | Optional polish | Density, settings clutter, atlas preview, performance, CSP, fonts, code hygiene, ZIP | 0.25–4 h each | Low | Low–medium |

---

## 2. P0: critical

### P0-1 Participant details and original group wording (resolved locally)

- **Problem:** the official participant (an individual entry, Electrical Engineering) appears nowhere in the product. The product describes "a team".
- **Evidence:**
  - The original build and its deployed About page showed "[Team member name], Da-Yeh University [Department]" (checked 12 Dec);
  - "the team" appears in 14 interface strings and all 33 `authoring_note` fields (shown on every resource), plus two record notes, LICENSES.md, the README, deck slide 1 and the speaker notes.
- **Why it matters:** the form lists one representative and no second member. A judge comparing the two sees an inconsistency, and a placeholder on the About page reads as unfinished.
- **Solution:**
  - About: rename the section 參賽者 / Participant and show the name, Electrical Engineering and Da-Yeh University. Keep the student ID off the public site and in the competition files only on the cover.
  - Rewrite the "team" strings in UI_COPY.md neutrally, then run `npm run i18n`. For example, 「團隊撰寫的定義」 becomes 「示範用定義（作者撰寫）」, and "Tagged and confirmed by the team" becomes "Tagged and confirmed by the author".
  - Replace "Team-written" in the 33 authoring notes with one script, e.g. "Written for this demo".
  - Update LICENSES.md, the README and the deck.
- **Expected improvement:** consistent identity everywhere; no placeholders left.
- **Effort:** 1.5–2 h.
- **Risk:** low. `authoring_note` and `record_note` are not indexed, so no vectors change; the i18n test guards key parity. Re-run `npm test` and the route check.

### P0-2 Phone landing page, and a test that can fail

- **Problem:** at 390 px the home page is 525 px wide. The hero text and search field reach 418 px and the atlas preview reaches 525 px, so phones zoom the page out or scroll it sideways.
- **Evidence:** `audit/overflow.mjs`. With a plain 390 px viewport, `scrollWidth` is 525; under mobile emulation, `innerWidth` becomes 525. The route check and the browser test compare `scrollWidth` with `innerWidth` under emulation, so they always report 0.
- **Why it matters:** judges often open links on phones, and this is the first screen they see. The QA report's "no overflow" claim is wrong.
- **Solution:**
  1. Find what forces 418 px in the hero (most likely the grid column or a minimum width set by the atlas preview).
  2. Make the preview scale to its container (an SVG `viewBox` or a CSS transform), or replace it below 600 px with a compact two-line path (敘述統計 → 直方圖 → 直方圖等化) and the "open the atlas" button.
  3. In `route-check.mjs` and `browser-test.mjs`, compare `scrollWidth` with the requested width (390), or test without `isMobile` as well.
- **Expected improvement:** a correct phone landing page, and a test that catches regressions.
- **Effort:** 1.5–2 h.
- **Risk:** low (layout only). Re-run the route check at all three sizes.

### P0-3 The first-visit path to semantic search

- **Problem:** until a visitor accepts the 135 MB download, search runs in keyword + concept mode. On 25 new questions that mode answered 11; 13 returned 「沒有足夠的來源」. The consent card leads with costs (135 MB, 1 GB of memory).
- **Evidence:** held-out results (audit §4.3); first-visit screenshots at three sizes; `sem.consent.body`.
- **Why it matters:** a judge who clicks 先不要, or tries their own wording before enabling the model, will conclude "it doesn't work". The real product (72% on the same questions) is one click away.
- **Solution** (copy and one small component; consent stays, per D-71):
  1. Consent text leads with the benefit: 「啟用語意搜尋，就能用日常說法找到內容（例如「照片太暗怎麼辦」）。」 Then the size, with memory as a secondary line.
  2. When the model is off or declined, the weak state says: 「語意搜尋尚未啟用：啟用後可以用日常說法搜尋。」 with the enable button.
  3. Tell judges: one line under the live-demo link on slide 1 and in the README, 「第一次開啟請按「下載並啟用」語意搜尋（約 135 MB，一次）」. The video shows the click.
- **Expected improvement:** most judges reach hybrid mode; "nothing found" impressions drop sharply.
- **Effort:** 1–2 h.
- **Risk:** low. Keep the consent rule and the no-request-before-consent test.

### P0-4 Labels that overstate AI or coverage (app)

- **Problem:** rule-based features carry AI labels, and one message overstates coverage.
- **Evidence:**
  - `wiz.step.3` (「AI 建議」 in Chinese but "Suggestions" in English), `suggest.aiLabel`, `suggest.courseShared`, `suggest.leadShort`, `review.meta.ai`, `review.check.1`, and `suggest.privacy` ("come from the model"): all glossary rules (`src/contribute/suggest.ts`).
  - `course.rel.ai` / `course.rel.aiNote`: set overlap, not AI.
  - The Home and Concept legends show an "AI-inferred" style although none exist (`graph.aiNone` admits it), and the home preview draws a curated *related* edge dotted.
  - `graph.aiNone` says 「建置版…才會出現」 although this is the build.
  - `state.weak.body` claims 「示範資料涵蓋 7 個學院、29 門課程的教材」; material exists for 3 colleges and 19 courses.
- **Why it matters:** in an AI competition, a dictionary lookup labelled "AI suggestion" is a credibility trap. The About page already describes these features correctly, so the app contradicts itself.
- **Solution:**
  - Rename to 建議 / 系統建議 (rule-based) or 「依概念詞表建議」.
  - Use 「共同概念的相關課程（計算所得，待確認）」 for related courses.
  - Remove the AI legend item while no AI edges exist, and add a legend entry for the dotted *related* style.
  - Compute the weak-state counts from courses that have material: 3 colleges, 19 courses.
- **Expected improvement:** every AI claim in the app survives questioning.
- **Effort:** 1–1.5 h.
- **Risk:** low (copy plus a two-line count change). Update the strings in UI_COPY.md first.

### P0-5 Original deck issues (resolved locally at D)

- **Problem:**
  - slide 1 has a placeholder;
  - slide 4 says Navigator answers "Ask in English, find Chinese material: Yes";
  - slide 7's title is "Every discipline, in either language";
  - slide 9 says "Restricted stays restricted" without saying how.
- **Evidence:** held-out English → Chinese: 2 of 7 (both through glossary terms); 3 of 7 colleges have material; GOVERNANCE.md: browser enforcement is "not a security boundary".
- **Why it matters:** the deck is what judges read, and these are the claims they are most likely to test.
- **Solution:**
  - Slide 1: participant line.
  - Slide 4: "Yes, for concepts in the bilingual glossary".
  - Slide 7: retitle, e.g. "Three colleges today, one design for all seven" / 「三個學院示範，七個學院同一套設計」.
  - Slide 9: add "In this prototype, rules run in the browser; a campus deployment enforces them on the server."
- **Expected improvement:** no slide claim that the demo can disprove.
- **Effort:** 1 h.
- **Risk:** none to the product (deck only; re-export the PDF).

---

## 3. P1: important

### P1-1 Lead with the administrative process

- **Problem:** the form asks for a campus administrative process issue, but the deck shows administration on slides 2 and 10 only, with no before-and-after process.
- **Evidence:** deck as built on 12 Dec; the form fields you transcribed on 10 Dec.
- **Why it matters:** judges score the theme fit. Without the process view, the project reads as an academic search engine.
- **Solution:** one slide, early (after the problem), that walks the same process before and after:
  - **Today:** materials shared informally; no licence record; no review; no takedown path; no coverage view.
  - **With Navigator:** contribution → automatic checks (meaning-based duplicate check, exam-word flag) → reviewer checklist → licence on record → findable → takedown → coverage report for the coordinator.

  Also: name the proposed owners (Library, Academic Affairs) as proposals; reuse the Review and Insights screenshots; demo Review and Insights in the video (switch persona in the header).
- **Expected improvement:** the Administration fit becomes visible.
- **Effort:** 2–3 h for the deck, then the video script.
- **Risk:** none to the product.

### P1-2 Show the AI moment; report held-out evidence

- **Problem:** AI value is explained technically (BM25, RRF), not shown. The evidence slide reports development scores on checks the author wrote.
- **Evidence:** held-out P02, 「電晶體開關的門檻電壓要怎麼算？」: keyword mode finds nothing; hybrid lists R13 (MOSFET lab), R04 (threshold-voltage exercises) and R15 (study guide) first, with R01 and R03 next. Overall, on 25 new questions: 11 versus 18 with a right answer in the top three, and 0 of 11 off-topic questions answered.
- **Why it matters:** non-technical judges understand a before-and-after in seconds, and held-out numbers answer "isn't this tuned to your examples?"
- **Solution:**
  - A side-by-side slide (two screenshots) for P02.
  - On slide 11, add the held-out row: "25 new questions: semantic 18, keyword 11; off-topic 0 of 11 answered."
  - Keep the development scores as a footnote.
- **Expected improvement:** the clearest honest AI claim in the deck.
- **Effort:** 1–1.5 h.
- **Risk:** none.

### P1-3 Keep the held-out set in the repository

- **Problem:** the only evaluation set in the repository was also used for tuning.
- **Solution:**
  - Add the audit set as `eval/heldout.json`.
  - Add a runner (`harness/heldout.mjs`) that writes `eval/results-heldout.md` in both modes.
  - Report it in `npm test` without failing the build, and never tune on it.
- **Expected improvement:** a defensible answer to "are you overfitting?"
- **Effort:** 1–2 h.
- **Risk:** low.

### P1-4 Error boundary

- **Problem:** with no React error boundary, any render exception blanks the whole app.
- **Evidence:** a grep for ErrorBoundary finds nothing; two pages hit React error #185 during the build.
- **Solution:** one boundary around the routes, with a bilingual message and buttons to reload and go home (new keys in UI_COPY.md).
- **Expected improvement:** no blank screen during the demo or judging.
- **Effort:** 1 h.
- **Risk:** low.

### P1-5 Disclose browser-side permissions

- **Solution:** one sentence on About, in the privacy or "how search works" section: 「這個原型在瀏覽器內套用權限規則；正式部署會在伺服器端執行，未授權的內容不會傳到瀏覽器。」 Plus the slide 9 caveat from P0-5.
- **Effort:** 15 min.
- **Risk:** none.

### P1-6 Accessibility: the results list

- **Problem:** `.nv-results` has `role="list"` with `<article>` children, which axe rates critical.
- **Solution:** wrap each result in an `<li>` (or `role="listitem"`), or drop the list role.
- **Effort:** 15–30 min.
- **Risk:** low. Re-run the route check and axe.

### P1-7 Technical review is awaiting the author

Use the [20-item checklist](CONTENT_REVIEW_CHECKLIST.md). The author should examine each source, record a decision and approve any substantive change before editing. R10, R12 and R13 need lab-specific evidence. R16, R17 and R36 need bibliographic or terms checks. The 29 full texts retain their human-review notes and the four external records retain their description notes.

Use the [remaining 13 reviews](CONTENT_AUDIT.md#management-and-design-and-arts-review) for subject referrals. Record approval only for the exact revision actually checked. Any approved indexed changes require the regression steps in §5.

### P1-8 Student testing is pending

Use the [protocol](USER_TESTING_PROTOCOL.md) with 5–10 currently enrolled volunteers and a private copy of the [blank workbook](USER_TESTING_RESULTS.xlsx). Report completions, relevance, time and problems separately. Quotes require explicit permission. No interview or user result has been supplied.

---

## 4. P2: optional polish

| ID | Recommendation | Evidence | Effort | Risk |
| --- | --- | --- | --- | --- |
| P2-1 | Gate passes if any of the top 3 fused results has similarity ≥ τ, not only the first | Held-out P08: the correct R32 was rejected at 0.857 | 1 h + re-validation | Medium (changes validated numbers) |
| P2-2 | Tighten the listing of results that match only by meaning: require similarity ≥ max(τ, best similarity − δ) | 13% of top-five results came from an unrelated college | 1–2 h + re-validation | Medium |
| P2-3 | Cross-language: embed passages with their bilingual concept labels; recalibrate τ on development questions; consider separate same-language and cross-language thresholds | English → Chinese 2 of 7; best similarities 0.80–0.82 | 4–8 h + browser re-validation | Medium–high: after the competition unless the claim is kept |
| P2-4 | Typo tolerance for Latin-script terms (edit distance 1 against glossary aliases) | K01 "histgram equalisation" failed | 2 h | Low–medium |
| P2-5 | Pick excerpt sentences by meaning (precomputed sentence vectors) | E-ACC1: no excerpts in hybrid mode | 1 day | Medium: after the competition |
| P2-6 | Reduce density above the results: collapse the filter row into one 篩選 button; hide the 「同時搜尋」 list behind a toggle; skip an excerpt identical to the first snippet | One result visible at 1280 × 720 | 2–3 h | Low–medium (re-run the route check) |
| P2-7 | Hide the disabled "AI explanations" section in Settings | Clutter for a disabled feature | 15 min | Low |
| P2-8 | Home atlas preview: move the 「屬於」 label off the connector; draw the consent card in a jade tint | Screenshot | 30 min | Low |
| P2-9 | Split code per route; load KaTeX only when needed | Main bundle 891 KB (275 KB gzipped) | 2–3 h | Low–medium |
| P2-10 | Add a `<meta>` content security policy; upgrade vitest (dev) or add a note explaining `npm audit` | No CSP; 2 critical findings in dev packages | 1–2 h | Low |
| P2-11 | Self-host the fonts (offline demos, no Google request) | Fonts load from Google on every visit | 2 h | Low (ZIP size) |
| P2-12 | Code hygiene after the competition: ESLint; move inline styles into nv- classes; split the large pages | 432 inline styles; 200+ character lines | Ongoing | Low if gradual |
| P2-13 | `harness/embed.mjs`: one text per call, like the shipped vectors | Batches of 16, against rule 8b | 30 min + re-run | Low (Node baseline may move) |
| P2-14 | If the final ZIP is tight, drop the full-size figure originals (about 0.6 MB) and the older evaluation runs from the package | Source 2.3 MB + PDF 1.46 MB | 15 min | None |
| P2-15 | Freeze My Space (due dates, checklists); leave it out of the demo | Peripheral to the proposition | — | — |

---

## 5. Re-validation required after any search change (P2-1 to P2-5, P1-7 text edits)

1. Run `npm run data:build` and `npm run data:embed` if content changed.
2. Build the approved revision with `npm run build` and serve it locally with `npm run preview`. Run `node scripts/browser-test.mjs` against that version to refresh the browser query vectors and check model behaviour, cache and fallbacks.
3. Review the development-only calibration report from `node scripts/calibrate.mjs eval/vectors-browser.json`. Do not tune on the held-out set.
4. Run `npm test`, `npm run eval:hybrid`, `npm run eval:heldout` and `npm run eval:ai`. Compare baselines, leakage, citations and both independent evaluation files.
5. Run `npm run test:e2e` and `npm run test:e2e -- --hybrid` (contribute → review → searchable).
6. Run `npm run test:routes` with the corrected overflow measure (P0-2).
7. Update the numbers in PROJECT_STATE, the deck and DEMO_STRATEGY only from the new `eval/` files.

If there isn't time for all seven steps, don't change the engine: narrow the claim (P0-5) and leave the improvement for after the competition.

---

## 6. Do not change

| Keep | Why |
| --- | --- |
| No LLM in the competition build (D-55) | Trust, copyright and cost; quoting beats generating for a university audience. Explain the choice; don't apologise for it. |
| Abstaining when evidence is weak (the gate) | 0 of 21 off-topic questions answered: the strongest reliability property |
| Quoted excerpts with page or slide locators | Verifiable, honest, and different from chatbots |
| Permissions before ranking; leak tests | Correct design (disclose the browser limit) |
| Consent before the model download; integrity checks; keyword fallback | Privacy and robustness; improve the copy, not the rule |
| One search core for app and tests; `npm run eval:hybrid` | The tested code is the shipped code |
| Licence and provenance on every item; OpenStax as links only | Exemplary copyright handling |
| The jade visual direction, tokens and typography | Credible and consistent; polish, don't redesign |
| zh-TW and English parity | Complete and tested |
| Static deployment | Free, fast, judge-proof |
| The curated concept atlas | Don't invent AI edges to fill the legend |
| The product name and tagline | Keep the tagline as a vision; qualify it in the deck |
| The dataset's honesty | Don't invent resources or add content you cannot license to fill empty colleges |

---

## 7. Original planning estimates (superseded by the status table above)

| Day | Work | Output |
| --- | --- | --- |
| Sun 13 Dec | P0-1, P0-2, P0-3, P0-4 (app); P1-4, P1-5, P1-6 (small); `npm test`, route check (fixed), end-to-end both modes, browser test; deploy | Corrected app live |
| Mon 14 Dec | P0-5, P1-1, P1-2 (deck); P1-3 (held-out set in the repository) | Final deck (PPTX + PDF ≤ 1.8 MB) |
| Tue 15 Dec | P1-7 (Engineering review; notes only, unless errors are found); P1-8 if possible | Reviewed content; optional user evidence |
| Wed 16 Dec | Video (separate stage; semantic search on; Review and Insights shown) | Video ≤ about 5.5 MB |
| Thu 17 Dec | Final ZIP; clean Windows checkout from the ZIP; one real phone, plus Safari and Firefox if available | Submission archive |
| Fri 18 Dec | Buffer; submit by 18:00 Taiwan time | Submitted |

Search-engine proposals P2-1 to P2-5 remain deferred. No changes to retrieval or calibration are authorized in E.

---

## 8. Open decisions

- The author decides each Engineering item and any proposed content changes. Instructors or specialists should address issues outside the author’s remit.
- Confirm book editions, applicable publisher terms and the project code licence before redistribution.
- Student demand remains unmeasured. Report only observed sessions and include missing responses.
- Checkpoint F covers the release candidate. See [fresh QA](FINAL_QA_REPORT.md) and the [score comparison](FINAL_INDEPENDENT_AUDIT.md#why-the-keyword-scores-changed). The release manifest records the branch and actual deployment outcome. Video production is deferred.
