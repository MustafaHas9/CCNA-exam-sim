# Exam blueprint (200-301 v1.1)

**The official Cisco v1.1 exam topics document is the source of truth.** See [OBJECTIVES.md](OBJECTIVES.md) for the link, the date it
was last checked, and the full list. If anything here disagrees with that PDF, the PDF wins. The domain weights below are copied
from it.

| Domain | Name | Weight | Objectives |
| --- | --- | --- | --- |
| 1 | Network Fundamentals | 20% | 1.1 to 1.13 (13) |
| 2 | Network Access | 20% | 2.1 to 2.9 (9) |
| 3 | IP Connectivity | 25% | 3.1 to 3.5 (5) |
| 4 | IP Services | 10% | 4.1 to 4.9 (9) |
| 5 | Security Fundamentals | 15% | 5.1 to 5.10 (10) |
| 6 | Automation and Programmability | 10% | 6.1 to 6.7 (7) |

Cisco's page says the exam is 120 minutes. It does not publish the number of questions or the pass mark. Community estimates are in
[RESEARCH.md](RESEARCH.md) and are labelled as estimates wherever the app shows them.

## How the bank follows the blueprint

- A full exam draws questions in proportion to the weights: about 20, 20, 25, 10, 15 and 10 per 100 questions.
- The 600-question first target is split by weight, then adjusted so the objective with the most testable depth gets more:
  domain 1 about 120, 2 about 120, 3 about 150, 4 about 60, 5 about 90, 6 about 60. Within a domain, each objective gets a minimum
  of 5 questions and the rest follow how much the objective covers (OSPF, ACLs, VLANs, subnetting get more).
- Each question maps to exactly one objective. If a topic spans two, tag the one the stem tests.
- The validator prints coverage per objective and fails the build if any objective is under its minimum.
- Cisco says other related topics may appear. Questions on related topics are allowed but are tagged to the nearest objective and
  marked `related: true` so analytics can treat them separately.

## Jeremy's IT Lab (JITL) mapping

Each question also carries a `jitlDay` tag so a session can be built from one day or a range. The day list is collected from the
public course outline and stored in [JITL-DAYS.md](JITL-DAYS.md) (day number and title only, no course content). Where a day
covers a topic that no objective matches, or an objective is spread over several days, the question gets the single best day.
