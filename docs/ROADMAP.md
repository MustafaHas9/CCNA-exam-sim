# Roadmap

0. **Planning (now):** repo, these documents, owner's answers to the open questions.
1. **Research:** confirm the v1.1 objective list and exam facts from Cisco; collect the JITL day list; study the owner's description
   of Boson; choose fact-checking sources per domain. Output: finalised EXAM-BLUEPRINT.md and docs/JITL-DAYS.md.
2. **Sample UIs:** four mockups (2 Impeccable, 2 taste) of builder, question, results and analytics screens. Owner chooses.
3. **Foundation:** build script, loader, store, question schema, validator, session engine, scoring, minimal UI. First small
   question batch (about 30) to prove the whole loop.
4. **Question bank:** author in reviewed batches, domain by domain, heaviest first (3, then 1 and 2, then 5, 4 and 6). Validator
   coverage report guides what is missing.
5. **Analytics tab and results review.**
6. **Drag-and-drop, then scenario types.**
7. **Polish:** the chosen look finished, accessibility pass, backup and restore, README, release build.
8. **Later, maybe:** website Learn page, more question types, v2.0.

Each phase ends with tests passing, a built file opened in a browser, and the owner's sign-off.
9. **Explanation rewrite (next).** Rewrite the 600 explanations to EXPLANATIONS.md, by objective, heaviest domain first, shortest first. Needs the new data shape, validator floors and a UI that shows the four labels. Owner approves the three samples in EXPLANATION-SAMPLES.md before any batch starts.

Note: this roadmap predates the build. Phases 2 to 4 are done (sample UIs, foundation, first 600 questions).
