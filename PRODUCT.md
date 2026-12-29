# Product

<!-- impeccable:product-schema 1 -->

> Source: subagent build from the user's written brief. No interview round was available; every statement below is taken from the brief or marked as an inference.

## Platform

web

## Stack

Astro 7 static site (existing project). No UI framework or CSS library; scoped component styles over shared design tokens. (Inference from the existing scaffold.)

## Users

Spanish-speaking (Argentina) small-business owners, entrepreneurs and professionals evaluating a freelance web developer for a new or redesigned website. They usually arrive from a search, a referral or a direct link, often on a phone, and decide within seconds whether this person looks trustworthy enough to contact. (Inferred from the brief's location cues — "botón de arrepentimiento", voseo — and the stated goal of transmitting confidence.)

## Product Purpose

One-page landing for Tomás Silvetti, web developer and university student. It explains what he does, what a website can do for a business, how the process works, and gives a clear way to start a conversation. Success: the visitor understands the offer in the first viewport and contacts Tomás or opens the portfolio.

## Positioning

Personal, direct work with editorial care: the site is designed and built by the same person who listens to the business, without agency layers or template feel.

## Operating Context

- Single landing page (`/`) with: hero, about ("Sobre mí"), benefits, step-by-step process, contact and footer; plus `/portfolio` and a 404 page.
- Navigation links to every section; floating WhatsApp button; custom cursor; mobile dropdown menu.
- Contact form is intentionally non-functional (no backend).
- Footer includes a non-functional "Botón de arrepentimiento" button.

## Capabilities and Constraints

- Static Astro output; no backend, database, analytics or CMS.
- The contact form must not pretend to send messages; it should say plainly that it is not active yet and point to WhatsApp.
- WhatsApp number, email address and the hero description are placeholders to be replaced by the owner; the hero description carries a replace marker in the source.
- The benefits titles are fixed: velocidad, presencia online, información estructurada, relación calidad-precio, acceso multiplataforma, disponibilidad alta.
- The process has six fixed steps: contacto, detección del problema, recolección de necesidades y materiales, desarrollo, entrega, a disfrutar.
- Do not add filler sections, fake testimonials, made-up prices or metrics.

## Brand Commitments

- Language: Spanish (Argentina, natural voseo where it reads naturally).
- Voice: natural formality; confident, warm and plain-spoken. No hype, no superlatives, no jargon for its own sake.
- Supplied design reference: dark editorial hosting page (user-supplied image, not shipped). Match its feeling and style — near-black ground, crimson/ember light, large type mixing light sans with italic serif, faint grid and hairline rules, pill-shaped calls to action — not its content.
- Supplied cursor reference: dot plus ring (user-supplied image, not shipped), recoloured to the reference palette.
- Typography: Manrope for general text; Playfair Display for editorial accents.
- Visual system: subtle borders, minimal radii, minimal shadows, consistent SVG icons, generous negative space, high legibility.

## Evidence on Hand

- No real projects, clients, testimonials, prices, metrics, photos, email address or phone number exist yet. Do not fabricate proof; use clearly replaceable placeholders for contact details.
- `/portfolio` exists as a placeholder page.

## Product Principles

- Clarity first: a first-time visitor knows what is offered, for whom, and what to do next inside one viewport.
- Show the person: Tomás's name, role and way of working are visible and human.
- Calm confidence: fewer, better elements; no decorative noise; every section moves toward contact or portfolio.
- Honest by default: placeholder content and inactive controls are labelled as such, never faked.

## Accessibility & Inclusion

- High legibility on dark ground: body text at least 4.5:1, large display text at least 3:1.
- Semantic landmarks, skip link, keyboard-operable navigation and menu, visible focus rings.
- `prefers-reduced-motion` respected: no custom cursor, no reveal animations, no drifting glow.
- Custom cursor only on fine-pointer devices; native cursor otherwise.
