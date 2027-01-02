# Explanations: the rules

This file is the only place that says how an explanation is written. If another document disagrees with it, this one wins and the
other one is wrong and should be fixed. It replaces the explanation sections of WRITING-STYLE.md and QUESTION-AUTHORING.md and
decisions 26 and 27 in DECISIONS.md.

## What went wrong before

The earlier rules told the writer to lead with the answer, say each thing once and keep a recall item to 80 to 150 words. The bank
averages 122 words. An explanation that short can only confirm the answer and dismiss the wrong ones. It cannot teach the
technology the question is about, which is what the owner wanted: the context, what the protocol or feature is and why it exists,
and then the question. The earlier rules also named Boson as the model and called the textbook "wordier than we want", the
opposite of the owner's brief.

## The goal

Someone who got the question wrong because they never learned the topic should finish the explanation knowing the topic. Someone
who got it right should still learn something they could be asked next time. The explanation is a short lesson that happens to
be attached to a question. It is not an answer key.

## The five parts

Every explanation has these parts, in this order. The app shows a heading for each one.

1. **What this is.** The technology, protocol or feature the question is about, explained as if the reader met it for the first
   time.
   - Say what it is, what problem it solves, and where it sits in a network.
   - Say how it works at the depth the exam needs: the roles, states, messages, defaults and numbers.
   - Name the neighbours a candidate confuses it with, and say how they differ.
   - This part is written from the topic, not from the question. It never mentions the answer choices. A reader could read it
     with the question hidden and still learn the subject.
2. **Your question.** Walk from the stem to the answer.
   - Point out the facts in the stem that decide it, and show the working: the arithmetic, the election, the routing decision, the
     line-by-line reading of the output.
   - Say why the correct choice is correct, naming it (never "option B").
3. **Why the other choices are wrong.** One paragraph for each wrong choice.
   - Say what the choice actually is. Most distractors are real things: say what they do and when they would be the right
     answer. That is how the reader learns the neighbours.
   - If the choice is simply false, say what is false and what is true instead.
   - Each paragraph stands alone and names the thing it talks about. Options are shuffled, so no "option B" or "the first
     choice".
4. **Configure and verify.** Only when the topic has commands. Show the configuration and the `show` command that proves it
   worked, with a few lines of sample output when the output is what the reader must recognise. Output is shown as IOS text.
5. **Remember.** One or two sentences: the rule to keep and the mistake to avoid.

A comparison table goes in part 1 or part 3 whenever three or more similar things are in play (for example the four STP
protection features, or Ansible, Puppet and Chef). The table is often the most useful thing in the explanation.

The app adds the objective number and title under the explanation. No links or citations are shown.

## Length

Length follows from the parts, so it is a check and not a target to pad toward.

| Question | Typical total | Floor |
|---|---|---|
| Recall or definition | 250 to 400 words | 200 |
| Apply, read output, troubleshoot | 350 to 550 words | 280 |
| Calculation or multi-step | 400 to 650 words | 300 |

Part 1 is at least 100 words. Tables and code do not count toward the floor. An explanation that is long because it repeats itself
fails review. An explanation under the floor fails review even when every sentence in it is true.

## Voice

The voice is a patient instructor writing a textbook section, in the manner of the owner's CCNA textbook: complete sentences,
plain words, terms defined on first use, and a worked example when a calculation or decision is involved. The textbook is the
model for voice and depth. Boson is a model for how the explanation looks on the screen, not for how short it is.

- Third person, present tense. Name the thing that acts: the switch, the router, the attacker.
- Full name on first use with the short form after it: "designated router (DR)".
- Explain why, not only what. "A router does not forward broadcasts, so..." beats "Use a helper address."
- Connect the topic to something the reader already knows before introducing a new term.
- Medium-length sentences. Short ones for the rule that matters.
- No chatbot phrasing. The ban list in WRITING-STYLE.md still applies: no "delve", "crucial", "robust", "leverage", "let's dive
  in", no rhetorical questions, no exclamation marks, no hints such as "tempting" or "the catch is".
- Never copy or closely paraphrase the textbook, Cisco documentation, Boson or Jeremy's IT Lab. Read for facts, then write.

## Accuracy

- Every fact in part 1 is checked against the textbook, Cisco documentation or the RFC before it goes in. A fact that cannot be
  confirmed is dropped, not softened.
- Part 1 is where wrong facts do the most damage, because the reader trusts it as the lesson. Review it first.
- Explanations for questions on the same topic must agree with each other. Where a topic has several questions, write or reuse one
  short fact sheet for it, and check each explanation against that sheet.
- Numbers, defaults, port numbers, timers and command names are verified, never remembered.

## Data shape

```
explanation: {
  about:  [ ...blocks ],        // part 1
  apply:  [ ...blocks ],        // part 2
  verify: [ ...blocks ] | null, // part 4
},
why:      { b: "...", c: "...", d: "..." },   // part 3, one entry per wrong option
takeaway: "...",                              // part 5
mistake:  "..." | null,                       // the common error, shown with part 5
```

A block is a paragraph (string), a bulleted list (array of strings), `{ code: [...] }` for IOS lines, or `{ table: [...] }`.
The validator will check that `about`, `apply` and `why` exist, that every wrong option has a `why`, that the word counts meet the
floors above, and that nothing in `about` names an option letter.

## Review

- Every batch: the writer reads each explanation aloud and rewrites anything a person would not say to a colleague.
- The owner spot-checks five explanations per batch. Part 1 is read against the textbook or Cisco documentation.
- The blind test (`tools/blind.js`) still checks the answer key. It does not check the explanation, so it is not enough.

## Rewriting the existing 600

The current explanations are kept until each question is rewritten. Rewrite by objective, heaviest domain first. The shortest
explanations (29 are under 80 words) and the questions that sit on topics with several questions go first. See ROADMAP.md.
