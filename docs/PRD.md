# Product requirements

## Goal

A practice exam simulator that closely reflects the CCNA 200-301 v1.1 exam in topics, objectives, difficulty and feel, and that
runs as one HTML file on any fresh computer with a browser.

## Users

One primary user, studying for the exam, practising mostly at work in short bursts and at home in longer sessions. Work PC is
Windows with Edge and no Python or admin rights, so nothing may need installing.

## Goals

1. Questions that match the exam's objectives, weights and difficulty.
2. Flexible sessions: exam style, by domain, by Jeremy's IT Lab (JITL) day, any length.
3. Two ways to practise: strict exam mode and study mode (see EXAM-MODES.md).
4. Explanations that are in depth and worth reading, written in the voice of the owner's CCNA textbook: why the right answer is
   right, why each wrong answer is wrong, and the concept behind it, with a citation and the objective on every question.
5. An analytics tab showing performance by domain and objective, plus trends.
6. Works offline from a single file; progress saved in the browser with backup and restore.
7. A look and feel that mimics Boson ExSim. The final design is chosen from sample UIs (see UI-DIRECTION.md).

## Non-goals

- No CLI simulation, no terminals, no labs (the CCNA CLI Trainer covers that).
- No accounts, servers, sync or analytics sent anywhere.
- No v2.0 content.
- Not hosted on the website for now (revisit later).
- Not a copy of Boson, Cisco or any braindump content.

## Content requirements

- All questions written new, in batches, reviewed by the owner. Facts are checked against the owner's textbook; style follows it.
- Each question has: blueprint objective, domain, JITL day tag, type, difficulty, stem, options, answer, plain-language explanation,
  citations. See DATA-MODEL.md.
- Question types: single choice, multiple choice (pick N), drag-and-drop (matching or ordering), and later scenario types
  (testlet, show-output interpretation as text). Command and show-output questions are allowed as ordinary questions.
- Bank size target: enough for several full exams without repeats (first target 600, split by domain weight (see EXAM-BLUEPRINT.md)).

## Feature requirements

- Session builder: choose mode, source (all, domain, objective, JITL day, weak areas, flagged), length (any number, presets such as
  10, 25, 50, 100), and timer on or off.
- Exam mode: timed, no feedback until the end, forward only (no going back), flagging, all-or-nothing scoring on multi-answer items.
- Quiz and practice modes: partial credit on multi-answer items.
- Quiz and practice sessions: partial credit on multi-answer items.
- Study mode: instant feedback and explanation after each answer, optional timer, and a personal note on any question.
- Results: score, domain breakdown, per-question review with your answer, the correct answer, explanation and citations.
- Analytics tab: see ANALYTICS.md.
- Pause and resume a session; survive a reload.
- Backup download and restore of all progress as a file.
- Keyboard accessible, readable at 100 percent zoom on a work monitor, works in Edge, Chrome and Firefox.

## Quality requirements

- Accuracy: every question reviewed against its citation. Wrong answers in the bank are the worst bug.
- No duplicates: validator flags near-identical stems.
- Distribution: the bank follows the blueprint weights (see EXAM-BLUEPRINT.md).
- Size: single HTML file; target under 5 MB.
