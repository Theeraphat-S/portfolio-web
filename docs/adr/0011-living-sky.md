# 0011. Living Sky

## Status

Accepted. Supersedes decision 7 of ADR 0010 ("still when the page is still") and its rejection of a continuous orbit animation.

## Context

The owner asked for the stars and planets to move on their own. ADR 0010 had rejected that for two reasons: idle frames re-blur the glass panels, and motion that starts by itself and runs past five seconds needs a way to stop it (WCAG 2.2.2).

## Decision

1. **What moves.** Stars twinkle, the Hero planets orbit the Sun (about one minute for Mercury, nine for Neptune), chapter planets turn 2° a second, the corona shimmers and Earth's clouds drift. Earth itself does not turn, so the Chiang Mai pin stays in view.
2. **A pause button** sits beside the language control in the Hero. It shows only when the sky really moves: not with reduced motion, Save-Data, no WebGL, or after the slow-frame ladder reaches one still per chapter.
3. **Cheap when idle.** Idle frames draw at about 30 fps and stop while a dialog covers the page or the tab is hidden. Only back-to-back scroll frames feed the slow-frame ladder.
4. **Copy stays clear.** A planet fades out before its orbit takes it behind the Hero copy at LG+, and drops to a third of its strength behind it on phones.

## Consequences

- The canvas now uses some GPU for as long as the page is on screen.
- `node scripts/check-journey.mjs` also runs twenty minutes of orbits and fails if a planet lights up behind the Hero copy.
