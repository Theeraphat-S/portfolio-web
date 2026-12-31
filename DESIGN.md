---
name: Theeraphat Srimontha Portfolio
description: High-performance mobile systems engineering showcase
colors:
  primary: "#5a86ff"
  signal: "#40dcff"
  status-emerald: "#10b981"
  bg-void: "#060a12"
  surface: "#0f192c"
  surface-raised: "#17233b"
  text-primary: "#f3f6fc"
  text-secondary: "#bdc7d8"
  text-muted: "#94a1b9"
  border-line: "#2d3b57"
typography:
  display:
    fontFamily: "Outfit, IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.5rem, 7vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Outfit, IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.5rem, 4vw, 2.65rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Outfit, IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Outfit, IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, IBM Plex Sans Thai, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.bg-void}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.bg-void}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-outline-hover:
    backgroundColor: "rgba(64, 220, 255, 0.05)"
    textColor: "{colors.signal}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  card-editorial:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
    padding: "20px 24px"
---

# Design System: Theeraphat Srimontha Portfolio

## Overview

**Creative North Star: "The Avionics Instrument Deck"**

The visual language of Theeraphat Srimontha's portfolio functions as an advanced flight deck for high-reliability mobile engineering, organized as a **scroll-led narrative journey**. Rather than treating software as abstract styling, the interface mirrors the precision, predictability, and tactile certainty of avionics instrumentation: deep blue-black backgrounds (`#060a12`), layered midnight surfaces (`#0f192c`/80%), 1px laser-etched borders, and razor-sharp typographic telemetry. Every element conveys intentional control—deterministic states, measured frame budgets, and zero unnecessary visual noise.

Primary Blue (`#5a86ff`) carries actions and key text, while Electric Cyan (`#40dcff`) is the signal color for motion and live state across the dark expanse, highlighting system vitals, active state channels, and verified metrics. Typography balances geometric authority with technical clarity: bold, monumental display headlines (`Outfit`) paired seamlessly with Thai humanism (`IBM Plex Sans Thai`) and unyielding monospace data streams (`JetBrains Mono`). Micro-interactions—from Lenis smooth scrolling and slab buttons to a ring of three phones and case studies that stack like cards—are engineered with custom cubic-bezier easing (`0.16, 1, 0.3, 1`) to deliver a true 60–120 FPS feel.

**Key Characteristics:**

- **Obsidian Dark Void**: Total immersion in deep slate-black surfaces (`#060a12` to `#17233b`) that direct immediate focus to project artifacts.
- **Scroll-Led Story Progression**: Continuous narrative journey where technical depth unfolds through three stacked case studies and live BLoC stream mutations.
- **Laser-Etched Precision**: Restrained 1px borders with subtle linear gradient transitions that outline containers without visual weight.
- **Instrument Telemetry**: Monospace timestamps, sub-millisecond ping metrics, and status pulse indicators that ground claims in living system truth.
- **Slab Rule**: The slab means "you can press this". Only controls (buttons, chips, jump links, form fields, linked contact tiles) have a drawn 1.5px `edge` outline (`#5a6d96`, 3:1 or better on void, surface and raised) and sit on a solid offset block in `slab` (`#2b4275`, `--shadow-hard-*`, no blur). Controls use an 8px radius, not pills. Hover lifts the control off its slab by 1–2px, and press sinks it into the slab (`translate(2px, 2px)`, shadow removed). Neither moves under reduced motion. Content containers (cards, tiles, panels, case studies) never carry a slab: they are a 1px `line` hairline on `surface`, so a block that casts a shadow is always clickable. Use `.chip` for toggles, tags and jump links, and `.badge-live` (emerald outline on a faintly tinted fill, no slab) for availability status. The structure is borrowed from neo-brutalist UI, but the colors stay Midnight Circuit.

## Colors

**Theme: Midnight Circuit.** A blue-black canvas cut with Primary Blue and Electric Cyan. Tokens live in the `@theme` block of `src/index.css` (`void`, `surface`, `surface-raised`, `primary`, `signal`, `ink`, `muted`, `line`); the Tailwind `zinc`, `cyan`, `sky` and `blue` ramps and `white` are re-tuned to the same blue-slate family, so stock utilities inherit the theme.

### Primary

- **Primary Blue** (`#5a86ff`, `primary`): Primary buttons, links, the active story step, key metric values and the hero accent line. Buttons use `void` text on blue (≈5:1).

### Secondary

