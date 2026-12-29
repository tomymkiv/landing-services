---
name: "Silvetti Dev — Desarrollo web"
description: "Dark editorial studio-issue system for a Spanish (Argentina) freelance web developer site: warm black ground, paper-white type, light Manrope display paired with Playfair Display italic, crimson spot accent and one ember bloom."
colors:
  crimson: "#e5483f"
  crimson-filled: "#c9282b"
  crimson-filled-hover: "#b32023"
  crimson-deep: "#7d1618"
  ember: "#f2994a"
  ink: "#0b0a0a"
  ink-soft: "#121010"
  ink-deep: "#080707"
  paper: "#f4efe8"
  paper-soft: "#d6cec5"
  muted: "#a79f97"
  on-crimson: "#fffaf5"
  placeholder: "#8e867f"
  line: "rgba(244, 239, 232, 0.12)"
  line-strong: "rgba(244, 239, 232, 0.26)"
typography:
  display:
    fontFamily: "Manrope, 'Segoe UI', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.9rem, 12vw, 4.6rem)"
    fontWeight: 200
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  accent-serif:
    fontFamily: "Playfair Display, Georgia, 'Times New Roman', serif"
    fontWeight: 500
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Manrope, 'Segoe UI', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.3rem, 5.2vw, 4.35rem)"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Manrope, 'Segoe UI', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.1rem, 1.35vw, 1.22rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Manrope, 'Segoe UI', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1rem, 1.15vw, 1.075rem)"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Manrope, 'Segoe UI', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Manrope, 'Segoe UI', system-ui, -apple-system, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 600
    letterSpacing: "0.12em"
  brand:
    fontFamily: "Playfair Display, Georgia, 'Times New Roman', serif"
    fontSize: "1.45rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.015em"
  numerals:
    fontFamily: "Playfair Display, Georgia, 'Times New Roman', serif"
    fontSize: "1.45rem"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  xs: "2px"
  sm: "3px"
  md: "4px"
  pill: "999px"
  circle: "50%"
spacing:
  xs: "0.75rem"
  sm: "1.5rem"
  md: "2.5rem"
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(4.5rem, 9.5vw, 8.75rem)"
components:
  button-primary:
    backgroundColor: "{colors.crimson-filled}"
    textColor: "{colors.on-crimson}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.55rem"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.crimson-filled-hover}"
    textColor: "{colors.on-crimson}"
    rounded: "{rounded.pill}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.55rem"
    height: "50px"
  button-ghost-hover:
    backgroundColor: "rgba(244, 239, 232, 0.06)"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  button-small:
    backgroundColor: "{colors.crimson-filled}"
    textColor: "{colors.on-crimson}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.15rem"
    height: "42px"
  form-panel:
    backgroundColor: "{colors.ink-soft}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "clamp(1.35rem, 3vw, 2.4rem)"
  input-field:
    backgroundColor: "rgba(244, 239, 232, 0.035)"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 0.95rem"
    height: "48px"
  whatsapp-button:
    backgroundColor: "{colors.crimson-filled}"
    textColor: "{colors.on-crimson}"
    rounded: "{rounded.circle}"
    size: "56px"
---

# Design System: Tomás Silvetti — Desarrollo web

## Overview

**Creative North Star: "The Studio Issue"**

This is a dark editorial studio issue: a single-owner design magazine where the offer is set like a cover story. The ground is warm near-black, the type is paper-white, and the page is organised like print — full-bleed hairline rules between sections, a faint column grid behind the hero, a wordmark closed by a crimson full stop. The headline voice is deliberately split: very light Manrope capitals state the offer plainly, and a Playfair Display italic phrase answers it with warmth. Red is spot ink, not paint: it marks the emphasised word, the primary pill, the icon, the focus ring and the cursor dot. One ember bloom leaks in from the top-right corner of the hero and nowhere else.

The system refuses the light, rounded, card-heavy freelancer template and the neon-agency look in equal measure. There are no cards, no glass panels, no gradient text, no icon badges, no second accent hue. Density is editorial rather than compact: sections breathe on a generous vertical rhythm, content sits in a centred 1240px container, and every element aligns to a hairline or the column grid. Depth is flat and tonal, carried by three warm blacks and the hero's light rather than by shadows.

