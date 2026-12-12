# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no frameworks, no CDN, no web fonts. Must run offline by double-clicking `makieta/index.html` and from GitHub Pages. App data lives in `makieta/dane/*.js` (window globals), not JSON, because `file://` blocks fetch.

## Users

- **Primary evaluator of this surface: the ideathon jury** (Urban Lab Lublin, Wydział Zdrowia i Profilaktyki UM Lublin, city officials) watching a ~70-second live demo on a projector, Monday 14.12.2026. The surface is designed first for them: it must read instantly from the back of a room and sell the idea in one pass.
- **Product user (the story the demo tells): men 18–30 in Lublin** who rarely use health education – shift workers, amateur footballers, gamers, technical students. Persona: Kuba, 23, warehouse shifts, amateur league, online games; knows he "should get checked" but won't go. Opens the app from a QR code, often late in the evening.

## Product Purpose

A free web app that does a 10-minute "przegląd techniczny faceta" across three areas required by the organizers – Głowa (mental health), Paliwo (alcohol and substances), Podwozie (testicular self-exam and cancer) – and turns each result into one concrete next step in Lublin: a place, a phone call, a conversation or a reminder. Success = the jury believes the City could run it in 2027; in the pilot, success = completed check-ups and clicks on "zadzwoń / umów / pokaż na mapie".

## Positioning

Not an information campaign: a car-service metaphor in the users' own language plus an assistant ("Mechanik") that goes from a screening result to a specific, real, free place in Lublin. No account, no name, results stay in the browser.

## Operating Context

Demo on a laptop connected to a projector, possibly without internet. Demo path: dashboard → Paliwo module → yellow light → ask Mechanik "co mam z tym zrobić?" → answer + place on the Lublin map → reminder. Real-life use: phone browser after scanning a QR at an amateur match, field "PIT STOP" tent, workplace or e-sport event.

## Capabilities and Constraints

- 5 screens: dashboard with 3 warning lights → module questions → result (color + "to nie diagnoza") → help map of Lublin (static, schematic) → reminders with RODO consent. Plus chat with Mechanik (scripted, looks live) and an info screen on how Mechanik works and what happens to data.
- Does not diagnose. Red/crisis states always show crisis phones (800 70 2222, 733 588 900, 112) and "porozmawiaj z człowiekiem".
- Mechanik is scripted for the demo; the team states this openly to the jury.
- Only fictional personal data in the mockup. No external maps (Google/Leaflet).

## Brand Commitments

- Name: PIT STOP Lublin (working). Terminology: przegląd, kontrolka, Głowa / Paliwo / Podwozie, Mechanik, deska rozdzielcza.
- Palette fixed by the team (`MASTER_PROMPT.md` 6): asphalt `#0F1720`, pit-stop orange `#FF5A1F`, "ready" green `#2BB673`, text `#F5F5F5`. System fonts only.
- Voice: concrete, sporty, with humor; no moralizing, no fear tactics, no "real man" stereotype.

## Evidence on Hand

- Help places and phones: `makieta/dane/miejsca.js` (sources in `docs/ZRODLA.md`, status "kandydat" until verified).
- Module content: `makieta/dane/moduly.js`, `docs/MODULY.md`. Mechanik scripts: `makieta/dane/mechanik.js`.
- Stats (candidates): 84% of suicides in PL in 2023 were men; testicular cancer is the most common cancer in men 20–44.
- No interviews, quotes, testimonials or usage numbers yet – do not fabricate them.

## Product Principles

1. One concrete step in Lublin beats any amount of information.
2. Never diagnose; always offer a human in a crisis.
3. Their language, their places, their hours.
4. Nothing personal leaves the browser.
5. Readable from the back of the room.

## Accessibility & Inclusion

WCAG AA contrast minimum (higher for projector use); color is never the only signal (warning lights also carry text labels); keyboard-operable; respects reduced motion.