- **Electric Cyan** (`#40dcff`, `signal`): Motion and live state only — hover and focus states, the DevTools dock dot, the active chapter dot, the rule over the chosen project in the hero, every progress fill (scroll bar, story rail and beat stepper) and the beat-commit light on the case-study phone. A control that is blue at rest turns cyan as a whole on hover: text, border and tint together.

### Tertiary

- **Telemetry Emerald** (`#10b981`): Availability status only: the one "Open for roles" pill in the hero. The contact headline already says it, so there is no second pill there. It does not mark live streams, metrics or outcomes.
- **Rose**: Form validation errors and failed actions only (the contact form, a failed copy). Destructive controls stay neutral.
- **Categories** (e.g. the case study analysis cards) are told apart by label, icon and position, never by extra hues; there is no per-project accent color.
- **Planets** (`--planet-*`): one color per body, for the Orbital Backdrop and `PlanetGlyph` only. Never on controls, text or cards.

### Neutral

- **Void** (`#060a12`, `void`): Global canvas.
- **Surface** (`#0f192c`, `surface`): Sections and cards; glass cards use it at 80% with 20px blur.
- **Surface Raised** (`#17233b`): Popovers, modals, drawers, nested elements.
- **Deck aliases**: `deck` and `deck-head` alias `surface`; `deck-bar`, `deck-well` and `dock` alias `void`. They exist as names only, so the canvas keeps three steps (void, surface, surface-raised) plus translucent white overlays. `device-glass` (`#05060a`) belongs to the device hardware.
- **Ink** (`#f3f6fc`, `ink`): Headlines and primary text.
- **Secondary Text** (`#bdc7d8`, `zinc-300`): Supporting narrative copy.
- **Muted** (`#94a1b9`, `muted` / `zinc-400`): Descriptions and secondary data.
- **Line** (`#2d3b57`, `line`): Card borders and section dividers.

### Named Rules

**The 80 / 15 / 5 Rule.** Roughly 80% dark canvas and space, 15% surfaces and gray text, 5% blue and cyan. Accent color that spreads past that loses its pull.
**The Blue Acts, Cyan Moves Rule.** Blue marks what is important or clickable at rest; cyan appears only when something moves, is hovered, or is live. Never set long body copy in either.
**The No False Link Rule.** Only links and controls look or behave like them. Highlighted terms inside copy are `ink` at 500 with no underline, company names are `zinc-400`, and static text, cards and panels have no hover state.
**The No Glow Rule.** Nothing glows: no text-shadow, colored box-shadow or colored drop-shadow on headlines, buttons, dots or cards. Depth comes from the void, surface and surface-raised steps plus hairlines. The case-study beat commit is the one lit moment, and it lights with opacity, not a halo. The Orbital Backdrop canvas is the one exception: the Sun's corona and the thin air on Earth and Neptune.
**The Telemetry Heartbeat Rule.** Emerald (`#10b981`) is reserved for the availability status, never decorative text, metrics or live streams (those are cyan).
**The Zero-Shift Bilingual Rule.** All text containers supporting Thai and English apply balanced line-heights, flex alignment, and explicit min-heights so toggling languages causes no layout shift.
**The Sticky Viewport Budget Rule.** Pinned demonstration viewports never exceed `calc(100vh - 6rem)`.

## Typography

**Display Font:** Outfit, with IBM Plex Sans Thai and sans-serif fallback  
**Body Font:** Outfit, with IBM Plex Sans Thai and sans-serif fallback  
**Label/Mono Font:** JetBrains Mono, with IBM Plex Sans Thai for Thai glyphs (JetBrains Mono has none)

**Character:** Technical elegance meets geometric structure. Clean Latin letterforms harmonize naturally with IBM Plex Sans Thai for bilingual recruiter readability, while JetBrains Mono provides surgical engineering accuracy.

### Hierarchy

- **Display** (600 SemiBold, sentence case, no trailing period, `clamp(2.5rem, 7vw, 6.5rem)`, line-height `1.2`, letter-spacing `-0.035em`): Monumental hero statement and headline anchors. The leading is set for Thai (stacked vowels and tone marks need it) and used for both languages, so toggling never changes the headline's height.
- **Headline** (600 SemiBold, sentence case, `clamp(1.5rem, 4vw, 2.65rem)`, line-height `1.15`, letter-spacing `-0.025em`): Section titles and philosophical declarations.
- **Title** (600 SemiBold, `1.125rem` / `18px`, line-height `1.3`, letter-spacing `-0.015em`): Card titles, project titles, and modal headers.
- **Body** (400 Regular, `1rem` / `16px`, line-height `1.6`, letter-spacing `normal`, max-width `65-75ch`): Narrative descriptions, case study explanations, and career history.
- **Label** (500 Medium mono, `0.75rem`–`0.8125rem`, letter-spacing `0.02em`, sentence case): System specs, project tags and telemetry labels. Only literal code tokens (BLoC event names such as `FORM_VALIDATED`) stay in capitals.

