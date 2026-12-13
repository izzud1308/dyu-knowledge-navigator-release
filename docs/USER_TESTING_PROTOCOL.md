# DYU student search study

**Facilitator guide · English · 5–10 currently enrolled Da-Yeh University students · No sessions recorded**

Use the [blank results workbook](USER_TESTING_RESULTS.xlsx) to ask whether students recognize the search problem, can open usable evidence and would use a service like this. This is a small formative study. Report individual experiences and counts, without generalizing to all DYU students. Allow about 15 minutes per person.

## Before the session

1. Invite volunteers who self-confirm current enrolment orally. Aim for different broad disciplines if possible. Never request proof, names, student numbers, contact information or a link between codes and identities. Avoid recording small groups that could identify someone.
2. Keep the blank template in the project. Save the working copy in private storage **outside the repository**. Use a random, unique code unrelated to the person. Do not record the raw personal query, a class section, a precise time of day, audio, video or screenshots.
3. Use the same build and facilitator device for all sessions. Note the build, browser and device class once in a private study log. Open a clean, temporary browser profile without a signed-in account. Use an unchanged demo catalogue and the default result filters. Do not upload files or add submissions.
4. Explain the two modes. Keyword + concepts is available immediately. With agreement, enable the optional browser model (about 135 MB on first download) and wait for **Hybrid** before timing. Declining the download is fine. If it fails, keep the fallback mode and record it. Never count model setup as task time.
5. Use **Switch demo persona** to select the fictional Chen (`P-CHEN`) for T1 and T2, then Linh (`P-LINH`) for T3. Start each task on Home with an empty search box. A demo identity sets permissions. It says nothing about the participant.

## Read aloud and obtain agreement

> I’m testing a student-built prototype with a small catalogue of demonstration material. I’m testing the search experience, and there is no grade. You can skip any task or question, stop, or ask me to discard your responses during the session. I will record anonymous task outcomes, times and comments for the project. I will use a quotation only with separate permission. Please leave out names, personal details and confidential course information. May I proceed?

If the student declines, end the session and record nothing. After agreement enter the code and **Yes** for voluntary agreement on Feedback. A broad discipline is optional. Let the student know that once anonymous results are combined without an identity key, tracing a response may be impossible.

## Three tasks

Give the prompts one at a time in this order. Let the student type or paste the fixed queries. Do not show the observation guide, suggest keywords, open a result for them or tell them whether a result is correct.

### T1 · Personal academic search

> Think of an academic topic you personally struggled to find learning materials for. Search for it in your own words. Open something you would use and point to the part that would help. If nothing helps, say so.

Allow reformulation for this task only. If the student cannot recall a topic or prefers not to share, mark **Skipped**. Do not substitute an invented task.

### T2 · Main demonstration

> Search using the exact text below. Open a source and point to a step that might bring out detail in the photo.

**照片太暗、對比度很低，怎麼讓細節變清楚？**

### T3 · English-language search

> Search using this exact question in English. Open a source and show where it explains the difference between the two methods. The source can be in any language.

**What is the difference between PVD and CVD?**

## Facilitator observation guide

Keep this section private until all three tasks are over. The examples are observations from the [browser-vector evaluation, Q24 and Q25](../eval/results-browser-hybrid.md), never student results.

| Task | What counts as evidence | What to watch for |
| --- | --- | --- |
| T1 | The student identifies a particular passage that addresses their stated learning need. | Distinguish an apparent coverage gap from difficulty finding, opening or interpreting a result. Record uncertainty when the cause is unclear. |
| T2 | A source explains a way to improve detail, such as histogram equalization. R31 page 4 suggests it. R37 slide 2 explains the problem and slide 8 shows the comparison. | A description of darkness alone does not explain a remedy. An equivalent supported passage also counts. |
| T3 | A passage contrasts material transport in PVD with chemical reaction in CVD. Q25 placed R09 slide 1 first. Slide 4 gives the comparison. | R21 pages 2–3 expand the abbreviations. A glossary expansion alone does not explain the difference. Distinguish finding a result from understanding it. |

Cross-language retrieval is limited to supported concepts and glossary mappings. Embeddings may help, but cannot guarantee a translation or an answer. The two modes each found a target in the first three results for only **2 of 7** English-to-Chinese [held-out questions](../eval/results-heldout.md). Q25 is a known demonstration query, so it cannot establish general English search quality. The catalogue covers 19 courses across three colleges. Search excerpts quote source sentences. The build uses no LLM.

## Recording each attempt

Use three consecutive **Tasks** rows per person with the same code. The coloured groups are writing space only. Use one **Feedback** row per person. Leave unused rows blank.

| Workbook field | Recording rule |
| --- | --- |
| Task and search mode | Choose T1, T2 or T3. Use **Hybrid** if ready, **Keyword** if deliberately off, **Fallback** if unavailable, or **Changed** if the mode switches during the attempt. Note the direction of any switch. |
| Elapsed seconds | Start on “begin” after giving the prompt and before input. Stop when the student points to evidence, gives up or reaches 180 seconds. Record whole seconds, including unsuccessful attempts. Record 180 on a timeout and note it. Leave time blank for skips and interruptions. |
| Completion | **Yes** if the student independently runs the requested search, opens a source and identifies a passage they think addresses the task in time. **No** for a completed attempt without that outcome, a timeout or help. **Skipped** means no attempt. **Interrupted** means a technical or external event prevented observation. |
| Relevant resource found? | Judge the identified passage against the guide independently of completion. Choose **Yes**, **No** or **Unsure**. A result title alone is insufficient. Leave blank for a skip or interruption. |
| Relevance (1–5) | After an attempt, ask the student to rate how useful the best material was for this task. 1 means no help, 3 partly useful and 5 directly useful. Use only the rating the student gives. Leave it blank if declined. |
| Source and difficulty | Use a resource ID and slide or page when available. Record a short observation such as difficulty choosing a result, reading a source, limited coverage or needing help. Avoid personal details. Do not infer a cause from a low score. |

## Two feedback questions

1. Would you use a platform like this for your university studies? Why or why not?
2. What would you change or add to make it more useful?

Record the answers separately. For each answer, read back any proposed anonymous quotation and ask permission to quote those exact words in the competition materials. Mark **Yes** only with explicit consent to that text. Otherwise mark **No** or leave blank and keep only a non-identifying summary. A blank never authorizes quotation. Do not publish sensitive details even with consent. Do not turn a paraphrase into a quotation.

## Close and report

- Offer to remove the student’s rows before ending. On withdrawal, discard all rows for the code. Close the entire temporary browser profile and clear its local session data before the next student. Keep completed records private and discard them after the agreed project use.
- Report the number of distinct consenting codes retained. For each task, use **Yes + No** as the completion denominator. Give skips and interruptions separately. For relevance, show Yes, No, Unsure and missing separately. Show median successful time and median provided rating with their respective sample sizes. Mark empty groups as unobserved.
- Separate modes if they differ. Describe the actual obstacles, including unsuccessful searches and negative feedback. Record how often a theme occurred only when supported by the rows. Fixed prompts, order, small sample, language familiarity and limited coverage restrict interpretation.
- Keep the following table blank until real responses are available. Never count the workbook’s empty rows as students.

| Task | Completed / attempted | Skipped / interrupted | Relevant yes / no / unsure / missing | Median successful seconds (n) | Median rating (n) | Main difficulty |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | | | | | | |
| T2 | | | | | | |
| T3 | | | | | | |
