# CCNA Practice Exams

Offline single-file practice exam simulator for the CCNA 200-301 **v1.1** exam (last v1.1 test date 2 Feb 2027; v2.0 is not a
target). Plain JavaScript, no packages, no runtime dependencies, opens from `file://`. The owner is studying for the exam, so
technical accuracy of every question and explanation matters more than features.

Status: UI built and the bank holds 600 questions, 120 of them reserved for benchmark mode. Batches 02 to 26 await the owner's
spot-check (batch 01 is reviewed), and an AI agent has blind-solved batches 16 to 26. See `docs/AUDIT.md`. Read `docs/PRD.md` and `docs/ROADMAP.md` before starting anything larger than a small fix.

## Hard rules

- **No CLI simulation.** No terminal, no simulated devices, no hands-on tasks. Questions *about* commands and show output are fine
  when they meet an exam objective; they are ordinary questions with the output shown as text.
- **Every question is original.** Never copy from Boson, Cisco, Jeremy's IT Lab, braindumps or any other source. Write from the
  blueprint. See `docs/QUESTION-AUTHORING.md`.
- **Every question maps to one blueprint objective** (for example `3.4`) and carries a plain-language explanation. Questions
  carry no links. Audited questions name the textbook chapter, and only when the fact was checked there (owner decision).
- **Accuracy comes first.** If you are not sure of a fact, check the textbook and Cisco documentation or the RFC before writing
  it. If it still cannot be confirmed, leave it out and tell the owner.
- **Only the exam v1.1 blueprint is in scope.** Do not add v2.0 topics. The official objectives are in `docs/OBJECTIVES.md` and
  come from Cisco's v1.1 PDF; if they disagree with anything else in the repo, the PDF wins.
- **The owner's CCNA textbook is the reference for facts and for writing style.** Check each explanation against it, and write in
  its voice (see `docs/WRITING-STYLE.md`). Never copy its sentences, examples, figures or questions. Which book, and how it is
  provided, is recorded in `docs/SOURCES.md`.
- **No runtime network.** No fetch, no XHR, no CDN, no web fonts from a server. Everything is inlined into one HTML file.
- **No dependencies at runtime.** A build script may use Node's standard library only.

## Working agreements

- Private env notes live in `/home/mhasnain/projects/CLAUDE.md` (outside any repo). Never put the owner's email, IPs, usernames or
  Windows paths in this repo.
- `docs/QUESTION-AUTHORING.md` is the generation and validation guide, and `docs/COVERAGE.md` shows what is left to write.
- Target bank: 600 questions (domains 120, 120, 150, 60, 90, 60), 20% easy, 45% moderate, 35% hard, 120 reserved for benchmark
  mode. Do not quote benchmark questions to the owner unless asked.
- Work on a branch, open a pull request, and merge only when the owner says so. The repo is public (GitHub MustafaHas9/CCNA-exam-sim), so everything committed is public.
- Write the question bank in reviewable batches; the owner spot-checks. Report any fact you are not sure of rather than guessing.
- Prose that represents the owner's own work (README intro, about text) is drafted in chat for them to rewrite.
- Keep scratch files outside the repo. Do not commit the textbook or any copy or excerpt of it (the repo is public, and it is
  not ours to store).

## Commands

```
node tools/build.js         # writes dist/ccna-practice-exams.html (dist/ is gitignored)
node tools/validate.js      # checks every question against the schema and the blueprint
node tools/test.js          # unit tests
node tools/coverage.js      # writes docs/COVERAGE.md and dist/tracking.csv
node tools/blind.js <regex> # writes questions without the key for an independent solve; `check <file>` compares
node tools/review.js       # writes dist/review.md, every question with answers, for checking a batch
node tools/smoke.js [dir]   # browser test after a build; needs Playwright (global install, set NODE_PATH)
```
