# UI direction

The final look should mimic Boson ExSim in feel: a focused exam window, question pane, item counter, timer, Previous/Next, Flag,
End Exam, and calm review screens. The owner will describe Boson's interface later.

## Plan

1. Build four **sample UIs** of the same screens (session builder, a question, the results, the analytics tab) as standalone
   HTML mockups with fake data:
   - Two designed with the **Impeccable** skill (as used for the website).
   - Two designed with the **taste** skill (design-taste-frontend, as used for the subnet trainer restyle).
   Give each skill the product brief: a professional exam simulator for network engineers, calm, dense, readable, not a game.
2. The owner picks one, or asks for a faithful Boson replica instead. If the owner's description of Boson is clear enough, the
   replica can be a fifth option.
3. The chosen design becomes the real UI; mockup code is throwaway and kept outside the app source.

## Constraints on any design

- Works at 1280 and 1920 wide and on a phone; fully keyboard operable; visible focus; light and dark.
- No web fonts from a server (inline or system fonts only); no external images.
- Long show-output and config blocks are monospace and scroll horizontally instead of wrapping.
- Calm tone: no confetti, no game scoring visuals.
