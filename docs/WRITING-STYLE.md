# Writing style

Questions and explanations must read as if a network instructor wrote them: clean, concise and natural. If a sentence sounds like
a chatbot, rewrite it.

## References

Two sources set the voice. Both are in the owner's `reference/` folder, which is gitignored. Match how they sound and never copy
their sentences, examples, figures or questions.

1. **Boson ExSim explanations** (screenshots). The main model for tone, wording and layout.
2. **The textbook** (Odom, Official Cert Guide). Used for facts, terms and capitalisation. Its teaching voice is clear but wordier
   than we want: keep the plain words, drop the run-up.

Boson's screenshots are for voice only. Do not write a question on the same scenario with the same set of options as one of them.

## How it sounds

- State facts directly, in the present tense: "HSRP elects one active router and one standby router."
- Lead with the answer. The first sentence says what is true about the question, with no introduction.
- Ordinary words. "Use", not "leverage". "Sends", not "is responsible for sending".
- Third person in explanations. Name the thing that acts: the router, the switch, the attacker. Stems may say "you" for actions
  ("You issue the following command on Router1").
- Full terminology on first use with the short form after it: "designated router (DR)".
- Short and medium sentences. Join two facts when that reads better than two clipped ones.
- Say each thing once. No closing summary that repeats the paragraph.

## Stems

- Plain and direct: "Which of the following statements are true regarding HSRP?"
- With output: "You issue the `show ip route` command on Router1 and receive the following output:" then the output, then the
  question in the stem.
- Device names are Router1, RouterA, SwitchA, HostA.
- The app adds "(Select the best answer.)" or "(Select 2 choices.)". Do not write it in the stem.
- Put command names in backticks. The app shows them in bold.

## Explanations

Plain paragraphs, no sub-headings, in this order:

1. Why the correct answer is correct, with the working if there is any. A short bulleted list is fine when a multiple-answer item
   has several true statements.
2. The background the reader needs to understand the topic.
3. One short paragraph for each wrong option (`why` in the data). Each one stands on its own and names what it is talking about:
   "In a VLAN hopping attack, ...", "Router1 is not the DR because ...". Never "option B" or "this answer": options are shuffled.

Length follows the question. A recall item needs a few sentences per paragraph. A troubleshooting item can run longer. Padding is
worse than being short.

## Avoid

- Em dashes. Use a full stop, a comma, a colon or parentheses. An en dash is for number ranges only.
- "It's important to note", "it's worth noting", "keep in mind", "essentially", "ultimately", "in summary", "in conclusion".
- "delve", "crucial", "vital", "robust", "seamless", "leverage", "utilize", "ensure that", "plays a key role".
- "not just X, but Y", "whether you're", groups of three adjectives, rhetorical questions.
- "honestly", "simply", "of course", praise, jokes, exclamation marks, emoji.
- Hints in stems or explanations about being tricky: "tempting", "the catch is", "here's why".

`node tools/validate.js` prints a warning for the dashes and phrases above. It cannot judge tone, so read the batch too.

## Check before a batch goes to the owner

1. Run the validator and clear its warnings.
2. Read three explanations aloud. Rewrite anything a person would not say to a colleague.
3. Check every claim against the book or Cisco documentation.
4. Confirm each wrong option has a specific reason.

## Notes from Jeremy's IT Lab, Day 1 video (transcript read 2026-12-27)

He reads the stem and each option, gives the answer, then gives one short reason for each wrong option.
