# Question bank audit, 28 December 2026

All 364 questions in batches 01 to 15 were checked. Each was solved from its stem with the options shuffled and the key hidden, the
answers were compared with the key, and then every explanation and wrong-answer reason was read. Results are stored per question in
`src/content/questions/audit.js`, and the gaps in [COVERAGE.md](COVERAGE.md).

## Result

- The key matched the independent answer for all 364 questions.
- 248 questions stay. Each now has a corrected difficulty, a common mistake, a key takeaway and, where the fact was found by
  searching Volume 1, a chapter.
- 116 questions are retired. Their answers are correct, but they are near-duplicates, definitions the bank does not need, or outside
  their objective. They are no longer asked. They stay in the files so that results of earlier sessions can still be shown. To bring
  one back, move its id from `retired` to `keep` in `audit.js` and retire another one of the same domain.

## Errors corrected

| Question | Problem |
|---|---|
| 2.1-0208 | Said an SVI with no live port is down/down. Only the line protocol goes down (Volume 1, chapter 18). |
| 3.5-0101 | Wrong-answer reasons described commands that were not among the options. |
| 3.4-0102 | Two wrong-answer reasons were in the wrong order. |
| 2.4-0101 | Typing error in the stem. |
| 4.6-0503, 4.6-1501 | DHCP server configuration. Objective 4.6 covers the client and relay only. Retired. |

## Recurring problems, and the rule each one adds

1. **Too much recall.** About 220 of the 364 questions asked for one fact, although most were rated 2 or 3. The target is 120 easy
   questions in the whole bank. Rule: rate by the number of reasoning steps, not by how obscure the fact is. New questions are
   moderate or hard.
2. **Generated families.** Four templates produced 21 questions that differ only in their numbers. Rule: no generators.
3. **Weak wrong options.** Some options came from an unrelated topic, for example port security as an API login method. Rule: every
   wrong option is something a candidate who half knows this topic would choose.
4. **Little evidence to read.** Few questions gave output from two devices or more than one possible cause. Rule: hard questions
   give evidence that rules out each wrong option.
5. **Thin areas.** WLAN GUI settings, IP Services, automation, IPv6 configuration, DHCP and ARP on hosts, and TCP/UDP behavior.
6. **Reasons out of step with options.** Rule: read each reason next to its own option after any edit.

## Expansion to 600

Batches 16 to 26 added 352 questions, which with the 248 kept ones makes 600. The checks on them:

- schema, unique stems, objectives, and a word comparison that found two near-duplicates, which were rewritten
- a script that recalculated the subnetting, longest-match, PoE and adjacency results of 20 calculation questions
- a search for a key term of each question in the Volume 1 chapter that it names. Thirteen references were corrected or removed
- correct answers that were much longer than the others were shortened

The word comparison finds similar wording, not similar ideas, and a key term in a chapter does not prove that the chapter covers every
detail.

A separate AI agent then solved all 352 questions from a copy without the key or the explanations. All 352 answers matched. It
reported four questions that needed a clearer assumption, some smaller wording points and two overlapping pairs. The wording was
corrected, and one question of each pair (3.3-1818 and 3.4-1820) was replaced. Those two replacements were written after the blind
solve and have not been through one.

**Open:** no person has reviewed batches 16 to 26, and the agent did not see the explanations.

## Limits of this audit

The checker also wrote many of these explanations, so it is not a second person's review. Volume 2 is available only as a 101-page
excerpt, so most of domains 4 to 6 and the wireless topics rest on general knowledge of the standards and Cisco documentation and
carry no chapter.