Interaction is quiet and precise. Buttons are pills that lift 2px; fields are near-square and light up with a crimson halo on focus; the primary call to action recurs in the header, the hero, the end of the process, the contact form and a floating WhatsApp circle. Motion follows one ease-out curve and is limited to a rise-and-fade reveal, a slow breathing bloom, a pulsing availability dot and a lagging hairline cursor ring — all switched off under reduced motion.

**Key Characteristics:**
- Warm near-black grounds (Ink, Ink Soft, Footer Black) with paper-white text and a warm grey for supporting copy.
- One accent family: crimson for emphasis text and filled actions, ember for the hero bloom and hover warmth; never a second hue.
- Two-voice display type: light Manrope (200–300) paired with Playfair Display italic (500) on every headline; uppercase reserved for the hero sans lines.
- Hairline architecture: 1px rules at 12% paper alpha divide everything; a stronger 26% alpha only where a control needs a boundary.
- Pill actions (999px) against near-square inputs (3px) and panels (4px); circles for icon wells, dots and light.
- Flat pages, one atmospheric hero: a breathing ember bloom top-right and a dim crimson falloff bottom-left.
- Self-hosted variable fonts, authored 1.5px-stroke SVG icons, a dot-and-ring custom cursor on fine pointers, and strictly restrained motion.

## Colors

A warm noir palette: three near-blacks with a red undertone, two paper whites, two warm greys, and a single crimson family with one quiet orange companion.

