# Portfolio Context

Personal showcase and professional identity platform for Theeraphat Srimontha (Oven), specializing in high-performance Mobile Engineering (Flutter & Dart).

## Language

### Visual & Architecture Concepts

**Story Progress Tracker**:
A fixed vertical avionics chapter tracker (`StoryProgress.tsx`) located on the left flank from 1440px, with every chapter named, and as a bottom-right menu button on narrower screens (always visible from `lg`), mapping out the 6 continuous story chapters (`INTRO`, `APPROACH`, `SELECTED WORK`, `CAPABILITIES`, `EXPERIENCE`, `CONTACT`). The rail fills one segment per chapter and the capsule shows the current chapter's progress; whole-page progress belongs to the top bar.
_Avoid_: Generic fixed navbar dock that occupies persistent vertical reading space, unanchored floating menus, a second whole-page progress bar.

**Story Position**:
The continuous place of the reader in the story, from `StoryScrollProvider`: the integer part is the chapter under the **Reading Line**, the fraction is how far through it the reader is (2.5 = halfway through `Selected work`). It drives the **Orbital Backdrop** and the **Story Progress Tracker**, and the active chapter is mirrored into the URL hash with `replaceState`.
_Avoid_: Per-component `IntersectionObserver`s that each decide the active chapter.

**Reading Line**:
The horizontal line in the viewport where content counts as being read: 40% down for chapters, 60% for a case study in the page flow. In the **Case Study Stack** the scroll distance behind each card is read instead.

**Orbital Backdrop**:
Fixed WebGL layer behind the page (`src/components/orbital/`): stars and a procedural solar system. `journey.ts` maps **Story Position** to poses, `renderer.ts` draws them. Hand-written WebGL, lazy-loaded after load; reduced motion and slow frames get one still per chapter, Save-Data and missing WebGL get none (ADR 0010).
_Avoid_: Photo textures, a visitor theme switch, idle motion without the pause button, planets whose lit side sits under copy.

**World**:
The planet a chapter belongs to (`world` in `src/data/chapters.ts`), ordered inbound: Sun, Neptune, Saturn, Jupiter, Mars, Earth. Shown by `PlanetGlyph` in the rail and menu. The chapter label stays the name people navigate by.
_Avoid_: Replacing chapter labels with planet names, planet colours on controls.

**Chapter Bridge**:
The lead line under a chapter heading (`ChapterBridge.tsx`, copy in `src/data/chapters.ts`) that picks up from the chapter before it, lit word by word as it scrolls in. In `Approach` the same component sets the heading. Thai is segmented with `Intl.Segmenter`. A chapter jump always lands on a fully lit bridge.
_Avoid_: Extra transition bands between chapters, which add page length.

**Case Study Stack**:
The three case studies on desktop (`StackedCard.tsx` around `EditorialCaseStudy.tsx`): screen-high cards that hold while their three steps play, then slide over each other. `useBeatScrub` fills the stepper, and the phone changes only when a step boundary is cleared by 32px, emitting one `BLoCStreamEvent` per change in either direction. Below `lg`, under 640px of height and with reduced motion the cards follow one another and nothing is pinned (ADR 0013).
_Avoid_: Static screenshot carousels, cards that stack on a phone, measuring a stuck card's own position.

**Phone Ring**:
The three phones in the Hero (`HeroPhones.tsx`), one per case study, that turn so the chosen project faces front. A preview only: the project list beside it is the accessible way in.
_Avoid_: Turning by itself, tilting anything a visitor types into.

**Event Board**:
The split-flap row (`SplitFlap.tsx`) that shows a BLoC event or state name and flips when it changes.
_Avoid_: Thai text, copy, numbers.

**Architectural Story Beat**:
The standardized 3-stage engineering progression applied to each flagship case study (`BEATS_BY_PROJECT` in `src/data/scrollytellingBeats.ts`):

1. _Presentation & Intake_: Form validation, real-time input capture, and event dispatch.
2. _Deterministic Engine_: On-device clinical calculations, BLoC state machines, and gamification multipliers.
3. _Persistence & Infrastructure_: REST API record submission (NCDs), Profile API sync (Pinto), and an idempotent SQLite retry queue (POS).
   _Avoid_: Unstructured paragraph blobs, purely marketing-oriented feature descriptions without architectural details.

