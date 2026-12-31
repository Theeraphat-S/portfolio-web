# 0013. Work-First Hero and Case Study Stack

## Status

Accepted. Supersedes the pinned device of decision 6 in ADR 0006, and decision 5 of ADR 0010 (the Hero around the Sun) together with the planet in the chapter eyebrow.

## Context

On 2026-12-31 the owner asked for a redesign with more motion and named three references: React Bits, MotionSites and Atropos. The first screen showed a solar system but none of the work, so a recruiter had to scroll to see an app. The case studies ran as long pages beside a pinned phone.

The palette, the typefaces and the inbound trip through the planets stay.

## Decision

1. **The work is the first screen.** Three phones with the real demo screens stand in front of the Sun. Pointing at a project turns its phone to the front. The ring never turns by itself, except once as the opening lifts.
2. **Tilt only where nothing is typed or dragged.** The hero phones tilt with the mouse through Atropos 2.0.2 (MIT, no dependencies), with its shadow and highlight off. Atropos does not handle reduced motion, so it is only mounted for a mouse with motion allowed. The case-study phones and the contact form never tilt.
3. **Case studies stack.** On desktop each one is a screen-high card that holds for its three steps, then the next slides over it. This replaces the pinned phone and its scrolling list, and shares one stepper with the phone layout.
4. **One flap board.** BLoC names flip like a departure board. Names are English in both languages; Thai is never split into letters.
5. **No chapter eyebrows.** The rail and the menu name the chapter. Headings rise from behind a hairline instead.
6. **The skill table reads the projects.** A skill is marked for a project only when that project's own technology list names it, and a test checks the lookup.
7. **Our own code for React Bits ideas.** Its licence (MIT with the Commons Clause) forbids redistributing the components, and this repository is public. The stack, the flap board and the word lighting are written here with Motion. MotionSites sells templates, so it served as a reference for layout only.

Rejected: neon, glow, gradient text, custom cursors and shader backgrounds, which would compete with the solar system; a ring that turns by itself, which needs a pause control; stacking on phones, where a card is taller than the screen.

## Consequences

- One new dependency, `atropos`, last released in July 2023. Its instance keeps a `requestAnimationFrame` loop running while mounted.
- The desktop page is 13.5 viewports at 1440×900, inside the 14.6 budget. On a phone it is 18.0 viewports at 375×812, up from 17.0, because every remaining tool now shows its description.
- Frame time was measured on 2026-12-31 in headless Brave at 1440×900 on production builds, on the owner's Mac with a 60 Hz frame clock. Scrolling through the case studies holds a mean of 16.67 ms with no frame over 32 ms, with a 6× CPU slowdown, the same as before the change. No slow computer or phone was measured.
- Text over the planets was sampled in both languages at 1024, 1280, 1440 and 1920 px: 4.7:1 or better. The skill table and the academic reference sit on opaque cards because plain rows fell to 1.3:1 over Jupiter and 2.4:1 over Earth.
- The Chiang Mai label is hidden on a still sky, where the copy used to scroll over it.
- On short laptop screens (1366×650) the case-study phone shrinks to about half size.
