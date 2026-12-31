# AGENTS.md

Welcome to the **Portfolio-Web** repository!

This document provides instructions, operational standards, and context for AI coding agents working on this project.

---

## 🧭 Agent Skills & Governance

### Issue Tracker

GitHub Issues is used for tracking issues, enhancements, and specifications. See [`docs/agents/issue-tracker.md`](docs/agents/issue-tracker.md).

### Triage Labels

Canonical 5-role triage label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See [`docs/agents/triage-labels.md`](docs/agents/triage-labels.md).

### Domain Docs

Single-context repository layout using [`CONTEXT.md`](CONTEXT.md), [`DESIGN.md`](DESIGN.md), [`PRODUCT.md`](PRODUCT.md), and [`docs/adr/`](docs/adr/). See [`docs/agents/domain.md`](docs/agents/domain.md).

---

## 🛠️ Stack & Tooling

- **Smooth Scroll**: the Lenis provider is `src/components/SmoothScroll.tsx`; scroll helpers live in `src/lib/lenis.ts`
- **Icons**: IconMCP set in `src/components/icons/Icons.tsx` (outline, 16-unit grid; names match the old lucide ones) & custom Iconsax component sets

---

## 📜 Core Operational Rules for AI Agents

### 1. Data-First Single Source of Truth

- **Never** hardcode project descriptions, personal details, contact addresses, or metric numbers directly within JSX/TSX presentation components.
- All copy, stats, and achievements must originate from the centralized datasets in [`src/data/`](src/data/).
- The Dart in [`dartCodeSnippets.ts`](src/data/dartCodeSnippets.ts) is sample code and stays labelled as such; never put company code there.
- When adding or modifying project content, update both [`src/data/projects.ts`](src/data/projects.ts) and [`src/data/scrollytellingBeats.ts`](src/data/scrollytellingBeats.ts). If the change touches projects, jobs, dates or contact details, update both files in [`docs/resume/`](docs/resume/README.md) and rebuild the PDFs too.

### 2. The Zero-Shift Bilingual Rule

- The portfolio serves a dual Thai/English audience. Switching languages with `toggleLang` must **never** cause cumulative layout shift (CLS).
- Text containers subject to language switching must define appropriate `min-h-[...]`, flex alignment, and proportional line heights (`leading-normal` or `leading-relaxed`).

### 3. The 3-Beat Scrollytelling Pattern

- Flagship projects in [`EditorialCaseStudy.tsx`](src/components/sections/projects/EditorialCaseStudy.tsx) rely on a standardized 3-beat progression:
  1. `Presentation & Intake`: vitals form, WebView menu, or cart.
  2. `Deterministic Engine`: risk scoring, chat streaks, or the offline SQLite queue.
  3. `Persistence & Infrastructure`: REST submission, Profile API sync, or idempotent retry.
- [`PRODUCT.md`](PRODUCT.md) has the facts behind each beat and the claims to avoid.
- Each beat change must emit exactly one typed `BLoCStreamEvent` to [`LiveEventDock.tsx`](src/components/mobile-mockup/LiveEventDock.tsx), scrolling down or up. Scroll drives beats through [`useBeatScrub`](src/hooks/useBeatScrub.ts); see [ADR 0006](docs/adr/0006-scroll-driven-story.md).
- Keep the desktop page within its length budget (14.6 viewports at 1440×900): pinned scenes reuse existing scroll distance instead of adding to it, and nothing pins below `lg` or under reduced motion.

### 4. Component Hygiene

- Delete components that stop being used; git history keeps them. **Do not** bring back `Navbar.tsx`, `MobileMockup.tsx`, `ProjectCard.tsx` or `reactbits/` without explicit user instruction.
- `Preloader.tsx` is the space-themed opening ([ADR 0009](docs/adr/0009-space-opening.md)). Keep its guards: once per session, skipped on any click, key or scroll, on deep links, with reduced motion and with Save-Data.
- The active interface is governed by [`StoryProgress.tsx`](src/components/StoryProgress.tsx) and the Hero eyebrow control deck.

### 5. Accessibility & Motion Guidelines

- Wrap interactive motion in `useReducedMotion()` from `motion/react` where appropriate.
- Always provide accessible ARIA labels for buttons and state indicators.
- Preserve keyboard navigation and the `#main-content` skip link.
- Use `m.*` from `motion/react`, never `motion.*`: the app runs inside `<LazyMotion features={domAnimation} strict>` ([`SmoothScroll.tsx`](src/components/SmoothScroll.tsx)), so a `motion.*` component throws. `domAnimation` has no `layout`/`layoutId` or drag support; switch the feature pack to `domMax` before using them.
- Reuse the shared motion tokens in [`src/lib/motion.ts`](src/lib/motion.ts) (`EASE_OUT_EXPO`, `FADE_UP`) and `--ease-out-expo` in CSS. Animate transforms and opacity, not width/height/padding, and keep static status indicators still.

---

## 🧪 Verification Protocol (Mandatory Before Completion)

Whenever you edit or refactor code in this repository, you **MUST** run and pass all of the following verification commands before declaring a task complete:

```bash
# 1. Typecheck the TypeScript codebase
npx tsc --noEmit

# 2. Analyze code quality with ESLint
npm run lint

# 3. Verify code formatting with Prettier
npm run format:check

# 4. Run the tests and verify production bundle compilation
npm run build
```

If formatting issues are flagged, run `npm run format` to automatically apply Prettier rules.
