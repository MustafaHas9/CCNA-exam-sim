# Data model

Questions are data files under `src/content/questions/`, one file per domain or objective, in plain JavaScript objects (no JSON
fetching, since the app must run from `file://`). The build inlines them.

## Question

```
{
  id: "3.4-0012",            // objective-sequence, never reused
  objective: "3.4",          // exactly one blueprint objective
  domain: 3,                 // derived from objective, validated
  jitlDay: 22,               // number or null if no matching day
  type: "single",            // single | multi | dragdrop-match | dragdrop-order | testlet
  difficulty: 3,             // 1 to 4
  stem: "text, may include a code block",
  code: null,                // optional config or show output shown under the stem
  options: [ {id:"a", text:"..."} ],   // for dragdrop: items and targets
  answer: ["b"],             // ids; ordered ids for dragdrop-order; pairs for match
  pick: 1,                   // how many to choose (multi)
  explanation: [ ...blocks ],   // label "Explanation"; see EXPLANATIONS.md
  commands: null,               // label "Commands", blocks, only when the topic has commands
  takeaway: "...",             // label "Key takeaway"
  why: { a: "why wrong", c: "why wrong" },   // label "Incorrect answers", one entry per wrong option
  related: false,            // true if the topic is outside the 53 objectives but related
  batch: "2027-01-b03",      // authoring batch, for review tracking
  reviewed: false
}
```

Testlet: `{ type:"testlet", scenario:"text/code", items:[ question, ... ] }` (later phase).

## Attempt (one answered question inside a session)

```
{ qid, chosen:[...], correct:true, partial:0..1, ms:41200, flagged:false, at:"ISO date" }
```

## Session

```
{ id, mode:"exam"|"study", source:{kind, ids}, length, timerSeconds, startedAt, finishedAt,
  order:[qid...], attempts:[...], score, scaled }
```

## Progress (localStorage, key `ccnaPracticeExams.v1`)

```
{ version:1, sessions:[...], flagged:[qid], notes:{ qid:"text" }, settings:{...}, optionShuffleSeed }
```

- Every write is versioned; a migration function runs on load.
- Backup is a JSON file download of the whole object; restore validates the schema and then merges by session id (latest wins).
- Analytics are derived from attempts at read time, never stored separately.
