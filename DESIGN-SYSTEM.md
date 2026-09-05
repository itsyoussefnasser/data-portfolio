# Design System — Youssef Nasser Portfolio

Paste everything below into another site builder to match this style.

---

## 1. Overall vibe

Light, minimal, "soft studio" editorial portfolio. Warm off-white background, big rounded white cards floating on it, very large bold grotesque headings, one single orange accent, handwritten script labels, and smooth scroll motion. Light mode only — no dark theme.

---

## 2. Colors

| Role | Hex | Use |
|---|---|---|
| Paper (page background) | `#EFEFEF` | body background, tag pills, chart wells |
| Card (panel background) | `#FAFAFA` | the big rounded section panels |
| White | `#FFFFFF` | inner cards, secondary buttons, avatar ring |
| Ink (text / dark UI) | `#232323` | body text, dark buttons, floating nav pill |
| Muted (secondary text) | `#8B8B8B` | sub-copy, captions, meta |
| Line (borders) | `#E3E3E3` | 1px card borders, input underlines |
| Accent (orange) | `#F7941D` | 2nd word of headings, numbers, stats, CTAs, chart highlight, stars |
| Accent dark (hover) | `#DE7F0D` | hover state of orange buttons |
| Outline stroke | `#DCDCDC` | giant outlined footer name |
| Chart grey | `#D9D9D9` / `#E7E7E7` | inactive chart bars and segments |

Opacity variants used a lot: `ink/80` body prose, `ink/70` badges, `ink/60` tag text, `white/90` nav links, `white/10` nav hover.

Text selection: orange `#F7941D` background, white text.

---

## 3. Typography

Three families:

- **Display / headings** — Archivo Variable (bold grotesque), weight 700, `letter-spacing: -0.03em`, `line-height: 1.04`.
- **Body** — Instrument Sans Variable. Default for all paragraphs and UI.
- **Handwritten** — Caveat 500. Used only for section labels and the signature.

Type scale actually used:

- Hero name: `text-6xl` mobile → `7.5rem` desktop (first and last name stacked on two lines)
- Section headings: `text-4xl` → `text-6xl`
- Sub-headings inside sections: `text-3xl` → `text-4xl`
- Card titles: `text-lg` / `text-xl`
- Body: `text-sm` → `text-base`, `leading-relaxed`
- Card copy 13px, tag pills 11px, meta `text-xs`
- Footer marquee: `text-4xl` → `text-6xl`
- Giant outlined footer name: `16vw`, transparent fill, 1px `#DCDCDC` stroke

---

## 4. Signature layout patterns

**The panel** — every section is one giant rounded card: max-width 72rem, centered, `border-radius: 2.5rem`, background `#FAFAFA`, padding `4rem 1.5rem` on mobile → `5rem 3.5rem` on desktop, `box-shadow: 0 24px 60px -24px rgba(0,0,0,0.14)`. Panels sit on the `#EFEFEF` page with `padding: 2.5rem 1rem` between them.

**Inner cards** — white, `border-radius: 1.5rem`, `1px solid #E3E3E3`, padding 1.25–1.75rem, no shadow at rest, the card shadow appears on hover.

**Section header** — handwritten label prefixed with `/ ` (e.g. `/ Contact Information`), then a two-tone bold heading where the **first word is ink and the second word is orange**, then an optional muted sub-line.

**Tag pills** — background `#EFEFEF`, fully rounded, 11px medium, `ink/60`.

**Floating nav** — fixed pill at the *bottom center*, dark `#232323` at 95% opacity, fully rounded, `box-shadow: 0 12px 32px -8px rgba(0,0,0,0.35)`, backdrop blur. Home icon, plain white text links, one orange "Contact me" pill on the right.

**Top bar** — fixed, `#EFEFEF` at 80% with backdrop blur, name on the left with a muted ©, location · timezone on the right.

**Buttons** — all fully rounded (`border-radius: 9999px`), padding `0.75rem 1.5rem`, `text-sm`, semibold:

- Primary dark: ink background, white text, hover pure black
- Primary orange: `#F7941D`, white text, hover `#DE7F0D`
- Secondary: white background, `#E3E3E3` border, ink text, border and text turn orange on hover
- The form submit is the one exception: `border-radius: 0.75rem`, full width, orange

**Inputs** — no box. Transparent background, bottom border only (`#E3E3E3`), `text-sm`, muted placeholder, border turns orange on focus, no ring.

