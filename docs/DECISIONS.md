# Decisions

| # | Decision | Why |
| --- | --- | --- |
| 1 | Single-file offline HTML, plain JS, no dependencies | Must run on a fresh locked-down work PC, same as the CLI trainer |
| 2 | Target 200-301 v1.1 only | Owner sits v1.1 before 2 Feb 2027; v2.0 is not a target |
| 3 | All questions written new by Claude, reviewed by the owner in batches | Originality and no copyright problems; owner spot-checks accuracy |
| 4 | Every question tagged with exactly one blueprint objective, a domain, and a JITL day | Needed for exam-weighted sessions, drill by day, and analytics |
| 5 | Session builder: exam style, by domain, by objective, by JITL day, any length | Owner practises in short work sessions and long home sessions |
| 6 | Two modes, exam and study | Strict simulation and learning are both needed |
| 7 | Question types: single, multi, drag-and-drop first; scenario types later | Matches the exam; scenarios come once the core works |
| 8 | No CLI simulation. Command and show-output questions are allowed as normal questions | The CLI trainer covers hands-on; these questions are still on the objectives |
| 9 | Explanations in simple language with the objective | Owner wants to learn from every answer |
| 10 | Analytics tab by domain, objective and JITL day | Show where to focus, weighted by exam impact |
| 11 | Progress in browser storage with backup download and restore | Same approach as the CLI trainer |
| 12 | Four sample UIs (2 Impeccable, 2 taste), then choose or replicate Boson | Owner wants to see options before committing to a look |
| 13 | Not on the website for now | Revisit after the app works |
| 14 | Public GitHub repo `CCNA-exam-sim` (was planned as private; changed 2026-12-27) | Owner chose to keep it public for now |
| 15 | Official Cisco v1.1 exam topics PDF is the source of truth for objectives | Scope and tagging must match what Cisco publishes |
| 16 | The owner's CCNA textbook is the reference for facts and the model for writing style | Owner wants textbook-like, in-depth explanations |
| 17 | Explanations are full walk-throughs: why right, why each wrong option is wrong, the concept | Owner wants to learn from every question |
| 18 | Plain, natural language; no chatbot phrasing (WRITING-STYLE.md) | Owner's requirement for readability |
| 19 | Exam mode is forward only and all-or-nothing; practice and study give partial credit | Owner's answers (2 and 3) |
| 20 | First question target is 600, split by domain weight | Owner's answer (4) |
| 21 | Notes on questions in study mode, stored locally and in the backup | Achievable with local storage only |
| 22 | JITL tags come from the public course outline | Owner's answer (1) |
| 23 | UI direction: the exam-window replica (sample 5) is the base; the owner wants to improve it. The other four samples were rejected | Owner's pick, 2026-12-27 |
| 24 | The sample is saved as `design/boson-style-sample.html` (one self-contained file, invented content). It is a starting point, not app code | So work can continue from any machine |
| 25 | Exam mode forward only was inferred from the owner's "no dont" on going back; not yet explicitly confirmed | Confirm before building exam mode |
| 26 (superseded by 28) | Voice and explanation layout follow Boson ExSim: plain paragraphs, no sub-headings or option letters, few em dashes | Owner found earlier question wording unnatural |
| 27 (no citations; still in force, owner does not care about citations, 2027-01-02) | No citations or reference links. Facts are checked while writing against the textbook, Cisco documentation and RFCs | Owner cares that the information is accurate, not that it is cited |
| 28 | Explanation rules rebuilt in EXPLANATIONS.md: four plain labels (Explanation, Incorrect answers, Commands, Key takeaway), no bold lead-ins; the Explanation opens with the answer as a fact and defines the topic, then teaches how it works and applies it; long, connected, natural paragraphs; floors of 350 to 500 words. Supersedes 26 and the length and layout rules in WRITING-STYLE.md Bold and italic allowed for clarity, within limits (worked steps bold the part each step changes). | Owner found explanations too short and thin on the technology, and asked for longer, more natural reads (2027-01-02) |