**Live BLoC Stream Event & DevTools Dock**:
A reactive developer interface (`LiveEventDock.tsx` and `DevToolsDrawer.tsx`) integrated beneath the smartphone mockup, capturing typed state mutations (`BLoCStreamEvent`), measuring execution latency (e.g. `0.4ms`), and exposing the BLoC event stream and labelled Dart samples in-browser. Event names show on the **Event Board**.
_Avoid_: Static mock code images, non-interactive log widgets.

**Editorial Display**:
A brutalist-inspired typography system using fluid clamp font scaling, high-contrast headings, and embedded inline micro-badges representing engineering domains (`MOBILE & APP`, `FLUT [📱] TER`, `DEV [⚡] ELOPER`).
_Avoid_: Generic hero banner, template heading.

**Interactive Showcase Frame**:
An interactive 3D/2.5D device viewport simulating live mobile application interfaces with interactive screen switching and gesture preview, serving as the flagship project centerpiece.
_Avoid_: Static screenshot carousel, plain image mockup.

**Zero-Shift Bilingual Flow**:
A dual-language architecture (`useLanguage` hook and `LanguageContext`) equipped with typography constraints and min-height containment, guaranteeing zero cumulative layout shift (CLS = 0) when switching between Thai and English across all headings and technical metrics.
_Avoid_: Unconstrained text containers that jump or wrap unpredictably on language toggle.

**Resume Pill**:
A compact magnetic/expandable action element that smoothly expands on hover and directs recruiters directly to the PDF resume.
_Avoid_: Plain text download link.

**Tactile Motion Dynamics**:
A physics-driven animation framework utilizing Motion spring physics, 3D card tilt gestures, and hardware-accelerated transforms, balancing visceral tactile feedback with high-performance 60–120 FPS responsiveness.
_Avoid_: Jarring linear ease, heavy 3D canvas libraries, distracting continuous wiggle loops.

**Mobile Gesture Simulation**:
Micro-interaction behaviors within the Interactive Showcase Frame that mimic native mobile OS experiences (spring-tab transitions, simulated haptics/burst on streak click, dynamic island active pulse).
_Avoid_: Plain web tab switching without transitional motion.

**Telemetry Deck**:
A persistent or section-level engineering metrics display reflecting live local time (Chiang Mai, Thailand), system pulse, tech stack ribbons, and availability status.
_Avoid_: Generic stats counter, random progress bars.

**Atmospheric Backdrop**:
A layered visual canvas combining a geometric dot-matrix grid, angled directional light beams (dual Cyan/Sky sheen gradients), and theme-aware styling while strictly preserving 60–120 FPS hardware acceleration.
_Avoid_: Flat solid background, loud video loop.

**Brand Identity Palette (Cyan to Electric Blue Dual Gradient)**:
A high-impact signature color system reflecting Flutter & Dart engineering mastery (`#00f0ff`, `#38bdf8`, `#0284c7`, `#2563eb`), applied across buttons, glassmorphic hover borders, custom context cursor, and typography glows, while preserving standard Emerald indicators for live system availability/telemetry heartbeat.
_Avoid_: Monochromatic green defaults, generic purple gradients.

---

### Retired / Legacy Concepts

These concepts from earlier iterations were retired, and their code was deleted. Git history keeps it:

- **[Legacy] Floating Navigation Dock**:
  Retired in favor of the **Story Progress Tracker** (`StoryProgress.tsx`) and the Hero header row, providing an unobstructed scroll-led reading flow.
- **[Legacy] The Lens Stage**:
  Retired in favor of the case studies and the **DevTools Drawer**, replacing circular cursor spotlight masks with direct, continuous scrollytelling and developer drawer inspection.
- **[Legacy] Project Origin Filter (`Projects.tsx`)**:
  Retired in favor of the project jump nav (`#case-<id>` links), because filtering changed the page length under the pinned case studies (ADR 0006).
- **[Legacy] ProjectCard Grid**:
  Retired in favor of full-width **Editorial Case Studies** (`EditorialCaseStudy.tsx`) supporting three story steps.
- **[Legacy] Sticky Scrollytelling Runway**:
  A phone pinned beside a scrolling list of beats. Retired in favor of the **Case Study Stack** (ADR 0013).
- **[Legacy] Chapter Eyebrow**:
  The number, label and planet line above each heading. Retired because the rail and the menu already name the chapter (ADR 0013).
