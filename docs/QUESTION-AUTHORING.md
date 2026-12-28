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
- Configurations and show output appear as text in a code block. Use documentation addresses (192.0.2.0/24, 198.51.100.0/24,
  203.0.113.0/24, 2001:db8::/32) and example names, never real devices.
- Command questions are fine when the objective calls for knowing the command or reading its output. No simulated terminal.

## Difficulty scale

1 recall, 2 understanding, 3 applied (typical exam item), 4 multi-step or troubleshooting. Aim for most of the bank at 2 and 3.

## Explanation

Explanations are the main value of the app. Their voice and layout are set in [WRITING-STYLE.md](WRITING-STYLE.md): plain
paragraphs covering why the answer is correct, the background, and why each wrong option is wrong. The app adds the references and
objective underneath.

## Citations

- Every question has at least one citation to public, authoritative documentation: Cisco documentation (cisco.com), IETF RFCs,
  IEEE standards, or vendor-neutral references.
- A citation is a title plus a URL, and where possible the section. Use stable URLs.
- Citations are checked in the research and review steps. If no authoritative source can be found, the claim is dropped or the
  question is rewritten.
- Do not cite braindumps, forums or paid courses.

## Review workflow

1. Author a batch (about 25 to 50 questions) per objective or domain.
2. Validator runs: schema, objective exists, citation present, no duplicate stems, answer index valid.
3. Owner spot-checks a sample and flags errors. Anything found wrong triggers a recheck of that whole batch.
4. Merge only reviewed batches. Record the review in the batch file header.

## Answer-position balance

Randomise option order at exam time. In the source file, spread correct answers evenly and never rely on a pattern.
