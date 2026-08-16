# Design System — Dharaneesh Portfolio

Extracted from the final code state (HEAD `7dedf35`). Source of truth: `src/App.css`, `src/components/*.jsx`, `index.html`, `src/data/portfolio.json`.

## Atmosphere

The site reads as a **warm paper desk scene** rather than a conventional dark/light portfolio:

- The hero is a canvas illustration on warm paper (`#F5F0E8`) with ink-dark linework (`#1C1916`), a hand-drawn signature in Pinyon Script, and a "Build Developer" role card.
- Hand-drawn annotation objects float around the hero: film canister, lighter (with flame), tube, cable coil, coffee ring, vinyl record, gel pen, cursor icon, mac folder, airdrop. Each has a distinct hover micro-interaction (see Motion).
- Sections carry desk props: sticky notes, ruled lines, stamps, polaroid, mini chart, star stickers, scribble arrows, check stamps, paper plane / envelope / send-line in Connect.
- All decorative objects are non-interactive (`pointer-events: none; user-select: none` on `.belief-decos`, `.currently-deco-wrap`, `.philosophy-decos`, `.about-polaroid`, `.connect-plane`, etc.).
- Personality is data-driven from `portfolio.json`: role "Build Developer" (verb & noun), tagline "Code should feel natural." with accent on "feel", currently status "⚡ In progress".
- Mono labels (JetBrains Mono) + serif accents (Crimson Text) + script signature (Pinyon Script) give a notebook/annotated feel.

## Color

All values are verbatim from `src/App.css` (`:root` at lines 10–33 unless noted).

### Core tokens

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#fafafa` | Page background (warm off-white) |
| `--bg-alt` | `#f2f2f2` | Alternate section / pill background |
| `--bg-card` | `#ffffff` | Card surfaces |
| `--text` | `#1a1a1a` | Primary ink |
| `--text-secondary` | `#666666` | Secondary text |
| `--text-muted` | `var(--text-muted)` | Muted labels (section labels, footer) |
| `--accent` | `#6366f1` | Indigo accent (links, active states) |
| `--accent-light` | `#a5b4fc` | Accent hover / light variant |
| `--accent-subtle` | `rgba(99,102,241,0.08)` | Accent tint backgrounds |
| `--border` | `#e8e8e8` | Default borders |
| `--border-light` | `#f0f0f0` | Subtle borders |
| `--glow` | `rgba(99,102,241,0.15)` | Accent glow / shadows |

### Canvas & ink (hero)

- Paper: `#F5F0E8`; ink: `#1C1916` (also used for annotation button hover text).
- Center content card: `rgba(252,249,244,0.82)`.

### Buttons & pills

- `.resume-btn`: bg `#f8f6f1`, border `#d4cfc6`; hover bg `#f0ede6`, border `#c4bfb4`; active `translateY(0)` with `rgba(0,0,0,0.04)` shadow.
- `.resume-btn-outline`: transparent bg, border `#e0dbd3`; hover bg `#faf8f4`, border `#d4cfc6`, text `var(--text)`.
- `.marquee-card` / `.skill-item`: pill borders `var(--border)` / bg `var(--bg-alt)`; hover → accent family (see Components).

### Status & accents

- Status green: `#22c55e` (currently status dot, now-playing pill hover border `rgba(34,197,94,0.3)`).
- Annotation ink: `#7B7570` (`.annot-btn`); cursor icon hover fill `#B03070`.
- Terminal cards: `#1A1B26` / `#252737` (currently terminal); vinyl disc `#c0392b`, `#1a1a2e`, `#222`.
- Lighter flame: `#FF6B00` → `#FFB300` → `#FFE066` → `#FFF9C4` (outer→core).
- Git log: hash `#f59e0b`, time `#9CA3AF`; pfw tag `#C0B8A8`.
- Sticky note: bg `#FEF08A`, text `#78716C`.

## Typography

Fonts are loaded from Google Fonts in `index.html` (lines 40–43):

```
family=Geist:wght@100..900
family=JetBrains+Mono:wght@400;500
family=Pinyon+Script
family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600
```

| Token | Stack | Role |
|---|---|---|
| `--font-sans` | `'Geist', system-ui, -apple-system, sans-serif` | Body / default UI |
| `--font-mono` | `'JetBrains Mono', 'Fira Code', monospace` | Labels, buttons, metadata |
| `--font-script` | `'Pinyon Script', cursive` | Canvas signature (`canvas-name`, App.css:2109) |

