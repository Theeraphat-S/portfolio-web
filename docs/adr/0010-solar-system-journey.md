# 0010. Solar System Journey

## Status

Accepted. Supersedes decisions 1 and 4 of ADR 0008 (instrument-drawn Earth, one orbital pass) and removes the Chapter Atmosphere of ADR 0006 and ADR 0007. Decision 7 and the rejected orbit animation are superseded by ADR 0011. Decision 5 (the Hero around the Sun) and the planet in the chapter eyebrow are superseded by ADR 0013. The rest of ADR 0008 (hand-written WebGL, no dependency, loaded last, Save-Data) still holds.

## Context

The owner asked again for a space, universe and solar-system redesign. ADR 0008 had shipped a space backdrop under every existing colour rule, and it was too quiet to read as one: after the Hero, stars at under 25% opacity made each chapter look like any dark site, the hairline limb ran through the Hero links, and the Contact phone covered the Chiang Mai label.

## Decision

1. **One inbound trip.** Each chapter is a world, ordered from the outside in: the Sun and eight planets in the Hero, then Neptune, Saturn, Jupiter, Mars and Earth, ending on the Chiang Mai pin. The pairing lives in `src/data/chapters.ts` (`world`), and the chapter eyebrow, the story rail and the chapter menu show the same planet.
2. **Procedural, not photographic.** A fragment shader draws each body from noise, a lit side and a night side; Saturn's rings and their shadows are computed in it. It compiles to one small program per body, reads its noise from a texture, and links in the background: the first version was a single program with computed noise, and it froze a first visit for 3.9 s while Direct3D compiled it. Land on Earth comes from the 10.7 KB coastline file of ADR 0008, filled into a mask at load. No photo, no Three.js, no visitor theme switch.
3. **Colour belongs to the canvas.** Each body has one `--planet-*` token, used by the shader and the planet glyphs only. The Sun has a corona and Earth and Neptune a thin edge of air; these are the only glows. Controls keep blue, cyan and the No Glow Rule.
4. **The night side faces the copy.** Planets sit at the right edge, lit from the upper right, so text crosses their dark side. In the Hero the system scrolls with the copy, then zooms into Neptune.
5. **Hero rebuilt around the Sun.** The headline, summary and actions hold the left; the three projects move from a card on the right to a row below. Without WebGL the right side is empty sky and nothing else changes. On laptops with a short browser window (up to 800 px tall) the `short` variant tightens the spacing so both main actions stay above the fold.
6. **Phones get the journey too**, with their own smaller, fainter poses.
7. **Still when the page is still.** Rendering happens on scroll, resize and one 4.5 s entrance. Reduced motion and slow devices get one still per chapter instead of travel.

Rejected: texture photos (weight, and the reverted d3fe80a), a continuous orbit animation (it re-blurs the glass panels on idle frames and needs a pause control), and replacing the skill list with an orbit diagram (slower to scan).

## Consequences

- Scene chunk 9.64 KB gzip (was 5.98); initial JS 150.21 KB gzip. Phones now download the coastline too.
- Page length at 1440×900 in English goes from 12,008 to 12,207 px (13.6 viewports, inside the 14.6 budget).
- Scroll frame time, measured on 2026-12-22 in headed Chrome at 1440×900 (DPR 1, 144 Hz display, RTX 4060 laptop) on both production builds (7b19eee vs this change; Lenis linear scroll top to bottom in 3 s, 3 interleaved runs each): the median of per-run mean frame time is 6.95 ms before and 6.99 ms after, both pinned to vsync. With 4× CPU throttling it is 16.14 ms before and 16.68 ms after (+3%). The throttle does not slow the GPU, and no low-end phone was measured; the slow-frame ladder covers that case.
- Text contrast over the scene was sampled every 0.1 chapter in 24 px slices at 1440, 1920, 1366×650, 1024, 768 and 390/375 px, each in one or both languages. Copy stays at 4.5:1 (3:1 for large text) or better, apart from the decorative slash in the language button and the skill count at 1024 px, which was read while its card was still faded before its entrance, and the "Mobile" label at 1366 px (4.0:1), which sits on an opaque card, not over the scene.
- A first visit on the production build shows the same long tasks as before the change (one of about 125 ms), with a fresh shader cache.
- `node scripts/check-journey.mjs` checks that each planet stays in its chapter and never pops in.
