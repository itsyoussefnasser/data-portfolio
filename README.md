# Data Analyst Portfolio

Premium dark portfolio — React + Vite + Tailwind CSS + Framer Motion + Lenis smooth scroll.
Fonts (Archivo, Instrument Sans, IBM Plex Mono) are bundled locally via npm — no CDN calls.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview
```

## Personalize (one file)

Edit **`src/config.js`** — every section reads from it:

- `site` — name, role, location, email, LinkedIn, GitHub, CV link, Calendly link
- `skills` — the 8 numbered capability cards
- `about`, `stats`, `projects`, `timeline`, `testimonials`, `contact`

To use real project screenshots later, replace the `<MiniChart>` component in
`src/sections/Projects.jsx` with an `<img>` per project (add an `image` field in config).

## Structure

```
src/
  config.js            <- edit this only
  App.jsx              <- Lenis smooth scroll + section composition
  index.css            <- design tokens, SQL-label signature, grid texture
  components/          <- Nav, Reveal, SectionHeading, CursorGlow, MiniChart
  sections/            <- Hero, Skills, About, StatsMarquee, Projects,
                          Timeline, Testimonials, Contact, Footer
```

## Design system

- Background #06080F (ink) - text #EDF1F7 (fog) - accent #3D7FFF (electric blue)
- Display: Archivo (variable, expanded width 125) - Body: Instrument Sans - Mono: IBM Plex Mono
- Signature: section labels written as SQL comments (`-- SELECT * FROM projects`)
- Respects prefers-reduced-motion; keyboard focus rings visible; fully responsive
