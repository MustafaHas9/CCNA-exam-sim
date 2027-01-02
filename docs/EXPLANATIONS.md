# Explanations: the rules

This file is the only place that says how an explanation is written. If another document disagrees with it, this one wins and the
other one is wrong and should be fixed. It replaces the explanation sections of WRITING-STYLE.md and QUESTION-AUTHORING.md and
decisions 26 and 27 in DECISIONS.md. It was rewritten on 2027-01-02 after the owner found the first bank too short and too thin on
the technology itself.

## What went wrong before

The earlier rules told the writer to lead with the answer, say each thing once, and keep a recall item to 80 to 150 words. The bank
averages 122 words. An explanation that short can only confirm the answer and dismiss the wrong ones. It cannot teach the topic the
question is about, and it reads like notes. The owner wants a longer read that explains the technology, in natural language.

## The goal

Someone who got the question wrong because they never learned the topic should finish the explanation knowing the topic. Someone
who got it right should still learn something they could be asked next time. The explanation is a short lesson that happens to be
attached to a question. It is not an answer key.

## Labels

The app shows four labels, and only these. They are plain nouns, and nothing in the text is introduced by a bold lead-in such as
"What this means:" or "Key point:".

| Label | Holds | Shown |
|---|---|---|
| Explanation | The lesson: what the topic is, how it works, and how it answers this question | Always |
| Incorrect answers | One paragraph for each wrong choice | Always |
| Commands | The configuration and the `show` output that proves it | Only when the topic has commands |
| Key takeaway | The rule to keep, and the usual mistake, in one or two sentences | Always |

The app adds a green "Correct" or red "Incorrect" line above, and the objective number and title below. It shows no links or
citations.

## Explanation

This is the body of the lesson, in ordinary paragraphs. It is not a template with sub-parts, but it covers these things, roughly in
this order:

1. **Open with the answer as a fact, and say what the thing is.** The first sentence states what is true, in the words of the
   correct choice, and carries straight on into what the thing is and does. "A hub is a Physical layer device that, similar to a
   repeater, retransmits any traffic that it receives." The verdict and the definition arrive together.
2. **Say why the technology exists.** What problem it solves, and where it sits in a network. A reader who has never met it should
   be able to follow this paragraph.
3. **Show how it works**, as cause and effect: the roles, states, messages, timers, defaults and numbers the exam expects.
   "When the port stops receiving BPDUs, the switch assumes..." Show a sequence in words, and use a numbered list only when the
   steps really are a fixed list.
4. **Say what it is confused with**, and how it differs. Use a table when three or more similar things are in play.
5. **Apply it to the question.** Point to the facts in the stem that decide the answer and show the working: the arithmetic, the
   election, the routing decision, the output read line by line.

The explanation never uses "option A" or "the first choice", because options are shuffled. It names the thing.

## Incorrect answers

One paragraph for each wrong choice. Each paragraph starts with the name of the thing, so that it stands alone: "Root guard reacts
to the opposite problem." Most distractors are real features, commands or values, so say what the thing actually is and when it
would be the right answer. This is how the reader learns the neighbours. If the choice is simply false, say what is false and what
is true instead.

## Commands

Show the configuration and the command that verifies it, with a few lines of sample output when recognising the output is the
point. Everything is shown as Cisco IOS text with the prompt. One or two sentences can say what to look for in the output.

## Key takeaway

One or two sentences. The rule that settles this kind of question, and the mistake most often made. It does not repeat the
explanation.

## Length

The owner prefers a longer, more thorough read. These are the lengths the writer aims for. The validator checks the floors, and
tables and code do not count toward them.

| Question | Typical total | Floor |
|---|---|---|
| Recall or definition | 400 to 650 words | 350 |
| Apply, read output, troubleshoot | 500 to 800 words | 450 |
| Calculation or multi-step | 550 to 900 words | 500 |

The Explanation label alone is at least 200 words. A longer explanation is right when the topic needs it. An explanation that is long
because it repeats itself fails review, and so does one that is under the floor with every sentence true.

## Voice

The voice is a patient instructor writing a textbook section, in the manner of the owner's CCNA textbook, with Boson's plainness.
It reads like a person explaining something across a desk, not like a list of facts.

- Write connected paragraphs, with the reason for each fact next to the fact. "A router does not forward broadcasts, so..." Do not
  write strings of short fragments or bullet points where a sentence would do. Bullets are for a true list: steps, states,
  fields.
- Third person and present tense for how things work, naming the thing that acts. "You" is fine where the text talks to the
  reader or describes an action ("you issue the command on Router1").
- Medium-length sentences, with a short one for the rule that matters. Join two facts when that reads better than two clipped
  ones.
- Full name on first use with the short form after it: "designated router (DR)". Cisco's capitalisation, such as "Physical layer".
- Connect a new term to something the reader already knows before going deeper: a repeater for a hub, a post office for a router.
  An analogy is one sentence, not a paragraph, and it never replaces the technical explanation.