Usage conventions:

- **Geist** is the default body font (variable weight 100–900).
- **JetBrains Mono** for all mono labels: `.section-label` (0.75rem, uppercase, letter-spacing 0.12em), `.resume-btn` (0.78rem), `.stepper-label`, `.canvas-np`, footer, `.hu-proj-name`.
- **Crimson Text** for serif accents: belief slide headings, `canvas-role`, philosophy quotes, about-section headings (App.css:2121, 2132, 2142, 2245, 2383, 2390, 2851, 2858, 3394, 3407, 3478, 3485, 3668, 3687, 5419).
- **Pinyon Script** reserved for the hero signature only.

## Spacing

- Content column: `--max-width: 720px`.
- Section rhythm: `--section-gap: 7rem` desktop, `4rem` at ≤768px.
- Radii: `--border-radius: 12px` (cards), 4px (`.resume-btn`), 2px (sticky notes), 50% (icon circles).
- Motion curves: `--transition: 0.3s cubic-bezier(0.22,1,0.36,1)`; `--spring: cubic-bezier(0.34,1.56,0.64,1)` (used for toolbar hover scale).
- Touch targets: 44px minimum on `.annot-btn` and `.canvas-icon-circle`; `.connect-row` icon 44×44 with row `min-height: 62px`; mobile `.resume-btn` / `.about-cta` `min-height: 44px` (App.css:5550).
- `.connect-row` grid: `44px 1fr auto` (icon / label / arrow).

## Components

Reusable primitives and their interaction states (all from `src/App.css`):

| Component | Purpose | Hover | Active / Focus |
|---|---|---|---|
| `.resume-btn` | Primary mono button (App.css:355) | bg `#f0ede6`, border `#c4bfb4`, `translateY(-1px)` | `translateY(0)`, shadow `rgba(0,0,0,0.04)` |
| `.resume-btn-outline` | Secondary button (App.css:383) | bg `#faf8f4`, border `#d4cfc6`, text `var(--text)` | — |
| `.section-label` | Mono uppercase section heading (App.css:110) | `::after` underline grows to 100% (App.css:3243) | — |
| `.stepper-dot` | Scroll-stepper indicator (App.css:589) | `--accent-light`, `scale(1.2)` | `.active`: `--accent`, glow, `scale(1.3)` |
| `.about-cta` | Mono accent link (App.css:933) | gap widens to 0.7rem, underline `--accent-light` (App.css:946, 3465) | — |
| `.connect-row` | Contact row (App.css:1011) | bg tint, arrow shift (App.css:1025, 1074) | — |
| `.annot-btn` | Canvas toolbar button (App.css:2575) | bg `rgba(0,0,0,0.06)`, `scale(1.2)`, color `#1C1916` (App.css:4274) | `scale(0.9)` (App.css:4279) |
| `.canvas-icon-circle` | Canvas icon circle (App.css:2604) | `scale(1.18) translateY(-2px)`, bg `rgba(255,255,255,0.85)`, shadow `0 6px 16px rgba(0,0,0,0.15)` (App.css:4287) | — |
| `.canvas-np-pill` | Now-playing pill (App.css:2083) | bg `rgba(255,255,255,0.95)`, border `rgba(34,197,94,0.3)`, `scale(1.03)` (App.css:4298) | — |
| `.hu-proj-row` | Project list row (App.css:2905) | opacity 0.9, bg `rgba(0,0,0,0.02)`, arrow `translate(2px,-2px)`, left border `rgba(0,0,0,0.15)` (App.css:2919, 2966, 3231) | — |
| `.hu-other-row` | Secondary list row (App.css:3073) | opacity 0.75 (App.css:3084) | — |
| `.marquee-card` | Marquee pill (App.css:667) | border `--accent-light`, bg `--accent-subtle`, color `--accent` (App.css:683) | — |
| `.skill-item` | Skill pill (App.css:966) | bg `--accent-subtle`, color `--accent` (App.css:976) | — |
| `.scroll-progress-bar` | Top scroll progress (App.css:3135) | — | `scaleX` driven by JS scroll |

## Motion

### CSS keyframes (App.css:142–200 and later)

