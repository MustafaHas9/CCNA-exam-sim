# UI direction

The final look should mimic Boson ExSim in feel: a focused exam window, question pane, item counter, timer, Previous/Next, Flag,
End Exam, and calm review screens. The owner will describe Boson's interface later.

## Plan

1. Build four **sample UIs** of the same screens (session builder, a question, the results, the analytics tab) as standalone
   HTML mockups with fake data:
   - Two designed with the **Impeccable** skill (as used for the website).
   - Two designed with the **taste** skill (design-taste-frontend, as used for the subnet trainer restyle).
   Give each skill the product brief: a professional exam simulator for network engineers, calm, dense, readable, not a game.
   Plus a **fifth sample**: a replica of the Boson ExSim look and feel, built from the owner's reference screenshot (look, layout and
   flow only; no Boson logo, name or wording). That makes five samples to choose from.
2. The owner picks one, or asks for a faithful Boson replica instead. If the owner's description of Boson is clear enough, the
   replica can be a fifth option.
3. The chosen design becomes the real UI; mockup code is throwaway and kept outside the app source.

## Built UI (2026-12-27)

The app now follows the owner's Boson screenshots: the window fills the browser, white question pane, native radio buttons and
checkboxes, correct answers highlighted yellow, grey toolbar with centred icons. Command output is grey Courier on white, as in
the screenshots, which replaces the dark terminal block asked for below. No vendor name, logo or wording.

## Constraints on any design

- Works at 1280 and 1920 wide and on a phone; fully keyboard operable; visible focus; light and dark.
- No web fonts from a server (inline or system fonts only); no external images.
- Long show-output and config blocks are monospace and scroll horizontally instead of wrapping.
- Calm tone: no confetti, no game scoring visuals.

## Visual requirements for every sample and the final UI

- **Diagrams** use Cisco-style network symbols (router, switch, multilayer switch, firewall, wireless AP and controller, server,
  PC, cloud, links with interface labels). They are drawn as original inline SVG in the standard networking style. Cisco's own icon
  files and logo are trademarked and are not copied or edited.
- **CLI text** (configurations, `show` output, prompts) is shown exactly as Cisco IOS prints it: monospace, `Router#` and
  `Router(config)#` style prompts, real keywords and spacing, in a dark terminal-style block. It is selectable text, not an image.
- Reference images supplied by the owner (the Boson screenshot) are kept outside the repo.

## Sample status (2026-12-27)

Five samples were built outside this repo in `/home/mhasnain/projects/ccna-ui-samples/` (sources in `src/`, built single files in
`dist/`). They share invented content (one original OSPF question, fake results and analytics) and differ in visual system and
layout shell:

1. Impeccable, "Patch Panel": wiring-closet world, light rack gray, label-tape surfaces, patch-cord colors per domain.
2. Impeccable, "Textbook": printed certification guide, paper and ink, ruled tables, running head.
3. taste, "Switchboard": dark graphite, one scope line above tabbed views, every rate shown with its counts.
4. taste, "Directory": light, question index beside the current record.
5. Exam-window replica: classic desktop exam window with the bottom icon toolbar, from the owner's screenshot.

The owner chooses one (or a mix). The mockup code is throwaway.

## Decision (2026-12-27)

The owner reviewed all five samples and did not like any of the four designed ones (Patch Panel, Textbook, Switchboard,
Directory). The exam-window replica (sample 5) is the base, with improvements to follow. Its file is kept at
`design/boson-style-sample.html`. More Boson screenshots are still to come; the owner will say which parts to change.
The other four are not kept in the repo.

Still required of any design: Cisco-style network symbols in diagrams (original drawings, not Cisco's files), all CLI text as
selectable Cisco IOS text with prompts, no vendor name or logo, and every rate shown with its counts.