Weights stop at 600. Hierarchy comes from size and color, not from heavier weights or capitals. Descriptions are 14px or larger; 12px is for labels, dates and captions.

### Named Rules

**The Say It Once Rule.** A chapter heading says what only this portfolio can say (`headline` in `src/data/chapters.ts`), never the chapter's own label. A metric strip holds only facts that the header above it does not already state, and a project with none has no strip. A figure that improved names what it improved from (`3–5 min, was 10–15`).  
**The Date Range Rule.** Years join with an unspaced en dash (`2022–2026`), months with a spaced one (`Mar – Aug 2026`). Headings, labels and short descriptions end without a period.  
**The No Eyebrow Rule.** A chapter opens with its heading. The rail and the chapter menu already name it, so there is no number, label or planet line above it. Only the 3 story steps keep a number (`01 Form & BLoC intake`), because the sequence is the story.  
**The Mono Is For Data Rule.** JetBrains Mono sets short tokens from a system: code and event names, telemetry labels, dates beside a label and the reference's email. Anything with a verb (descriptions, notices, helper text, subtitles), status pills, places, skill lists and metric values are set in Outfit, so mono keeps meaning "this came from the system".  
**The Dual-Script Baseline Rule.** Thai and Latin typefaces must share proportional leading and word-break rules (`overflow-wrap: break-word`, `word-break: break-word`) to prevent jagged layout shifts when switching languages.

## Layout & Spatial System

The spatial model employs an asymmetric 12-column responsive grid framed within centered containers:

- **Maximum Content Width:** `max-w-5xl` (1024px) for reading sections, navigation, and bento grids; `max-w-6xl` (1152px) for the main application shell; `max-w-7xl` (1280px) for wide telemetry decks and editorial hero headers.
- **Section Spacing Rhythm:** Standard vertical rhythm is `py-16` (64px) on mobile scaling to `py-24` (96px) on desktop viewports.
- **Dividing Boundaries:** Sections are demarcated by a still `border-b border-line`.
- **Text over a planet:** A list or table that reaches the right edge sits on an opaque `surface` card. Plain copy keeps to the left, on the night side. Measure both languages at 1024, 1280, 1440 and 1920px; 4.5:1 is the floor.

## Elevation & Depth

Surfaces rely on glassmorphism and edge reflection rather than deep opaque drop-shadows. Surfaces feel laser-machined from tinted dark quartz.

### Shadow Vocabulary

- **Overlay Shadow** (`--shadow-modal`, `--shadow-drawer`): Neutral black only, for the modal and the DevTools drawer that float above the page.
- **Dock Elevation** (`0 12px 32px rgba(0, 0, 0, 0.65)`): Deep shadow applied to floating telemetry and chapter indicators.

### Named Rules

**The Glass Before Blur Rule.** Transparent containers must always combine translucent dark backgrounds (`rgba(15, 25, 44, 0.8)` or `void/85` for compact floating pills) with `backdrop-filter: blur(16px–20px)` and a `1px` `line` (`#2d3b57`) border. Blur without border definition is prohibited.  
**The Neutral Shadow Rule.** Floating things (modal, drawer, dock) take a black shadow. Content cards take none. The only other shadow is a control's slab, which is a solid block, not a blur.

## Shapes

- **Interactive Controls:** 8px radius (`rounded-lg`) slab for action buttons, chips and jump links; status badges use 6px. No pills.
- **Structural Containers:** Smooth rounded rectangle (`rounded-xl` / `12px` to `rounded-2xl` / `16px`) for case study cards, telemetry decks, and modal sheets.
- **Micro Badges:** Subtle `rounded` (4px to 6px) for metric tags, architecture chips, and date markers.

## Components

### Buttons

