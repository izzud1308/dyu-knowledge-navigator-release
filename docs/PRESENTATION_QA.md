# Checkpoint D presentation QA

**Passed on 12 December 2026** for the Checkpoint D build. The revision uses a working copy of the supplied 12-slide deck. Keep both competition files private.

| Check | Verified result |
| --- | --- |
| Participant and privacy | Slide 1 has the exact requested presenter line for Izzudin Priyambodo, Electrical Engineering, Da-Yeh University, individual entry. The student ID occurs once per file, on the cover only. Neither the notes, properties, workbook, About page in either language nor public project files contain it. No group attribution or participant placeholder remains in the deck. |
| Story and governance | The 12 slides retain the original bilingual format. Slides 2–4 distinguish public documentation from an illustrative handoff. Slides 5–10 show Discovery, Repository, Atlas, licensing and review. Sign-in, roles, lecturer sharing, LMS links and access requests are simulated. Static files remain downloadable. Slide 12 makes deployment conditional on approval and server authorization. |
| Demonstrations | Local Chromium checks reproduced R37 slide 2, R31 page 4 and the R37 slide 8 figure. The supporting searches returned R24 page 2, R09 slide 1 and R33 page 3. On P02 the keyword mode withheld results. Hybrid ranked R13, R04 and R15 first. The browser used locally served, checksum-verified model files. |
| Search and tagging | [Held-out results](../eval/results-heldout.md) show 11/25 versus 18/25 top-three hits. Chinese paraphrases improved from 5/13 to 12/13. Both modes scored 2/7 on English-to-Chinese queries, withheld all 11 off-topic results and missed B01 by returning R29. The [tagging test](../eval/results-ai.md) showed the expected tag for 9/16 texts, no tag for 7 and 5 incorrect suggestions. The tests were author-written. No campus impact is inferred. |
| Editable PowerPoint | 938,817 bytes. All 12 widescreen slides have notes. Package, geometry and reimport checks passed. Both native tables and the slide 11 chart remain editable. The embedded worksheet and chart values agree. |
| PDF | 12 pages, 843,818 bytes against a 1,800,000-byte limit. All 197 text boxes and table cells matched the PDF after Unicode and whitespace normalization. All three link targets survived. Visual review at 1280 × 720 confirmed readable Chinese text and no clipped or overlapping slide content. |

The data build, all 12 project tests, TypeScript and the production build passed.

The PDF was exported with LibreOffice Impress and embeds Carlito, Caladea and Noto Sans CJK TC substitutes for the source fonts. Native Microsoft PowerPoint rendering was not tested. See the [rehearsal guide](DEMO_PLAN.md#4-competition-presentation) for slide references and the comparison steps.
