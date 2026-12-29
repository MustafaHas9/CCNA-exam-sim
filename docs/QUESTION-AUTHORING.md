# Question authoring rules

## Originality

- Write every question from the blueprint objective, the owner's textbook for facts, and public documentation. Never copy or paraphrase Boson, Cisco, JITL,
  braindump or forum questions. If a question feels remembered rather than written, rewrite it.
- Do not reproduce JITL course content. The `jitlDay` field is only a tag.

## A good question

- Tests one objective. The stem is clear without the options.
- Matches exam difficulty: mostly applied (what happens, which command, which is true), some recall, a few multi-step.
- Distractors are plausible and each is wrong for a specific, statable reason.
- No "all of the above", "none of the above", trick wording or double negatives.
- Multiple-choice (pick N) states the number to pick.
- The CLI font is for Cisco IOS only: commands, configuration and command output. In a stem, option or explanation, put a command in
  backticks. In a question, `code` holds IOS lines, `data` holds other preformatted text such as JSON or a URI, and `table` holds
  values such as switch priorities. Addresses, links and other facts about the network are never put in `code`.
- When a question describes how devices are connected, give it a diagram (`exhibit`) with the icons in `src/ui/graphics.js`,
  never ASCII art. Label interfaces and addresses on the diagram. The diagram must not show anything that gives away the answer,
  such as a port state or a role that is being asked for. Recall questions need no diagram.
- Configurations and show output appear as text in a code block. Use documentation addresses (192.0.2.0/24, 198.51.100.0/24,
  203.0.113.0/24, 2001:db8::/32) and example names, never real devices.
- Command questions are fine when the objective calls for knowing the command or reading its output. No simulated terminal.

## The full standard (600-question bank)

This section is the generation and validation guide. Any session or model that adds questions follows it.

**Targets.** Domains 120, 120, 150, 60, 90, 60. Difficulty 120 easy, 270 moderate, 210 hard. Benchmark pool 120 (24, 24, 30, 12, 18,
12 by domain). [COVERAGE.md](COVERAGE.md) lists what is left for each objective and level. Write to that gap, not to the percentages.

**Difficulty.** Rate by reasoning steps.
- 1 easy: one fact.
- 2 moderate: apply a fact, read one output, or do one calculation.
- 3 hard: combine two or more facts, compare devices, or rule out plausible causes using the evidence given.

**Each question.**
- `audited: true`, `mistake`, `takeaway`, `ref` only when the fact was found in the textbook, `rel` for other objectives it uses.
- The explanation gives the answer, the steps in order (with the arithmetic or decision shown), the principle, and the commands to
  configure and verify where they apply.
- Each wrong option says why it is wrong here and, when useful, when it would be right.
- The stem states every assumption: mode, distance, version, what is already configured.
- Every wrong option is a mistake a candidate on this topic would make. None comes from an unrelated topic.
- Not a near-duplicate. New addresses or names do not make a new question. No generator functions.
- "Describe", "explain" and "compare" objectives get concept and scenario questions. "Configure and verify" objectives get
  configuration, output and troubleshooting questions.

**Each batch of 30 to 50.**
1. Run `node tools/coverage.js` and choose objectives with the largest gaps.
2. Check uncertain facts in the textbook, then Cisco documentation or the RFC. Drop what cannot be confirmed.
3. Write the batch file. Set `bench: true` on about a third of it until the pool is full.
4. Run `node tools/validate.js`, then `node tools/blind.js <id regex>`. Solve `dist/blind.txt` without opening the batch, save the
   answers and run `node tools/blind.js check`. Look into every difference and every question that was not clear-cut.
5. The bank is full at 600 (`tools/test.js` checks the sizes). For each new question, retire a weaker one of the same domain and,
   if possible, the same level: move its id to `retired` in `audit.js`. Never delete it, because earlier results refer to it. That list
   works for batches 01 to 15 and for later ones.
6. Run the tests, build, `tools/coverage.js` and the smoke test. Look at new diagrams on screen.

Lessons from the first audit are in [AUDIT.md](AUDIT.md).

## Explanation

Explanations are the main value of the app. Their voice and layout are set in [WRITING-STYLE.md](WRITING-STYLE.md): plain
paragraphs covering why the answer is correct, the background, and why each wrong option is wrong. The app adds the objective
underneath.

## Checking facts

- No links are stored or shown. A textbook chapter is named only when the fact was found there.
- Check facts against the textbook. Where it does not cover a topic, or anything is uncertain, check Cisco documentation or the
  RFC. Do not rely on braindumps or forums.
- If a fact cannot be confirmed, drop it or rewrite the question, and tell the owner.

## Review workflow

1. Author a batch (about 25 to 50 questions) per objective or domain.
2. Validator runs: schema, objective exists, no duplicate stems, answer index valid.
3. Owner spot-checks a sample and flags errors. Anything found wrong triggers a recheck of that whole batch.
4. Merge only reviewed batches. Record the review in the batch file header.

## Answer-position balance

Randomise option order at exam time. In the source file, spread correct answers evenly and never rely on a pattern.
