# 0009. Space Opening

## Status

Accepted. Reverses the retirement of `Preloader.tsx` recorded in CONTEXT.md and DESIGN.md.

## Context

ADR 0001 added a handwritten "hello" preloader with a curtain exit; it was later retired so the interface mounted at once for the recruiter fast path. The owner asked for it back, redesigned for the space theme that the Orbital Backdrop (ADR 0008) introduced. Two problems with the old version: its "hello" path had no recorded source and appeared to trace a widely copied recreation of Apple's "hello" lettering, and its 14-unit stroke with white drop shadows broke the No Glow rule.

## Decision

1. **New lettering.** "hello" is a new hand-drawn path made for this site, one continuous stroke so a single pen point can write it.
2. **Look.** A still starfield of 46 fixed CSS dots on `void`, the word in a hairline `ink` stroke, and a cyan `signal` pen point riding the stroke, the only colour that moves. No glow.
3. **Exit.** The sky lifts on a shallow elliptical bottom edge with a 1px signal hairline, echoing the Earth limb of the Orbital Backdrop. Transform only, on `EASE_OUT_EXPO`.
4. **Timing.** Write 0.45 s, hold 0.05 s, lift 0.3 s, 0.8 s in all. It first ran 1.6 / 0.4 / 0.6; an audit on 30 Dec 2026 measured about 2.8 s before the page was clear, too long for a recruiter's first look. The Hero headline and its commit sweep start as the lift starts, so the page enters under the horizon.
5. **Guards.** It plays only on a fresh visit (`sessionStorage`), never with reduced motion or Save-Data, never on a deep link (any URL hash or `?case=`), and any click, key, wheel or touch skips straight to the lift. Scrolling is never locked, so a scroll skips and keeps scrolling. The decision lives in `src/lib/intro.ts`.

## Consequences

- A first visit costs about 0.5 s before the lift begins, against the 60–90 s recruiter scan in PRODUCT.md; repeat views in the session, shared deep links and the résumé QR flow to a case study see none.
- The overlay is `aria-hidden` and holds no focusable element, so assistive technology reads the page beneath from the start.
- LCP is measured on the page beneath the overlay; it was not re-measured with a production Lighthouse run for this change.
