# Exam blueprint (200-301 v1.1)

Source of truth for domains is Cisco's published *CCNA 200-301 v1.1 exam topics* on cisco.com. **Verify the objective list against
the live document before authoring** (research step). Weights below are the published v1.1 weights.

| Domain | Name | Weight |
| --- | --- | --- |
| 1 | Network Fundamentals | 20% |
| 2 | Network Access | 20% |
| 3 | IP Connectivity | 25% |
| 4 | IP Services | 10% |
| 5 | Security Fundamentals | 15% |
| 6 | Automation and Programmability | 10% |

## How the bank follows the blueprint

- A full exam draws questions in proportion to the weights: about 20, 20, 25, 10, 15, 10 per 100 questions.
- Each objective (1.1, 1.2, ...) gets a minimum number of questions so no objective is empty; heavier domains get more.
- The tag `objective` is the primary key for analytics. Questions never map to more than one objective; if a topic spans two, pick
  the one the stem tests.
- The validator reports bank coverage per objective and flags any objective below its minimum.

## Exam facts to confirm in research

The real exam is about 120 minutes with roughly 100 to 120 items, mixed types, and a scaled score out of 1000 with an unpublished
pass mark. These must be confirmed from Cisco before they are written into exam mode as fact.

## Jeremy's IT Lab (JITL) mapping

The owner follows Jeremy's IT Lab CCNA course by day. Each question also carries a `jitlDay` tag so a session can be built from a
single day or range. The day-to-topic list is **not written here from memory**: it is collected in the research step from the
public course outline and saved in `docs/JITL-DAYS.md`. Only the day number and topic name are stored, never course content.