`fadeInUp`, `fadeIn`, `pulse`, `float`, `spin`, `countUp`, `slideInLeft`, `blink`, `marquee` (30s linear infinite, paused on hover), `letterIn`, `slideInRight`, `revealUp`, `mockupFloat`, `vinylSpin`, `heroZoneIn`, `bookFall`, `adSlideIn`, `flicker`, `tubeSquish`, `cableWiggle`, `penBounce`, `cursorWiggle`, `cursorClick`, `airdropShake`, `barGrow`, `planeFly`, `cactSway`, `steamRise`, `reelSpin`, `duckRipple`, `squeakPop`, `duckWobble`, `bulbPulse`.

### JS-driven motion

- `useScramble` (Hero.jsx): text scramble effect, 44 frames at 36ms, `░` placeholder mask.
- `useParallax` (Hero.jsx): mouse parallax on hero zones; disabled on ≤768px or touch devices.
- `ScrollProgress` (App.jsx): top progress bar via `scaleX` on scroll.
- `useScrollReveal` (App.jsx): IntersectionObserver (threshold 0.12), adds `.sr-visible`, fires once.
- `CustomCursor` (CustomCursor.jsx): dot + lerped ring; disabled under `prefers-reduced-motion: reduce` or `hover: none`.
- `BeliefCarousel` (BeliefCarousel.jsx): scroll-driven translate track (`transform 0.05s linear`).

### Micro-interactions (hero desk objects, App.css:4005–4266)

- Film canister: rotate + translate on hover.
- Lighter: flame fades in (`opacity: 1`) on hover.
- Tube / cable coil: squish / wiggle keyframes on hover.
- Coffee ring: subtle scale on hover.
- Vinyl: disc spin speeds up to 2.5s on hover (`.vmc-disc-fast` 1.8s).
- Gel pen: bounce on hover.
- Cursor icon: SVG path fill → `#B03070`, click label appears, `cursorClick` on click.
- Airdrop: slide-in on hover.
- Mac folder: tab + body lift with shadow on hover.

### Reduced motion

Global block at App.css:5557+: `animation-duration` / `transition-duration` → `0.01ms !important`, `animation-iteration-count: 1 !important`, `.hero-letter { opacity: 1; transform: none }`. CustomCursor additionally guards via `matchMedia('(prefers-reduced-motion: reduce)')`.

## Accessibility

- **Decorative SVGs are `aria-hidden`**: About skill icons, MarqueeCards personality icons, Connect paper plane / envelope / send-line, BeliefCarousel decorations.
- **Skip-to-content link** present (App.css:38–57).
- **SEO metadata**: canonical URL + JSON-LD in `index.html` (line 8).
- **Touch targets**: 44px minimum on `.annot-btn`, `.canvas-icon-circle`; `.connect-row` icon 44×44, row `min-height: 62px`; mobile `.resume-btn` / `.about-cta` `min-height: 44px` (App.css:5550).
- **Reduced motion**: CSS block (App.css:5557) + CustomCursor `matchMedia` guard + `hover: none` guard.
- **Emoji policy**: decorative emojis are exempt (Hero 🐧 📍 ✏️; Connect ↓ ⌥ ◈ ✉; BeliefCarousel ✦ ✧ ✱; portfolio.json ⚡). All functional icons are inline SVGs with `aria-hidden`; personality icons come from the `icon` field in `portfolio.json` rendered via the `PERSONALITY_ICONS` SVG map in MarqueeCards.jsx.

## Accepted Debt

- **`100vh` scroll height**: `BeliefCarousel.jsx:87` uses `height: ${beliefs.length * 100}vh` — not `dvh`; risks mobile URL-bar overflow (flagged in todo 12).
- **Duplicate `border` property** in `.canvas-icon-circle` (App.css:2618–2619) — second declaration wins; harmless but redundant.
- **Leftover `-apple-system` font stacks** at App.css:1682, 1762, 2497, 2505, 2542 — pre-Geist-era remnants; Geist is the intended body font.
- **Pinyon Script via Google Fonts** — not bundled locally (a local subset exists in `public/fonts/` as part of uncommitted work, not yet part of the shipped state).
- **No Lighthouse / performance gate** — user-skipped; no CI performance check.
- **`!important` overrides** in toolbar hover rules (`.annot-btn`, `.canvas-icon-circle`) layer on top of base rules — works, but fragile to reorder.