### Primary
- **Crimson** (`colors.crimson`, #e5483f): the emphasis ink. Used for the italic payoff word in headlines, the period of the wordmark, process step numbers, benefit and channel icons, the availability dot and its pulse ring, the hover underline of navigation links, the underline of the inline form-hint link, the custom cursor dot, the field focus border and the global focus outline. A text- and detail-level accent, never a panel fill.
- **Filled Crimson** (`colors.crimson-filled`, #c9282b): the surface of the filled primary pill, the small header call-to-action, the floating WhatsApp button and the text-selection background. Slightly darker than Crimson so warm white text can sit on it.
- **Filled Crimson Hover** (`colors.crimson-filled-hover`, #b32023): hover state for every Filled Crimson surface; deepens without shifting hue.
- **Deep Crimson** (`colors.crimson-deep`, #7d1618): the outer falloff of the dim crimson bloom in the hero's lower-left corner only. Never used for text or controls.

### Secondary
- **Ember** (`colors.ember`, #f2994a): the warm companion. It names the hero's top-right bloom (whose core is painted with a lighter, translucent tint of it) and is the hover colour that warms benefit icons and process step numbers.

### Neutral
- **Ink** (`colors.ink`, #0b0a0a): the page ground, hero ground, header ground once scrolled, mobile-menu panel, scrollbar track and browser theme colour. Warm near-black, never pure black.
- **Ink Soft** (`colors.ink-soft`, #121010): the raised ground for the contact form panel and the WhatsApp tooltip — one step up from Ink.
- **Footer Black** (`colors.ink-deep`, #080707): the footer ground, one step deeper than Ink; the only section that changes ground tone.
- **Paper** (`colors.paper`, #f4efe8): primary text — headlines, body, button labels on dark, hover state for secondary text, active field text.
- **Paper Soft** (`colors.paper-soft`, #d6cec5): secondary body copy (about paragraphs, hero description, contact copy), desktop navigation links, field labels, the footer button label and form status text.
- **Muted** (`colors.muted`, #a79f97): supporting copy — section leads, benefit and step descriptions, the availability status line, metadata labels, footer copy and footer links.
- **On-Crimson** (`colors.on-crimson`, #fffaf5): text and icons on Filled Crimson surfaces.
- **Placeholder** (`colors.placeholder`, #8e867f): placeholder text inside form fields only.
- **Line** (`colors.line`, rgba(244, 239, 232, 0.12)): the universal hairline — section top rules, list row rules, column rules inside grids, hero grid lines, the form panel border, channel icon rings and footer dividers.
- **Line Strong** (`colors.line-strong`, rgba(244, 239, 232, 0.26)): control boundaries that must read at a glance — ghost button border, field border, menu-toggle ring, WhatsApp tooltip border.

### Named Rules
**The Warm Black Rule.** Every ground is a warm near-black from the Ink family. Never pure black, never cool grey, never a light section; the footer's deeper black is the only ground change a page may use.

**The One Accent Rule.** Crimson is the only accent family. It appears as spot ink on a word, icon, dot, hairline or the fill of an actionable pill — never as a decorative wash, card fill, gradient text or neon glow. Ember exists only in the hero bloom and as a hover tint.

**The Hairline Rule.** Anything divided inside content is divided by a 1px line at Line alpha; Line Strong is reserved for the outline of a control (ghost button, field, icon ring, tooltip). No thick borders and no filled dividers.

## Typography

**Display Font:** Manrope (variable 200–800, self-hosted woff2; fallback 'Segoe UI', system-ui, -apple-system, sans-serif)
**Body Font:** Manrope (same family and stack)
**Accent Font:** Playfair Display Italic (variable 400–900, italic only, self-hosted woff2; fallback Georgia, 'Times New Roman', serif)

**Character:** A deliberately split voice. Manrope carries the structure — feather-light 200 capitals for the cover line and 300 for section titles, then 400–600 for reading text, titles and labels. Playfair Display italic enters only as the human reply: the emphasised phrase of a headline, the wordmark, the process numerals and the mobile menu links. Playfair is loaded in italic only, so it can never appear upright. Both families are preloaded as latin subsets with `font-display: swap`.

### Hierarchy
- **Display** (Manrope 200, base clamp(2.9rem, 12vw, 4.6rem), line-height 0.95, tracking -0.04em, uppercase): the hero headline's sans lines ("SITIOS WEB", "PARA TU"). Steps up to clamp(4rem, 10.4vw, 7.4rem) from 640px and clamp(4.2rem, 9.6vw, 7.6rem) with line-height 0.92 from 900px, where the italic second line is indented 0.55em and the third line is kept on one line.
- **Display Italic** (Playfair Display italic 500, same size as Display, tracking -0.025em, sentence case): the hero's emphasis lines — "que trabajan" in Paper and "negocio" in Crimson.
- **Headline** (Manrope 300, clamp(2.3rem, 5.2vw, 4.35rem), line-height 1.02, tracking -0.035em, sentence case, text-wrap balance): section titles. The last line switches to Playfair Display italic 500 in Crimson at the shared -0.02em serif tracking. The contact closing title runs slightly larger (clamp(2.25rem, 5.4vw, 4.75rem)) and inner-page titles at clamp(2.4rem, 6vw, 4.6rem).
- **Title** (Manrope 500, clamp(1.1rem, 1.35vw, 1.22rem), line-height 1.3, tracking -0.01em, Paper): benefit, channel and fact headings; process step titles run 1.15rem rising to 1.22rem at 900px.
- **Lead** (Manrope 400, clamp(1rem, 1.15vw, 1.075rem), line-height 1.7, Muted, max 46ch): the one-sentence intro beside a section title.
- **Body** (Manrope 400, 1rem, line-height 1.65 base; secondary paragraphs 1.7–1.75 in Paper Soft; the about intro steps up to clamp(1.15rem, 1.55vw, 1.32rem) at line-height 1.5 and tracking -0.01em): running copy. Supporting paragraphs stay narrow — 34–54ch depending on column.
- **Label** (Manrope 600, 0.72–0.78rem, uppercase, tracking 0.1–0.12em, Muted or Paper Soft): metadata keys only — the about fact terms, contact channel labels and footer column titles. This is a data label, not a decorative kicker: it never sits above a section title.
- **Brand** (Playfair Display italic 600, 1.45rem, line-height 1, tracking -0.015em, Paper with a Crimson full stop): the "Tomás Silvetti." wordmark in the header, footer and inner pages.
- **Numerals** (Playfair Display italic 500, 1.45rem rising to 1.7rem at 900px, line-height 1.2, Crimson): two-digit zero-padded process step numbers ("01"–"06").

Button labels are Manrope 600 at 0.9rem (0.84rem on the small header button), line-height 1.2, tracking 0.005em, sentence case. Mobile menu links are Playfair Display italic 500 at clamp(1.85rem, 8.4vw, 2.5rem), line-height 1.1, tracking -0.02em.

### Named Rules
**The Mixed-Voice Rule.** Every headline is a duet: upright Manrope line(s) paired with one Playfair Display italic phrase, which usually carries the last line and, when it is the payoff, wears Crimson. Never a whole headline in serif (the mobile menu and wordmark are navigation, not headlines) and never an emphasised phrase in sans.

**The Light Display Rule.** Large type gets lighter, not heavier: hero 200, section titles 300, serif emphasis 500. Nothing at heading scale is set at 600 or above; 600 is reserved for labels and button text, 500 for titles, navigation and serif accents.

**The Cover-Line Rule.** Only the hero sets Manrope in uppercase; every other headline is sentence case, and the italic phrase always keeps sentence case. Never set the serif in all caps.

## Layout

Mobile-first, single column, left-aligned. Content sits in a centred 1240px container with a fluid gutter of clamp(1.25rem, 4vw, 3rem) on each side; text stays left-aligned throughout, including inner pages, which centre their block only vertically. A fixed slim header (72px tall, 80px from 900px) sits over the hero and gains an Ink ground and a bottom hairline after 24px of scroll; anchor scrolling offsets by the header height plus 16px.

Sections are full-bleed bands separated by a 1px top rule. Each section carries a vertical rhythm of clamp(4.5rem, 9.5vw, 8.75rem) block padding. The hero is the only band without a top rule and always fills at least the viewport height (100svh): headline at the top, description and pills pinned to the bottom, availability status under the buttons on mobile and at the far right on desktop.

**Grid and section patterns.**
- **Hero:** a centred overlay grid as wide as the container including gutters runs behind the content, inset by one gutter. It draws hairline column rules every quarter of the width plus a closing right rule below 900px, and every twelfth from 900px (12 columns), at 65% opacity, masked to fade out at the top and bottom. The brief describes a 12-column grid; the build steps it down to 4 columns on small screens.
- **Section head:** stacked title then lead with a 1.5rem gap and clamp(2.75rem, 5vw, 4.25rem) bottom margin; from 900px it becomes a 7fr / 4fr grid with the lead right-aligned and bottom-aligned, column gap clamp(2rem, 5vw, 4rem).
- **About:** single column on mobile; from 900px a 12-column grid (2rem gap) with the heading block on columns 1–6 and body copy on columns 8–12. The three facts below sit on a top rule as stacked rows, then as three columns divided by left hairlines from 900px.
- **Benefits:** a hairline grid of six cells — one column on mobile, two from 640px, three from 900px — with left and bottom hairlines drawn per cell and zero outer padding on edge cells.
- **Process:** heading block above the list on mobile; from 900px a 4.4fr / 7fr split (gap clamp(3rem, 6vw, 6rem)) with the heading block sticky below the header (top offset = header height + 2.5rem). Each step is a numbered row: a 44px numeral column (64px from 900px) beside the body, divided by hairlines.
- **Contact:** closing headline full width, then a 5fr / 6fr split from 900px (gap clamp(3rem, 7vw, 6.5rem)): copy and channel list left, form panel right. The name and email fields share a row from 560px.
- **Footer:** three columns from 900px (brand 1.6fr, sections 0.7fr, contact 0.8fr); the bottom bar splits copyright and the quiet "Botón de arrepentimiento" pill, with 4.75rem right padding from 560px to clear the floating WhatsApp button (below 560px the pill wraps onto its own left-aligned line, already clear of the button). The hero status line carries the same 4.75rem right margin on desktop for the same reason.
- **Inner pages** (portfolio, 404): a full-height flex-centred block (min-height 100svh) carrying the wordmark, a title capped at 14em, 46ch of muted copy and two pill actions; no permanent header.

**Breakpoints in use:** 520px (hero buttons stack full-width below 520px; written as a max-width 519px query), 560px (form name/email row splits, submit sizes to content, footer bottom bar reserves 4.75rem right clearance for the WhatsApp button), 640px (hero display steps up, benefits grid becomes two columns), 900px (desktop navigation and header call-to-action replace the mobile toggle, header grows to 80px, hero reaches full display scale and the 12-column grid, two-column section splits, sticky process heading, three-column benefits and footer).

### Named Rules
**The Fold Rule.** The hero always fills at least 100svh: the headline owns the top, and the description, actions and status are pushed to the bottom edge. No other section is height-locked.

**The Rule-Between-Sections Rule.** Sections change by a full-bleed 1px hairline and vertical space, never by cards, boxes or background swaps; Footer Black is the only ground change on the page.

**The Gutter-Clearing Rule.** Fixed elements never sit over content. The footer bottom bar reserves 4.75rem of right clearance from 560px, and the availability status in the hero reserves the same from 900px, both to stay clear of the floating WhatsApp button.

## Elevation & Depth

The system is flat and printed. Depth is tonal and atmospheric, not stacked: Ink, Ink Soft and Footer Black separate planes, hairlines define edges, and the hero alone carries light. There are no card shadows, no blurred glass panels, no lifted surfaces at rest. Shadows exist for exactly three jobs: a neutral black drop under filled floating controls (primary pill and WhatsApp circle), a soft crimson halo around a focused field, and the crimson glow on the custom cursor dot, which is the cursor's own signature rather than a system-wide glow. The hero's light is the only ambient atmosphere: a large ember bloom bleeding in from the top-right (blurred 8px, breathing slowly over 14s) and a dim crimson falloff anchored to the bottom-left corner.

### Shadow Vocabulary
- **Filled control drop — rest** (`box-shadow: 0 14px 28px -18px rgba(0, 0, 0, 0.85)`): under the filled primary pill; neutral black with a negative spread so it reads as weight, not glow.
- **Filled control drop — hover** (`box-shadow: 0 18px 34px -18px rgba(0, 0, 0, 0.9)`): the pill's hover state, paired with a 2px lift.
- **Floating action drop** (`box-shadow: 0 16px 34px -14px rgba(0, 0, 0, 0.8)`): under the 56px WhatsApp circle.
- **Field focus halo** (`box-shadow: 0 0 0 3px rgba(229, 72, 63, 0.22)`): around a focused input or textarea, on top of the crimson border.
- **Cursor dot glow** (`box-shadow: 0 0 14px rgba(229, 72, 63, 0.9)`): the 6px crimson cursor dot only; a cursor signature pinned by the supplied reference, never copied onto buttons, text, cards or icons.

### Hero Light
- **Ember bloom** (`top: clamp(-360px, -24vw, -150px); right: clamp(-340px, -20vw, -110px); width: clamp(440px, 64vw, 940px)`; `background: radial-gradient(closest-side, rgba(245, 160, 82, 0.68), rgba(229, 72, 63, 0.36) 42%, rgba(229, 72, 63, 0) 72%)`; `filter: blur(8px)`): the signature top-right light; breathes with `ember-breathe 14s ease-in-out infinite alternate` (opacity 0.82→1, scale 0.98→1.05).
- **Crimson falloff** (`bottom: -34%; left: -26%; width: clamp(340px, 48vw, 700px)`; `background: radial-gradient(closest-side, rgba(201, 40, 43, 0.3), rgba(125, 22, 24, 0.12) 48%, rgba(125, 22, 24, 0) 74%)`; `filter: blur(8px)`): a static, much dimmer counterweight in the lower-left of the hero. The brief names a single ember bloom; the build adds this quiet second falloff inside the same hero.

### Named Rules
**The Flat-Paper Rule.** Surfaces are flat at rest. A shadow appears only under a filled control that floats (neutral black, negative spread), as a crimson halo on a focused field, or as the cursor dot's own glow. Never on cards, images, text or resting panels.

**The One Light Source Rule.** Atmosphere is a hero privilege: one ember bloom top-right and its dim crimson counterweight bottom-left, both inside the hero, both gone under reduced motion. No other section adds glow, gradient or blur.

## Shapes

The form language has two families and one stroke weight. Anything pressed is a pill (999px radius): the primary and ghost buttons, the small header call-to-action, the footer button, the WhatsApp tooltip. Anything typed into or contained is near-square: 3px on inputs and textareas, 4px on the form panel, 2px on the skip link and as the default focus-outline radius. Circular elements (50%) are reserved for icon wells and orbs: the 30px menu-toggle ring, 42px channel icon wells, the 7px status dot and its pulse ring, the 36px cursor ring, the 6px cursor dot, the glow blobs and the 56px WhatsApp button. Nothing sits at 8px or more except pills and circles; there are no rounded cards.

All outlines are 1px hairlines; icons are authored on a 24px viewBox with a 1.5px stroke, round caps and round joins, rendered at 16–28px. The recurring brand mark is typographic: the italic wordmark closed by a crimson full stop, echoed by the favicon (italic serif "T" with a crimson dot on near-black). Process numerals are italic serif and zero-padded. There are no media shapes (rounded thumbnails, avatars, angled cuts) in the system yet.

### Named Rules
**The Pill-or-Panel Rule.** If it is pressed, it is a pill (999px); if it is typed into or sits on, it is near-square (3px fields, 4px panel). Never a pill-shaped field and never a rounded card.

**The One-and-a-Half Stroke Rule.** Borders are 1px hairlines; icons are 1.5px strokes with round caps and joins on a 24px box. No filled icons except the WhatsApp brand glyph, no icon fonts, no emoji.

## Components

### Buttons
- **Shape:** fully pill (999px), 1px border, minimum height 50px, padding 0.8rem 1.55rem, 0.6rem gap to an inline 1.05rem icon; the label is Manrope 600, 0.9rem, line-height 1.2, tracking 0.005em, sentence case (never uppercase).
- **Primary:** Filled Crimson ground, On-Crimson text and icon, neutral drop shadow; the arrow-up-right icon follows the label. Used for "Hablemos de tu proyecto", "Empecemos tu proyecto", "Enviar mensaje" and the inner-page lead action.
- **Primary hover / active:** the ground deepens to Filled Crimson Hover, the shadow deepens, the button lifts 2px and the arrow-up-right icon nudges (2px, -2px); pressing returns it to translateY(0). Transitions run 0.35s on the default ease-out curve.
- **Ghost:** transparent ground, Line Strong 1px border, Paper text; usually paired with an arrow-right icon. Hover swaps the border to Paper, adds a 6% Paper wash and nudges the arrow-right icon 4px right. Used for "Ver portfolio" and "Volver al inicio".
- **Small:** the primary treatment compacted for the header ("Hablemos"): minimum height 42px, padding 0.5rem 1.15rem, 0.84rem label. Shown from 900px only.
- **Footer button:** "Botón de arrepentimiento" is a quiet ghost pill: minimum height 40px, padding 0.5rem 1.05rem, Line Strong border, Paper Soft text (0.82rem, 500); hover sets the border to Paper, a 5% Paper wash and Paper text.
- **Focus:** every control takes the global 2px Crimson outline at 4px offset. Below 520px the two hero buttons stack and stretch full-width, and the form submit does the same below 560px.
- **Icon pairing:** arrow-up-right on actions that move forward (contact, send, open); arrow-right on navigation to another page or back home.

### Inputs / Fields
- **Panel:** the contact form sits on Ink Soft with a 1px Line border, 4px radius and clamp(1.35rem, 3vw, 2.4rem) padding; fields stack with a 1.15rem gap.
- **Field:** label above in Manrope 600 at 0.82rem, Paper Soft, tracking 0.02em, sentence case; input and textarea on a 3.5% Paper wash, 1px Line Strong border, 3px radius, padding 0.8rem 0.95rem, text 0.95rem Paper, placeholder in Placeholder. Inputs are at least 48px tall; the textarea starts at 138px and resizes vertically.
- **Hover:** the border lightens to 42% Paper alpha.
- **Focus:** the border turns Crimson, the wash rises to 5% Paper and a 3px translucent crimson halo surrounds the field; the native outline is removed because the halo and border replace it.
- **States:** no custom invalid or disabled styling exists; validation is native browser validation. The form is honestly non-functional — submitting prints a status line (Paper Soft, 0.86rem) under a hairline, above the hint that points to WhatsApp. The hint link is Paper with a 1px Crimson underline at 3px offset; hover turns it Crimson.

### Navigation
- **Header:** fixed, full-width, 72px tall (80px from 900px), transparent over the top of the hero and switching to an Ink ground with a 1px Line bottom border after 24px of scroll or while the mobile menu is open (0.4s ease). Three zones: wordmark left, links centred, actions right.
- **Wordmark:** the Brand role — Playfair Display italic 600, Paper, closed with a Crimson full stop ("Tomás Silvetti."), 1.45rem; never uppercased, never paired with an icon.
- **Desktop links** (900px and up): Manrope 500 at 0.9rem in Paper Soft with clamp(1.5rem, 2.5vw, 2.5rem) gaps; hover and the in-view section (scroll-spy) turn Paper and draw a 1px Crimson underline that scales in from the left over 0.4s on the ease-out curve. The small primary pill "Hablemos" closes the row.
- **Mobile toggle** (below 900px): a "Menú" label (0.875rem, 500, 0.01em) beside a 30px circular ring (1px Line Strong) holding two 10px × 1px Paper bars; open turns the ring Crimson with a 12% Crimson fill, rotates the bars into a close mark and switches the label to "Cerrar". The control is at least 44px tall.
- **Mobile menu:** a full-height Ink panel dropping from under the header (slides 10px and fades in over 0.35–0.45s). Links are hairline-ruled rows in Playfair Display italic 500 at clamp(1.85rem, 8.4vw, 2.5rem), Paper, each with a Crimson arrow-up-right icon at 55% opacity; rows rise 14px in a stagger of 45ms each after a 60ms lead, and hover shifts the link 0.5rem right and fully reveals the icon. The foot holds two quiet secondary links ("Ver portfolio", "Escribime por WhatsApp" — 0.95rem, 500, Paper Soft, Crimson icons) and a Muted 0.8rem note.
- **Skip link:** a Paper-filled tab (Ink text, 0.875rem, 600, 0.75rem × 1.1rem padding, 2px radius) that drops into the top-left corner on focus.
- **Footer navigation:** column links are Muted at 0.93rem with 0.3rem block padding; hover turns Paper. Column titles use the Label role.

### Hairline Grid & List (Benefits, Facts, Steps, Channels)
No cards exist. Every repeating content unit is an open cell or row on hairlines, with no background fill, no radius and no shadow. This is the signature content pattern.
- **Benefit cell:** a 28px Crimson 1.5px-stroke icon in a plain inline well, a title 1.35rem below, a Muted description (0.95rem, line-height 1.68, max 36ch) below that. Cell padding 1.9–2.1rem on mobile growing to 2.5rem × clamp(1.5rem, 2.8vw, 2.75rem) at 900px; the grid runs 1 / 2 / 3 columns at base / 640px / 900px with left and bottom hairlines. On hover (hover-capable devices only) the icon warms from Crimson to Ember and lifts 3px.
- **Fact row:** a Label-role term (Muted, uppercase, 0.12em) over a Paper 500 1rem value; stacked rows with bottom hairlines on mobile, three columns separated by left hairlines from 900px, padding 1.5rem 2rem 1.65rem.
- **Step row:** a 44px numeral column (64px from 900px) holding the italic Crimson number; body title (Title role) over Muted text (0.95rem, line-height 1.68, max 54ch). Row padding 1.6rem rising to 1.9rem at 900px, a hairline between rows. On hover (hover-capable only) the number warms to Ember and the title slides 4px right.
- **Channel row:** a 42px circular hairline icon well (Crimson 20px icon) beside the Label-role channel name and a Paper 500 value, with a Muted arrow-up-right at the far right. Hover tints the well with 10% Crimson and a 60%-alpha Crimson border, turns the arrow Paper and nudges it (2px, -2px).

### Hero (The Cover)
The hero is the system's signature composition and always fills 100svh. Layered behind the content: the Ink ground, the top-right ember bloom, the bottom-left crimson falloff and the masked hairline column grid. Above them: the three-line headline (uppercase Manrope 200 lines against Playfair italic lines, with "negocio" in Crimson), then the description (Paper Soft, clamp(1rem, 1.25vw, 1.125rem), line-height 1.65, max 46ch) and two pills — primary "Hablemos de tu proyecto" and ghost "Ver portfolio" — pinned to the bottom.
- **Entrance:** each headline line rises from below its own mask (translateY 112% → 0) over 1.15s on the ease-out curve, staggered 80ms / 200ms / 320ms; the description block fades and rises 16px at 550ms, the status line at 700ms. Start states exist only inside the animations, so without motion the content simply sits visible.
- **Status line:** a 7px Crimson dot with a 1px Crimson ring pulsing outward (2.8s ease-out, opacity 0.7→0, scale 0.6→1.7) beside "Disponible para nuevos proyectos" in Muted at 0.82rem / 500 / 0.02em. Under the buttons on mobile, bottom-right on desktop with a 4.75rem right margin.
- **Scroll reveal:** sections below the hero mark blocks to rise 22px into place over 0.9s on the ease-out curve with per-item delays (90ms steps in the benefits grid, 120ms and 200ms in two-column blocks). The rest state is visible; the hidden start exists only when JavaScript is running, and reduced motion removes it entirely.

### Custom Cursor
A desktop-only signature taken from the supplied cursor reference: a 6px Crimson dot that tracks the pointer 1:1, wrapped in a 36px hairline ring (1px, 50% Paper alpha) that lags behind, easing 16% of the distance per frame. The dot carries the Crimson glow. Over any interactive element (links, buttons, fields, labels, the cursor target area) the ring scales to 1.6, turns Crimson and fills with 10% Crimson while the dot shrinks to 0.6; pressing shrinks the ring to 0.82 (1.3 while hovering an interactive element). On text inputs the native text caret returns. The cursor only activates on fine, hover-capable pointers without reduced motion; everywhere else the native cursor is untouched.

### Floating WhatsApp Button
A 56px circular Filled Crimson button fixed to the bottom-right (offset clamp(1rem, 2.4vw, 2rem), respecting the bottom safe-area inset, layered above content and below the header), carrying the 26px On-Crimson WhatsApp glyph inside a 1px translucent white ring and the floating action drop shadow. A pill tooltip ("¿Hablamos?", Ink Soft ground, Line Strong border, Paper 0.8rem 500) slides in from the left on hover or keyboard focus and is hidden on touch devices. It fades and rises into place 700ms after load when JavaScript is present; hover lifts 3px and deepens the fill to Filled Crimson Hover; press scales to 0.96.

### Icons
All icons are authored line SVGs with one recipe: 24px viewBox, 1.5px stroke, round caps and joins, no fill, decorative and hidden from assistive tech. Six benefit icons (bolt, search, layout, tag, devices, pulse) render at 28px in Crimson; UI icons (arrow-up-right, arrow-right, mail) render at 16–27px depending on context (arrow-down is drawn in the icon set but not placed on any current page); the WhatsApp glyph is the single filled brand icon.

## Do's and Don'ts

### Do:
- **Do** set every headline as a mixed-voice duet: upright Manrope 200–300 lines answered by one Playfair Display italic 500 phrase that carries the last line; colour that phrase Crimson when it is the payoff.
- **Do** keep display type light (200 hero, 300 section titles) with tight tracking (-0.035em to -0.04em) and sentence case outside the hero; uppercase belongs to the hero's Manrope lines only.
- **Do** build content on hairlines: full-bleed 1px rules between sections, 1px grid and list rules in Line, and Line Strong only on control borders.
- **Do** keep the palette warm: Ink family grounds, Paper and Paper Soft text, Muted for supporting copy, Crimson as spot ink, Ember only for bloom and hover warmth.
- **Do** use pills (999px) for every button and near-square corners (3px fields, 4px panels, 2px skip link) for everything else; circles (50%) for icon wells, dots and orbs.
- **Do** keep the hero as the only atmosphere: one breathing ember bloom top-right, one dim crimson falloff bottom-left and the masked hairline column grid (4 columns mobile, 12 from 900px); nothing similar in later sections.
- **Do** draw icons inline on a 24px viewBox with a 1.5px stroke, round caps and round joins, sized 16–28px; use the filled WhatsApp glyph only for the WhatsApp brand.
- **Do** give focus a visible, consistent treatment: the global 2px Crimson outline at 4px offset; fields instead swap to a Crimson border plus a 3px crimson halo.
- **Do** reserve 4.75rem of right clearance for the floating WhatsApp button (footer bottom bar from 560px, hero status line from 900px).
- **Do** gate the custom cursor to fine, hover-capable pointers and disable cursor, reveals, bloom drift and pulse under prefers-reduced-motion; content must render complete with JavaScript off.
- **Do** run state transitions on the single ease-out curve (0.3–0.45s for state, 0.9s for reveals, 1.15s for the hero rise) and keep the drop shadows under filled controls neutral black.

### Don't:
- **Don't** build cards: no filled panels, rounded tiles, icon badges or drop shadows for benefits, facts, steps or channels — hairlines and grid columns only.
- **Don't** use Crimson as a background wash, card fill, gradient text or neon glow; don't introduce a second accent hue or an upright Playfair Display face (italic is the only serif voice loaded).
- **Don't** bold headlines, set serif in all caps, add decorative kickers above section titles, or set a whole headline in serif.
- **Don't** round inputs into pills or square buttons off; don't add 8px+ corner radii, glass blur panels or light-theme sections.
- **Don't** copy the cursor's zero-offset glow onto buttons, text, icons or cards, and don't colour the filled-button shadow crimson; filled controls keep neutral black drops.
- **Don't** add ambient glow or gradients outside the hero, and don't run any loop other than the 14s bloom breath and the 2.8s status pulse.
- **Don't** add bounce, spring or long cinematic motion; nothing moves more than a 22px reveal rise, a 2–4px hover nudge or the hero's masked line rise.
- **Don't** replace hairlines with 2px borders or coloured borders outside the crimson field focus, the channel-well hover and the navigation underline.
