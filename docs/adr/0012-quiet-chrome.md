# 0012. Quiet Chrome

## Status

Accepted. Supersedes decision 6 of ADR 0004 (scroll-linked timeline) and the headline fade in decision 5 of ADR 0006.

## Context

A design audit on 2026-12-31 found that the solar system and the working phone demos already carry the site, while the chrome around them had gathered decoration: arrows in circles inside buttons, frames around frames, underlines and hover colours on text that is not a link, and facts said two or three times. The owner approved fixing all of it.

## Decision

1. **One frame, one icon.** The `.bezel` tray and the `.cta-icon` circle are gone. A card has one border and a button has at most one bare icon.
2. **No false links.** Highlighted terms, company names and skill lists lose their underline, accent or hover state.
3. **Say it once.** The Capabilities and Experience headings come from `headline` in `src/data/chapters.ts` and no longer repeat the eyebrow. Metrics that repeated the header are removed, so Pinto has no metric strip. The second availability pill in Contact and the type badges and icons in Experience are gone.
4. **Two still elements.** The hero headline no longer fades with the scroll, and the experience line no longer fills. The runway, the backdrop, the chapter bridges and the progress family are the only scroll-linked layers.
5. **No frame-time claim.** The footer line "7.0 ms per frame" is removed. ADR 0010 measured it pinned to vsync on a 144 Hz display, so it described the monitor, not the site.

## Consequences

- The desktop page is 13.6 viewports at 1440×900, down from 13.8 and inside the 14.6 budget.
- `Iconsax.tsx` had one icon left in use, so the file is deleted. `Icons.tsx` is the only icon set.
- Switching languages moves nothing at 375, 768, 1024 and 1440 px. The hero location line used to add 16px in English at 375 px.