- **Shape:** 8px radius slab (see the Slab Rule), not a pill.
- **Primary:** Background `#5a86ff`, text `#060a12`, font `Outfit` 500 (`14px`), padding `12px 24px`, sentence case (`Explore work`).
- **Hover / Focus:** Shifts background to Electric Cyan `#40dcff` and lifts 1px off its slab; nothing glows.
- **Outline / Ghost:** Background `transparent`, border `1px solid #2d3b57`, text `#f3f6fc`. On hover, border shifts to `rgba(64, 220, 255, 0.45)` and text shifts to `#40dcff`.
- **Tonal:** Background `#17233b` (surface-raised), border `1px solid #2d3b57`, text `#f3f6fc`; hover turns border and text cyan. For secondary actions inside a card (Copy email).
- **Sizes & state:** `btn-sm` (13px label, 44px minimum height) for footers and inline actions; a disabled button drops to 50% opacity and does not lift or press.

### Cards & Containers

- **Corner Style:** Rounded 12px (`rounded-xl`) or 16px (`rounded-2xl`).
- **Background:** `rgba(15, 25, 44, 0.8)` with `backdrop-blur(20px)`. Stacked case studies are opaque, since they cover each other.
- **Border:** `1px solid #2d3b57`.
- **Frame:** One border per card. No tray or second frame around it.
- **Hover Treatment:** None on a static card. A card that is itself a link becomes a control (Slab Rule).
- **Internal Padding:** `p-5 sm:p-6` for ordinary cards, `p-6 sm:p-8` for the project modal, `p-6 sm:p-10 lg:p-12` for a case study in the page flow, `p-8` (`p-6` on short screens) for a stacked one.

### Icons

- **Set:** One outline set on a 16-unit grid (`src/components/icons/Icons.tsx`), drawn with a 1px stroke at 16px.
- **Sizes:** 16px in buttons and controls, 14px inline with text. No others in the site chrome.
- **In buttons:** At most one, bare (no circle or badge around it) and still; the button's own lift is the feedback. Arrows follow the label, other icons lead it. The case-study button opens a dialog and has no icon.

### Avionics Story Progress Indicator (`StoryProgress`)

- **Desktop (1440px+):** Fixed vertical tracking rail at `fixed left-6 top-1/2 -translate-y-1/2 z-30`, on every chapter including the intro. Every chapter shows its planet glyph (`story-progress-dot`) and its name, with a resume link underneath:
  - Inactive state: the glyph in grey.
  - Passed state (`is-passed`): the glyph in its planet colour.
  - Active state (`is-active`): scaled to 1.6×, no halo. It does not pulse; states ease on `--dur-fast`.
  - Labels: sentence-case monospace names (`Intro`, `Approach`, `Selected work`, `Capabilities`, `Experience`, `Contact`); the active one is white, the rest zinc-400.
- **Rail fill:** A `story-progress-fill` line over the rail fills one segment per chapter (dot to dot, with an end cap after the last), so it reads as chapter progress rather than a second whole-page bar.
- **Top bar (below 1440px only):** A 1px `signal/70` line across the top tracks the whole page with no spring, since there the pill shows only the current chapter. From 1440px it is hidden because the rail already covers the whole story.
- **Below 1440px:** Floating menu button at `fixed bottom-4 right-4 z-30`. It opens the chapter menu and carries a 1px signal line along its bottom that fills with the current chapter's progress. From `lg` it is always visible. Below `lg` it is hidden on the intro and tucks away while scrolling down.

### Orbital Backdrop (`OrbitalBackdrop`)

- **Layer:** A fixed WebGL canvas on `void`, below the content: `ink` stars, over half of them gathered in a diagonal Milky Way, and a procedural solar system (ADR 0010).
- **Story:** An inbound trip on **Story Position**. Hero: the Sun half behind the phones at the right edge, eight planets and their orbits, scrolling with the copy and then zooming into Neptune. Approach: Neptune. Selected work: Saturn, which shrinks into the right margin beside the case studies. Capabilities: Jupiter. Experience: Mars. Contact: Earth, with the Chiang Mai pin and one mono label (`CNX · 18.79°N 98.99°E`, LG+ only, gone before the copy reaches it and never shown on a still sky).
- **Light:** Planets sit at the right edge and are lit from the upper right, so copy crosses the night side. Check contrast in both languages when moving one; Thai headlines run longer.
- **Orbits:** 1.1px `ink` lines, brightest just behind each planet, fading out before the Hero copy at LG+.
- **Motion:** Never fully still (ADR 0011): stars twinkle, the Hero planets orbit, chapter planets turn, the corona shimmers and Earth's clouds drift while Chiang Mai stays put. It draws at about 30 fps when idle and every frame while scrolling, holds while a dialog is open, and stops with the pause button beside the language control. Planets fade before they reach the Hero copy. Reduced motion shows one still per chapter and no button.
- **Phones and tablets:** The same trip with smaller, fainter poses (`narrow` in `journey.ts`) and fewer stars.
- **Degrade ladder:** Save-Data never loads it. No WebGL or a lost context leaves no canvas. Scroll frames averaging over 20ms step down to half the stars at DPR 1, then to one still per chapter. DPR is capped at 2. The `ORBITAL_BACKDROP_ENABLED` flag turns it off.