**Focus rings** — `2px solid #F7941D`, `outline-offset: 3px`.

---

## 5. Section order

1. **Hero** — avatar circle with a white 4px ring, small bordered eyebrow pill, giant stacked name, muted tagline, two CTA buttons. Behind it: soft radial gradients (orange at 10% from top center, two 4.5% black glows at the bottom corners) plus a floating 3D scene.
2. **Skills** — 4-up grid of white cards, each with an orange `01`–`04` number, title, muted description, tag pills.
3. **About** — portrait in a rounded 4:5 frame (image parallaxes inside), prose, a 4-up grid of stat cards with big orange numbers, then CV + LinkedIn buttons.
4. **Portfolio** — 2-up cards, each with an SVG mini-chart in a `#EFEFEF` well, title that turns orange on hover, summary, tool pills.
5. **Reviews** — 3-up quote cards with orange ★★★★★, quote, name + role.
6. **Contact** — two columns: underline-style form on the left, tall portrait on the right with a black gradient overlay carrying a note and a handwritten signature.
7. **Footer** — giant outlined name in the background, an infinite horizontal marquee of a phrase separated by orange ✱, email link, location, year.

---

## 6. Motion

- Smooth inertia scrolling (Lenis, duration 1.1).
- Reveal on enter: `opacity 0→1`, `y 28→0`, `rotationX 7°→0`, duration 1.2, `power3.out`, perspective 900, triggers at 86% of the viewport, once.
- Section panels scrub-scale from `0.94` and `y 56` up to full size as they enter.
- Hero drifts away on scroll: `y 90`, `scale 0.96`, `opacity 0.25`.
- Photos parallax inside their frames (`yPercent -7 → 7` at `scale 1.15`).
- Even-index cards lag behind odd ones for depth.
- Cards tilt on hover: max 5–7° toward the cursor, `z: 14`, perspective 900, 0.55s `power2.out`.
- Footer marquee: 24s linear infinite, `translateX 0 → -50%`.
- Every effect is disabled under `prefers-reduced-motion: reduce`.

---

## 7. 3D hero scene (optional)

Three.js on a transparent canvas, camera FOV 35 at z=11. Soft studio lighting: white hemisphere light (1.15), white key light from the upper right (1.7), warm orange point light from the lower left (intensity 12). Physical materials: white (roughness 0.28, clearcoat 0.5), grey `#E9E9E9`, orange `#F7941D`. Objects: an ascending 3-bar rounded-box chart on the left with the tallest bar orange; a white torus plus orange and grey spheres on the right; small accents up top. Everything bobs on a sine wave, drifts upward on scroll, and follows the mouse with eased parallax.

---

## 8. Tailwind config (drop-in)

```js
theme: {
  extend: {
    colors: {
      paper: '#EFEFEF',
      card: '#FAFAFA',
      ink: '#232323',
      muted: '#8B8B8B',
      line: '#E3E3E3',
      accent: '#F7941D',
      accentdark: '#DE7F0D',
    },
    fontFamily: {
      display: ['"Archivo Variable"', 'sans-serif'],
      body: ['"Instrument Sans Variable"', 'sans-serif'],
      hand: ['Caveat', 'cursive'],
    },
    boxShadow: {
      card: '0 24px 60px -24px rgba(0,0,0,0.14)',
      pill: '0 12px 32px -8px rgba(0,0,0,0.35)',
    },
    animation: { marquee: 'marquee 24s linear infinite' },
    keyframes: {
      marquee: {
        '0%': { transform: 'translateX(0)' },
        '100%': { transform: 'translateX(-50%)' },
      },
    },
  },
}
```

---

## 9. Plain CSS variables (if not using Tailwind)

```css
:root {
  --paper: #EFEFEF;
  --card: #FAFAFA;
  --ink: #232323;
  --muted: #8B8B8B;
  --line: #E3E3E3;
  --accent: #F7941D;
  --accent-dark: #DE7F0D;

  --radius-panel: 2.5rem;
  --radius-card: 1.5rem;
  --radius-pill: 9999px;

  --shadow-card: 0 24px 60px -24px rgba(0, 0, 0, 0.14);
  --shadow-pill: 0 12px 32px -8px rgba(0, 0, 0, 0.35);

  --font-display: 'Archivo Variable', sans-serif;
  --font-body: 'Instrument Sans Variable', sans-serif;
  --font-hand: 'Caveat', cursive;
}
```