- Nothing is said twice inside the Explanation. The Key takeaway is the only summary.
- No chatbot phrasing. The ban list in WRITING-STYLE.md applies: no "delve", "crucial", "robust", "leverage", "let's dive in", no
  rhetorical questions, no exclamation marks, no emoji, no em dashes, and no hints such as "tempting" or "the catch is". Also none
  of: bold lead-in phrases, "It's important to note", "In summary", triplets of adjectives, or a closing sentence that
  restates the opening.
- Never copy or closely paraphrase the textbook, Cisco documentation, Boson or Jeremy's IT Lab. Read for facts, then write.

## Accuracy

- Every fact is checked against the textbook, Cisco documentation or the RFC before it goes in. A fact that cannot be confirmed is
  dropped, not softened.
- The Explanation is where a wrong fact does the most damage, because the reader trusts it as the lesson. Review it first.
- Explanations for questions on the same topic must agree. Where a topic has several questions, keep one short fact sheet for it
  and check each explanation against that sheet.
- Numbers, defaults, port numbers, timers and command names are verified, never remembered.

## Bold and italic

Bold and italic are allowed wherever they make the text clearer. They are a teaching tool, and they are used sparingly enough that
each one still means something. Bold is for marking *where to look*, and italic is for marking *which word carries the meaning*.

Use bold for:
- A term at the moment it is defined, once, at its first definition in the explanation: "**bridge protocol data units (BPDUs)**".
- The part of a value that a worked step is acting on. In a calculation, bold marks the digits, bits or octets that the current
  step inserts, changes or reads, so the reader can follow the value from one step to the next.
- The one value or word a line of output turns on, when the text then tells the reader to look at it.

Use italic for:
- A word that changes the meaning of a sentence: "loop guard responds to BPDUs that *stop* arriving, root guard to BPDUs that
  *arrive*", or "a hub does *not* forward based on MAC address".
- A word mentioned as a word and not used: "the word *guard* appears in all four names".
- A new term that is named in passing and not defined, or a title.

Rules:
- A few per paragraph at most. If most of a paragraph is bold, none of it is. Never a whole sentence.
- Never as a lead-in to a paragraph or a substitute for a label ("**Note:**", "**Key point:**"). The four labels are the only
  labels.
- Never only for decoration. Read the paragraph aloud: if the emphasis would not change how you say it, remove it.
- IOS text is never styled. Commands and output are shown exactly as a router shows them.
- In a worked calculation, the emphasis follows the step: each step bolds what that step changed, and the next step starts
  from the result with a new part bolded.

### Example of a worked step

Question 1.9-2002 asks for the modified EUI-64 interface ID of the MAC address 5C45.27A1.0B3F. Each row below bolds what its step
acts on:

| Step | Value |
|---|---|
| Write the MAC address as six bytes | 5C:45:27:A1:0B:3F |
| Split it in the middle, after the third byte | 5C:45:27 &#124; A1:0B:3F |
| Insert FF:FE in the gap | 5C:45:27:**FF:FE**:A1:0B:3F |
| Write the first byte in binary, and invert the seventh bit (the U/L bit) | **5C** = 0101 11**0**0, which becomes 0101 11**1**0 = **5E** |
| Put the new first byte back | **5E**:45:27:FF:FE:A1:0B:3F |
| Group in fours | 5E45:27FF:FEA1:0B3F |

## Data shape

```
explanation: [ ...blocks ],        // label "Explanation"
why:         { b: "...", c: "..." },   // label "Incorrect answers", one entry per wrong option
commands:    [ ...blocks ] | null,     // label "Commands"
takeaway:    "...",                    // label "Key takeaway"
```

A block is a paragraph (string), a list (array of strings), `{ code: [...] }` for IOS lines, `{ work: [...] }` for a worked calculation
in monospace, or `{ table: [...] }`. Inside paragraphs, list items, tables and `work` lines, `**bold**` and `*italic*` mark emphasis.
The app turns the markers into elements by building DOM nodes, never with `innerHTML`. They are not recognised inside `code`.
field is folded into the takeaway. The validator checks that `explanation` and `why` exist, that every wrong option has an entry,
that the word counts meet the floors, and that no text names an option letter, and that bold and italic markers are balanced and are not used as a lead-in.

## Review

- Every batch: the writer reads each explanation aloud and rewrites anything a person would not say to a colleague.
- The owner spot-checks five explanations per batch and reads the Explanation against a source.
- The blind test (`tools/blind.js`) checks the answer key only, so it is not enough.

## Rewriting the existing 600

The current explanations stay until each question is rewritten. Rewrite by objective, heaviest domain first. The 29 explanations under
80 words and the questions on topics that have several questions go first. See ROADMAP.md.
