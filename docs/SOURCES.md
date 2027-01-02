# Sources

Order of authority when facts differ:

1. Cisco official exam topics (v1.1 PDF). Decides what is in scope. See OBJECTIVES.md.
2. The owner's CCNA textbook. Used as the reference for facts and as the model for writing style (WRITING-STYLE.md).
3. Cisco documentation and IETF RFCs.
4. Everything else in RESEARCH.md is background only.

## The textbook

Kept in `reference/` in the project folder, which is gitignored.

- **CCNA 200-301 Official Cert Guide, Volume 1**, Wendell Odom, Cisco Press, **2nd edition, copyright 2024**
  (ISBN 978-0-13-822963-4).
- **Volume 2**, 2nd edition, Odom, Gooley and Hucaby, copyright 2025. On 2027-01-02 a 1,924-page PDF holding both second-edition
  volumes was added to the owner's local `reference/` folder on the development machine. Its text cites the v1.1 blueprint and
  covers IP services, security, wireless and automation, including Terraform and generative AI. A copy on another machine may
  hold only an excerpt, so check what is present before assuming a topic is covered.
- Rule: use it for facts, and style where it covers an objective. Where it does not, or where it differs from the
  v1.1 PDF, the v1.1 PDF and Cisco documentation decide, and the difference is reported to the owner.

How it is read: text is extracted with a scratch tool outside the repo; pages are read as needed. It is never committed.

## Boson reference image

Screenshots of Boson ExSim-Max for 200-301 are in `reference/`. They show the
layout (title bar, question counter with percent correct, mark for review, lettered options, a Correct/Explanation panel, and a
bottom toolbar with Previous, Next, Show Answer, Notes, Print, Review Marked, End and Grade). The owner will supply more
screenshots. Used for look, flow and the shape of explanations only.

What it is used for:
- Checking each fact and each worked example's result.
- Learning the voice and structure for explanations.

What it is not used for: copying text, examples, figures, review questions or answers.
