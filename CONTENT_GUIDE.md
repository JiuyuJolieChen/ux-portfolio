# Content Guide

Where to find and edit all text content in this portfolio.

---

## Home Page — `src/pages/Home.jsx`

| Content | What to edit |
|---|---|
| **"UX Researcher"** label | Line ~22 — the uppercase tagline above the heading |
| **"Turning research into meaningful impact"** | Line ~24 — the main `<h1>` heading |
| **Bio paragraph** | Line ~27 — the intro paragraph below the heading |
| **Profile picture** | `public/profile.png` — replace this file with your own photo |
| **"Selected Work"** heading | Line ~44 — section title above the case study cards |
| **"Let's connect"** section | Lines ~59–65 — heading, paragraph, and email link (`mailto:hello@example.com`) |

---

## Case Study Data — `src/data/projects.js`

All three case studies are defined as objects in a single array. Each object has:

| Field | Purpose |
|---|---|
| `id` | URL slug (e.g. `shuttle-service` → `/case-study/shuttle-service`) |
| `title` | Card heading + case study page title |
| `subtitle` | Short description shown on the card and case study hero |
| `tags` | Pill labels on the card (array of strings) |
| `color` | Accent color hex for the card banner and bullet dots |
| `context` | "Context" section text |
| `coreObjectives` | "Core Objectives" bullet list (array of strings) |
| `methodology` | "Methodology" section text |
| `findings` | "Findings" section text |
| `impact` | "Impact" section text (set to `null` to hide) |
| `limitations` | "Limitations" section text (set to `null` to hide) |

### Current case studies:
1. **Shuttle Service Optimization** — `id: 'shuttle-service'`
2. **IPV Cause Exploration** — `id: 'ipv-cause-exploration'`
3. **Digital Wellness App Evaluation** — `id: 'digital-wellness-app'`

> To add a new case study, copy an existing object in the array and fill in the fields. It will automatically appear on the home page and get its own route.

---

## About Page — `src/pages/About.jsx`

| Content | What to edit |
|---|---|
| **"About Me"** label | Line ~34 — uppercase tagline |
| **"Researcher, storyteller, advocate for the user."** | Line ~38 — page heading |
| **Bio paragraphs** (3 paragraphs) | Lines ~43–60 — your background, education, and motivation |
| **Research Philosophy** (4 cards) | Lines ~68–84 — array of `{ title, desc }` objects |
| **Skills & Tools** (12 tags) | Lines ~13–26 — the `skills` array at the top of the component |

---

## Navbar — `src/components/layout/Navbar.jsx`

| Content | What to edit |
|---|---|
| **"Portfolio"** logo text | Line ~43 |
| **Nav links** (Work, About, Resume, LinkedIn) | Lines ~19–28 — the `navLinks` array. Change `to` for URLs, `label` for display text |

---

## Footer — `src/components/layout/Footer.jsx`

| Content | What to edit |
|---|---|
| **Copyright text** | Line ~6 |
| **Email link** | Line ~10 — `href="mailto:hello@example.com"` |
| **LinkedIn link** | Line ~16 — `href="https://linkedin.com"` |

---

## Static Assets — `public/`

| File | Purpose |
|---|---|
| `profile.png` | Profile photo displayed in the Home page hero |
