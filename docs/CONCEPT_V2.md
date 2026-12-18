# Concept v2: the layer between courses (D-87)

18 Dec 2026. Replaces the headline, not the product.

## Position

> 知識導航與 TronClass 互補：TronClass 支援每門課的教學，知識導航負責跨課程的知識發現與保存。
> Navigator complements TronClass, which supports teaching in each course. Navigator keeps what teachers and students choose to share, with a licence and a
> review, and links it across courses through concepts.

## Why the change

- The old headline ("find DYU knowledge in everyday words") is the part competitors already advertise: TronClass's
  vendor describes an AI companion that answers from course content, and Uedu runs per-course AI assistants on a DYU
  portal. Leading with it invites "why not TronClass?".
- What no competitor documents is the layer *between* courses: who may reuse a shared item, under what licence, who
  reviewed it, and where else at DYU the same concept is taught. The product already does this (contribution wizard,
  review, provenance, Concept Atlas, coverage view); it was hidden behind the search box.
- An LMS closes a course at the end of the semester. Shared material should outlive it.

## The core loop

分享 Share → 審核 Review → 保存 Keep → 找到 Find

1. A teacher or student shares material and chooses the licence (contribution wizard).
2. A reviewer approves it with a six-item checklist (Review).
3. Licence, owner, access and review stay on record after the semester (provenance, coverage view).
4. Students in other departments find it by concept and open the exact page (search, Atlas).

## Relation to TronClass and the library (proposals, not partnerships)

- Files stay in TronClass. A teacher opts in per item ("allow sharing beyond this course"); Navigator indexes it,
  records the licence and links back. Not built: needs DYU's IT office and the vendor. The demo's LMS connector stays
  labelled as simulated.
- Proposed owners: the library for licence records and takedowns, Academic Affairs for the concept map. Neither has
  been contacted.

## What changes in this revision (kept small on purpose)

| Change | Where |
| --- | --- |
| Headline and lead say the new position | Home |
| A four-step "how knowledge stays" band with a link to the TronClass comparison | Home |
| A section 「與 TronClass 的分工」: division of roles, the opt-in bridge (proposal), proposed owners | About |
| Related-concept chips come only from results that can show why they matched | Search empty state |

Unchanged: search pipeline, τ, data, features, visual identity.

## Experiment (D-88, branch `experiment-bridge`)

- **Course bridge** on every course page: what the course assumes and where it leads, where DYU teaches those
  concepts, and the first material to read. Example: 數位影像處理 (Design and Arts) assumes 傅立葉分析, taught in
  工程數學 (Engineering).
- **LMS companion (simulated):** `#/companion/:id` shows Navigator as a side panel next to a generic course page:
  cross-course search, the course bridge, and what earlier cohorts shared. Linked from the course page and About.
