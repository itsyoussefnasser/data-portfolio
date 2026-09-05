# Style-transfer prompt template

Use this when you want another website built in your portfolio's style, but wearing
someone else's brand (their logo, their colors, their tone).

**How to use it:** fill in every `[...]`, then paste the whole thing — followed by
the full contents of `DESIGN-SYSTEM.md` — into the other tool.

---

## THE PROMPT (copy from here)

I want you to build/redesign a website. I'm giving you two things:

1. **A design system** (pasted at the bottom) — this is the *structure and feel* I want.
2. **A brand** — this is the *identity* the site must wear.

Follow the split below exactly. Do not average the two together.

### Take from the design system (non-negotiable)

- The layout skeleton: every section is one giant rounded panel (radius 2.5rem)
  floating on a flat page background, with a soft deep shadow.
- Inner white cards with thin 1px borders, 1.5rem radius, shadow only on hover.
- Fully rounded pill buttons. Underline-only form inputs, no boxes.
- The section header pattern: a small handwritten `/ Label`, then a large bold
  heading where the **first word is the dark text color and the second word is the
  accent color**.
- Small rounded tag pills in the page background color.
- A floating dark nav pill fixed at the bottom center of the screen.
- The generous spacing rhythm and the very large heading sizes.
- All the motion: smooth inertia scroll, fade-up-with-slight-3D-tilt on entry,
  cards tilting toward the cursor, images parallaxing inside their frames,
  and the infinite marquee in the footer.
- Light, airy, minimal. Lots of empty space. One accent color only — never two.

### Take from the brand

- **Logo:** [paste logo URL or describe it]. Place it top-left in the fixed top bar,
  at the same size and weight as the name in the design system. Repeat it small in
  the footer. Do not put it anywhere else.
- **Accent color:** replace `#F7941D` everywhere with [their brand color].
  Generate a hover shade about 12% darker and use that in place of `#DE7F0D`.
- **Neutrals:** keep my neutrals as they are — page background, panel, card,
  text, muted, border. Only shift them if the brand color clashes badly, and then
  only by a hair (a warm brand gets a warm-tinted off-white, a cool brand a cool one).
  Never go dark unless I say so.
- **Fonts:** if the brand has its own display font, use it for headings in place of
  Archivo — but keep the tight letter-spacing (-0.03em) and 1.04 line-height that
  make my headings look the way they do. Keep Instrument Sans for body text and
  Caveat for the handwritten labels unless the brand forbids it.
- **Tone of voice:** [describe — e.g. professional and warm / playful / clinical].
- **Sections:** [list the sections this site actually needs].

### Rules for the blend

- The accent color appears in exactly these places and nowhere else: the second word
  of headings, section numbers, stat figures, primary CTA buttons, the star ratings,
  the marquee separator, the highlighted bar/segment in charts, focus rings, and
  text selection.
- If the brand color is very light or very pale, use it for accents and fills but
  use dark text on buttons instead of white, so the contrast still passes.
- If the brand has a busy or multi-color logo, do **not** pull those extra colors
  into the page. Pick one and stay monochrome-accent.
- Keep it light mode only.
- Everything must be disabled under `prefers-reduced-motion: reduce`.

### What I do NOT want

- No dark hero, no gradient mesh backgrounds, no glassmorphism, no neon.
- No two competing accent colors.
- No square-cornered cards or boxed form inputs.
- No stock-template hero with a left-text/right-image split — my hero is centered.

Here is the design system to follow:

[PASTE THE FULL CONTENTS OF DESIGN-SYSTEM.md HERE]

## (copy to here)

---

## Short version

If the tool has a small prompt box, use this instead:

> Build this site in the style described below, but wearing [BRAND]'s identity.
> Keep from the design system: the giant rounded floating panels, white bordered
> cards, pill buttons, underline-only inputs, `/ handwritten labels`, two-tone
> headings (first word dark, second word accent), bottom-center floating nav pill,
> huge bold tight headings, generous spacing, and the smooth scroll + fade-up
> motion. Take from the brand: the logo in the top bar, and swap the orange
> `#F7941D` accent for [BRAND COLOR] with a 12%-darker hover shade. Keep my
> neutrals (`#EFEFEF` page, `#FAFAFA` panels, white cards, `#232323` text,
> `#8B8B8B` muted, `#E3E3E3` borders). One accent color only, light mode only.
>
> [paste DESIGN-SYSTEM.md]

---

## Tips that actually matter

1. **Always paste the full design system.** Naming the style ("minimal editorial
   portfolio") gets you a generic result. The hex codes and radii are what make it
   look like *your* site.
2. **Give the logo as an image if the tool accepts uploads.** Describing it in words
   loses the shape and weight.
3. **Name the one accent color explicitly.** If you just say "use their brand
   colors," you'll get three colors fighting each other and the minimal look dies.
4. **Ask for one section first**, check it matches, then ask for the rest. Fixing a
   whole site is harder than fixing a hero.
5. **If the result comes back wrong**, the fastest correction is:
   "The panels aren't right — each section should be one rounded card with radius
   2.5rem and background #FAFAFA, floating on a #EFEFEF page with a soft shadow."
   That single fix usually pulls the whole thing back into line.