### Planet Glyph (`PlanetGlyph`)

- **Use:** A 10px lit disc in the chapter's planet colour (Saturn adds a ring), in the story rail and the chapter menu. Decorative and `aria-hidden`; the label beside it carries the meaning.

### Chapter Bridge (`ChapterBridge`)

- **Role:** The lead line under a chapter heading, written to pick up from the chapter before it (copy in `src/data/chapters.ts`). In Approach it sets the heading itself: one large statement.
- **Motion:** Words light from 60% to full opacity as the line scrolls from 95% to its end at 80% of the viewport. The Approach statement starts at 30% and ends at 60% of the viewport. A chapter jump always lands on fully lit text. Thai is segmented with `Intl.Segmenter`; without it the line lights as one piece.
- **Layout:** Both languages share one grid cell like `BilingualStack`, and both are split into word spans, so each wraps the same whether shown or hidden.

### Chapter Heading (`RevealHeading`)

- **Use:** Selected work, Capabilities and Experience. It takes the chapter id and reads `headline` from `src/data/chapters.ts`.
- **Structure:** An `h2` at `text-3xl sm:text-5xl` over a `line` hairline.
- **Motion:** The heading rises once from behind the hairline, like a planet over the horizon (`RISE`, `--dur-slow`). It moves as one piece, so Thai marks stay whole. The box around it watches the scroll, because the heading itself starts clipped.

### Hero

- **Header row:** Photo, name and role on the left; sky pause button, language toggle and the "Open for roles" pill on the right.
- **Copy:** Headline, one sentence, two buttons. Phone, email and GitHub share the last row with the location.
- **Project list:** Three links to the case studies. Pointing at one, or focusing it, brings its phone to the front and draws a `signal` rule over it.
- **Phone Ring (`HeroPhones`):** Three `DeviceFrame`s holding the real demo screens at their second step: a risk score, a chat streak and an offline queue. One faces front, two stand behind at 24° under a 60% `void` veil. The ring turns in `--dur-slow`, only when a visitor picks a project, plus once as the opening lifts. The phones are `inert` and hidden from assistive tech, since the list beside them carries the same links.
- **Tilt:** See Pointer tilt in Motion.

### Event Board (`SplitFlap`)

- **Use:** BLoC event and state names only, under the hero phones and in the DevTools dock. They are English in both languages, so no Thai is ever broken into letters.
- **Motion:** A changed name flips through letters and settles from the left in about 0.7 s. The number of cells is fixed, so a shorter name moves nothing. The board is hidden from assistive tech; in the dock the button around it carries the name.

### Signature Component: Case Study Stack & DevTools Dock

- **Stack (`StackedCard`):** From `lg`, at 640px of height or more and with motion allowed, each case study is a card as tall as the screen. It holds while its three steps play over 140vh of scroll, then the next card slides over it. Covered cards shrink 3% per card in front, go under a 60% `void` veil and keep a 12px strip showing at the top.
- **Card:** Text on the left (header, metrics, actions, stepper, the active step), phone and dock on the right. The phone shrinks to fit; the text and the dock never do. The event payload shows from 896px of height.
- **In the page flow:** Below `lg`, on shorter screens and with reduced motion, the cards follow one another and nothing pins.
- **Scrub:** `useBeatScrub` splits the scroll into three equal steps and fills the stepper. The screen changes only after a step boundary is cleared by 32px. In the stack a click on a step scrolls to it; elsewhere it selects it.
- **Beat Commit (the authored moment):** Each step change plays one 520ms sequence on `EASE_OUT_EXPO` (`BEAT_COMMIT` in `src/lib/motion.ts`): the aluminium band catches a cyan edge light, one signal line crosses the screen in the scroll's direction, and the dock's event board flips with a cyan edge that fades. Under reduced motion none of it renders.
- **Links to a card:** `#case-<id>` is a marker beside the card, not the card itself, because a stuck card reports its stuck position. Focus moving into a covered card scrolls it back to the front.
- **Live Event Dock (`LiveEventDock`):** Under the phone: the last event on the board, then its tag and resulting state, and buttons for the log and the Dart sample.
- **DevTools Drawer (`DevToolsDrawer`):** Two tabs: the event log with JSON payloads, and a Dart sample labelled as a sample.
- **NCDs versions:** The two versions and their screenshots live in the case study dialog. On the card, the public repo link names the offline version, so it is never read as the field-tested one.
- **The three steps of each project** and the facts behind them are in [`PRODUCT.md`](PRODUCT.md) and `src/data/scrollytellingBeats.ts`. Each step change emits exactly one stream event.

