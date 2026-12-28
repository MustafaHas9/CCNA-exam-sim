# Architecture

Mirrors the CCNA CLI Trainer so the owner has one mental model for both projects.

- Plain JavaScript and CSS, no packages. `node tools/build.js` concatenates `src/` into a single `dist/ccna-practice-exams.html`.
- Modules use a small `define(id, deps, fn)` loader with layer rules; each source file starts with a one-line header comment.
- Layout (planned): `src/boot`, `src/util`, `src/store` (localStorage and backup), `src/engine` (session, scoring, selection),
  `src/analytics`, `src/ui` (views and styles), `src/content/questions`, `tools/` (build, validate, test).
- Questions are JavaScript data, not fetched JSON, so the app opens from `file://`.
- Forbidden in source: `fetch`, `XMLHttpRequest`, `eval`, `innerHTML =`, network APIs. Build DOM from text nodes.
- Randomness only through a seeded helper so tests are deterministic.
- Tests: unit tests for scoring, selection and analytics; a validator run as a test over the whole bank; a headless-browser smoke
  test when a browser is available.
- Build budget: warn at 4 MB, fail at 8 MB (bank text compresses well; revisit if it grows).
- Distribution: build locally, copy the one file. The built file is not committed.
