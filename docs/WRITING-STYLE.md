# Writing style

Questions and explanations must read as if a network instructor wrote them: clean, natural and plain. Stems are concise. Explanations are not: their depth and structure are set in [EXPLANATIONS.md](EXPLANATIONS.md), which wins over this file wherever they differ. If a sentence sounds like
a chatbot, rewrite it.

## References

Two sources set the voice. Both are in the owner's `reference/` folder, which is gitignored. Match how they sound and never copy
their sentences, examples, figures or questions.

1. **The textbook** (Odom, Official Cert Guide). The model for voice and depth of explanations, and for facts, terms and capitalisation.
2. **Boson ExSim** (screenshots). The model for how a question and its explanation look on the screen, and for the wording of stems. Not a model for how short an explanation is.

Boson's screenshots are for voice only. Do not write a question on the same scenario with the same set of options as one of them.

## How it sounds

- State facts directly, in the present tense: "HSRP elects one active router and one standby router."
- In a stem, get to the point. In an explanation, start with the topic (part 1 of EXPLANATIONS.md), not the answer.
- Ordinary words. "Use", not "leverage". "Sends", not "is responsible for sending".
- Third person in explanations. Name the thing that acts: the router, the switch, the attacker. Stems may say "you" for actions
  ("You issue the following command on Router1").
- Full terminology on first use with the short form after it: "designated router (DR)".
- Short and medium sentences. Join two facts when that reads better than two clipped ones.
- Do not repeat a point inside the same part. The closing Remember line is the only summary.

## Stems

- Plain and direct: "Which of the following statements are true regarding HSRP?"
- With output: "You issue the `show ip route` command on Router1 and receive the following output:" then the output, then the
  question in the stem.
- Device names are Router1, RouterA, SwitchA, HostA.
- The app adds "(Select the best answer.)" or "(Select 2 choices.)". Do not write it in the stem.
- Put IOS commands in backticks. The app shows them in the CLI font. Do not use backticks for anything else.

## Explanations

See [EXPLANATIONS.md](EXPLANATIONS.md): five parts (what this is, your question, why the other choices are wrong, configure and verify, remember), with length floors. This file keeps only the voice rules and the ban list.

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
