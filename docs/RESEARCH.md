# Research notes

Collected 2026-12-27 from web searches and Cisco's own site. Confidence is marked on each item: **official** (Cisco), **solid**
(several independent sources agree), **anecdote** (one person or a vendor's own claim; do not build on it).

Nothing here is copied exam content. Question banks listed below are for finding out what exists and what good questions look
like, not for copying. The project rule is that every question is written new.

## 1. The official sources

- **Exam topics v1.1 (official):** https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf
  Confirmed it is a 120-minute exam, six domains and 53 numbered objectives. Weights 20/20/25/10/15/10. It calls the list "general
  guidelines" and says related topics may appear and the list can change without notice. **official**
- **Cisco exam page:** https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html
  120 minutes, price listed as US$300 (or Cisco Learning Credits), links to the exam tutorial. **official**
- **Dates:** the last day to test v1.1 is 2 Feb 2027 and v2.0 starts 3 Feb 2027, per Cisco's blog. v2.0 has a different structure
  (reported as five domains) and is out of scope. **official** (blog), https://blogs.cisco.com/learning/stay-on-track-get-certified-before-the-ccna-refresh
- **What v1.1 changed:** a small update adding generative AI, machine learning and cloud network management, available from August
  2024. https://blogs.cisco.com/learning/understanding-the-updated-ccna-v1-1-with-ai-machine-learning-and-more **official**
- **Cisco Learning Network:** exam topics, study groups and an exam tutorial for the question formats.
  https://learningnetwork.cisco.com/s/ccna-exam-topics (loads; not read in full) **to do: read the exam tutorial page for the
  exact interface and question types**

## 2. What the real exam looks like

- Time: 120 minutes. **official**
- Number of questions: Cisco does not publish it. Sources say anything from about 75 to 120, most say roughly 100. **anecdote**
- Question types people report: single choice, multiple choice (pick N), drag and drop, simulation labs, and testlets. A Boson
  blog post (2011, old) says in a testlet you can answer in any order but cannot return after leaving it.
  https://blog.boson.com/bid/55766/7-Question-Types-on-Cisco-Certification-Exams **old, check against Cisco's tutorial**
- Going back to earlier questions: sources say you generally cannot revisit questions. **solid, but unverified against Cisco**
- Pass mark: often quoted as 825 of 1000. Cisco does not confirm a fixed cut score. **anecdote**
- Subnetting is the most common thing people say trips them up. **solid**

## 3. Practice exam products (to understand the standard we are matching)

- **Boson ExSim-Max for 200-301:** the most recommended practice exam on r/ccna. Product page and reviews:
  https://www.boson.com/exsim-max-for-cisco-200-301-ccna . Community view: harder than the real exam, with long explanations;
  scores vary (one person 66% first try, another averaging 78%). "Boson is the format and difficulty benchmark." **solid**
  We copy the *feel* (exam window, review, explanations) only. No Boson questions, wording or branding.
- **Jeremy's IT Lab practice exams:** opinions split. Some say harder than Boson, one said not worth the time. **anecdote**
- **Cisco U. exam review:** some say too easy. **anecdote**
- **Official Cert Guide (Wendell Odom, Cisco Press), volumes 1 and 2, 2nd edition:** companion site has several hundred practice
  questions; the book includes an exam topics cross-reference appendix. Useful for mapping topics to objectives and for citations
  (paid). https://www.ciscopress.com/store/ccna-200-301-official-cert-guide-volume-1-9780138229702 **solid**

## 4. Free question sources and what to take from them (style only)

- TechTarget: free quizzes, including one built from official Cert Guide questions.
  https://www.techtarget.com/it-infrastructure/quiz/12-official-practice-questions-for-the-CCNA-200-301-exam
- Computing for Geeks: states it has 450+ free questions with explanations. https://computingforgeeks.com/ccna-practice-questions/
- CBT Nuggets 10-question practice exam: https://cbtnuggets.com/blog/cbt-nuggets/ccna-10-question-practice-exam
- Udemy has many paid practice sets; quality varies a lot and many have few ratings. Many call themselves "real exam questions",
  which usually means braindump content. **Avoid; do not use as a source.**
- Braindump and "exam answers" sites (itexamanswers and similar) publish copied exam content. **Do not use or cite.**

Use of these: read a few to learn how stems are worded and how distractors are built, then write original questions from the
objective and public documentation.

## 5. Free study sources worth citing (citations in explanations)

Candidates for the `citations` field. All are public, authoritative, and link-stable. To be checked one by one in the authoring
phase; this list is only a starting point.

- Cisco documentation (cisco.com/c/en/us/support and docs): IOS command references and configuration guides.
- IETF RFCs (rfc-editor.org): IPv4 (791), private addressing (1918), TCP (9293), UDP (768), OSPFv2 (2328), DHCP (2131),
  IPv6 addressing (4291), NTP (5905), syslog (5424), SNMP (3411 family), JSON (8259), REST context, NAT terminology (2663).
- IEEE standards pages for 802.1Q, 802.1D/w, 802.3, 802.11 (some are paywalled; cite the public abstract).
- Cisco Learning Network articles and the Cisco blog.

## 6. Community and video sources

- **r/ccna** (Reddit): the main community. Common advice from many "I passed" posts: Jeremy's IT Lab videos plus Anki cards, then
  Boson practice exams, plus labs. Several passers say you cannot pass by memorising practice questions. **solid**
  Pass posts: https://redlib.hackliberty.org/r/ccna/comments/1l2o8gm/finally_got_my_ccna_today_my_experience
  (a mirror of Reddit; original thread lives on reddit.com/r/ccna)
- **Cisco Learning Network forums:** search there for "200-301" threads. I did not find a good thread through search; to do by
  hand.
- **Study resource roundup:** https://computerthings.substack.com/p/200-301-ccna-study-resources
- **Jeremy's IT Lab** (free, YouTube): the course the owner follows. Day-numbered. Day order seen in several sources: Day 1 Network
  Devices, Day 2 Interfaces and Cables, Day 3 OSI Model and TCP/IP Suite, Day 4 Intro to the CLI, Day 7 IPv4 Addressing part 1.
  Student note repos exist but only partial:
  https://github.com/0x0nullian/CCNA-200-301-Jeremy-s-IT-Lab-Course-Notes . Sources disagree on the length (60 vs 63 days) and
  later days vary by version. **The full list must be copied from the official playlist; see JITL-DAYS.md.**
- Other video courses people mention: Neil Anderson's CCNA, CBT Nuggets, Jeremy's Anki decks.

## 7. Things the research changed in the plan

- Objectives are now taken from the PDF itself (53, in OBJECTIVES.md). My earlier note guessed some wording; it is replaced.
- Exam facts we may state as fact in the app: 120 minutes, six domains with the weights. Everything else is labelled an estimate.
- Navigation rule on the real exam is not confirmed. Exam mode will follow the owner's decision (see DECISIONS.md) and be changeable.

## 8. Still to research

1. Cisco's exam tutorial page, to see the real question types and the interface (the owner can also describe Boson).
2. The official Jeremy's IT Lab playlist, for the day list (needs the owner to paste it or allow a fetch that works).
3. Per-objective source list: one primary Cisco or RFC page for each of the 53 objectives, before writing questions.
4. A look at a few free question sets (section 4) purely for style.
5. Reddit threads for exam-day detail on question mix and what the weakest candidates report. Only the original reddit.com pages;
   mirrors are used above only because direct access may be limited.
