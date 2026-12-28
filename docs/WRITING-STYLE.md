# Writing style

The text in this app is written like a good networking textbook: clear, patient, accurate, and in plain language. It should read as
if one careful author wrote all of it. It must not read like a chatbot.

## The reference

The owner's CCNA textbook sets the voice. Before the first batch, read its chapters for the objectives in that batch and note:
sentence length, how it introduces a term, how it uses examples and analogies, how it words warnings and rules of thumb, whether it
uses "you", how it writes numbers and commands. Record the findings in `docs/STYLE-NOTES.md` (own words, short, no quotations
beyond a few words). Then match them.

- Match its **voice, structure and level of detail**. Do not reuse its sentences, its examples, its figures or its questions.
  Write every explanation fresh, from understanding the topic.
- Facts are checked against the book. If the book and Cisco's documentation disagree, say so to the owner; do not choose silently.

## Rules

- Short, direct sentences. One idea at a time. Define a term when it first appears, then use it the same way every time.
- Say what happens and why. Show the working when there is any (subnet math, route selection, spanning tree election).
- Use concrete, specific nouns and numbers from the question. Documentation addresses only.
- Prefer the textbook's own terms and capitalisation (for example the exact names of protocol states and command keywords).
- Commands, output and addresses go in code formatting. Prose around them stays plain.
- No filler: no "it's important to note", "in today's world", "delve", "crucial", "robust", "seamless", "leverage", "navigate the
  landscape", "plays a vital role", "let's dive in", or "in conclusion". No rhetorical questions. No exclamation marks. No emoji.
- No stacks of three adjectives or lists of three for rhythm. No "not just X, but Y". Vary sentence length naturally.
- No hedging unless the fact is truly uncertain, and then say what is uncertain and why.
- Do not praise the reader or the question. Do not address "the candidate".
- Tables and bullet lists only where the text itself is a list or a comparison (for example TCP versus UDP).

## Check before a batch goes to the owner

1. Read three explanations aloud. If any sentence sounds like marketing or a chatbot, rewrite it.
2. Search the batch for the banned words above.
3. Check every claim against the book and the citation.
4. Confirm each wrong option has a specific reason.

## Example shape (invented, to show structure only, not content)

> **Why B is correct.** The router compares the destination address with every route in its table and uses the route with the longest
> matching prefix. ...
>
> **Why A is wrong.** ...
>
> **The idea behind it.** A routing table can hold several routes that all match one destination. ...
>
> **Remember.** Longest prefix first; administrative distance only breaks ties between routes of the same length.

## Notes from Jeremy's IT Lab, Day 1 video (transcript read 2026-12-27)

Only Day 1 was read, and it has no Boson question. Pattern of its quiz questions: he reads the stem, reads each option aloud,
says to pause the video, then gives the answer and goes through each option with one short reason for each wrong one, and ends by
restating the correct one. Our explanations keep that order (answer, why each wrong one is wrong, restate) in a fuller textbook
voice. Other days may include Boson questions and are still to be read.