### Skill Table (`Skills`)

- **Rows:** Only skills that a listed project names. `projectsUsing` reads the projects' own technology lists, so to add a mark, add the tool to the project. Names line up in one column per project and link to it; pointing at one dims the others.
- **The rest:** Tools without a project here are listed below with their description, grouped by category.

### Experience Rows (`ExperienceTimeline`)

- Year, period and place on the left, role and work on the right, one hairline between rows. No line, dots or icons: it is the quiet section between two dense ones.

## Motion

- **Tokens:** One curve, `--ease-out-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`, `EASE_OUT_EXPO` in JS). Three durations: `--dur-fast` 160ms (hover, press, feedback), `--dur-base` 250ms (screen swaps, snackbars, routine state), `--dur-slow` 500ms (section entrances, the phone ring). Tailwind's bare `transition` utilities default to 160ms on the same curve; longer ones use `duration-(--dur-base)` / `duration-(--dur-slow)`. Exits run faster than entrances (`EXIT_FADE`).
- **Entrances:** Every section uses `FADE_UP` with `IN_VIEW` (`once`, `-60px`), and the hero's load sequence uses `STAGGER` around it. `FADE_UP` starts at 20% opacity and 18px down, so a fast jump never lands on a blank chapter. No scroll-linked entrances. The Selected work, Capabilities and Experience headings use `RISE` instead (see Chapter Heading).
- **Scroll layers, in order of voice:** the case-study stack (cards covering each other, beat scrub, beat commit) leads; the Orbital Backdrop (the trip inward) and ChapterBridge (word lighting) stay underneath; progress belongs to one family: the story rail at 2XL+, the chapter pill and the 1px top bar below it. Nothing else moves with the scroll: the hero headline and the experience line hold still (ADR 0012).
- **Pointer tilt:** Only the hero phones tilt (Atropos, at most 6° by 10°, no shadow or highlight), and only with a mouse. Nothing a visitor types into or drags ever tilts.
- **Hover and press:** Buttons lift 1px on hover and settle with `scale(0.98)` when pressed (`.btn-editorial`, `btn-lift` for custom pills, `btn-press` for toggles that do not lift). Icons and static cards do not react. Other controls dim to 80% while pressed.
- **Reduced motion:** No travel, no tilt, no stacking, no letter flipping, no beat commit, no scrub; states change instantly and meaningful colour/opacity changes remain.

## Do's and Don'ts

### Do:

- **Do** anchor every claim with verified metrics (e.g. `3–5 min`, `4 Semesters`), and never an absolute such as `100%` without the test behind it.
- **Do** set code, event names and file names in monospace (`font-mono`). Technical keywords inside a sentence stay in Outfit.
- **Do** respect `prefers-reduced-motion` across all spring physics, particle systems, and 3D tilts.
- **Do** maintain bilingual typography balance, ensuring line wraps and heights look natural in both Thai and English. Never split Thai into letters for an effect: marks come apart. Split by word, or move the whole line.
- **Do** keep the device stage label in step with the active scroll beat (in flow, never sticky below `lg`).

### Don't:

- **Don't** use solid high-contrast borders (e.g., solid `#ffffff` or solid `#40dcff`); borders use the `line` token (`#2d3b57`).
- **Don't** flood screen backgrounds with bright or neon fills; background canvas remains Midnight void (`#060a12`).
- **Don't** apply cyan color to long body copy; reserve it exclusively for accents, active states, and key data.
- **Don't** introduce layout shifts when toggling languages or switching between scrollytelling beats.
- **Don't** resurrect obsolete navigation patterns (top floating navbar dock) in active components.
- **Don't** lengthen or decorate the opening (`Preloader.tsx`, ADR 0009): it stays at about 2 s (1.6 s before the lift), a hairline stroke with one cyan pen point, no glow, and it never plays twice in a session, on a deep link, or with reduced motion.
