# Infinity Assurance — Old Site Replica Design

**Date:** 2026-05-16  
**Branch:** develop  
**Goal:** Replicate the August 2025 archived infinityassurance.ca website as a clean Node.js/Express app.

---

## 1. Context

The archived site (web.archive.org snapshot, Aug 3 2025) was a WordPress/Divi theme site. The user downloaded all assets into `old-website/`. This spec describes rebuilding it as a maintainable Express+EJS app on a new `develop` branch, preserving the exact visual design, content, and layout.

---

## 2. Architecture

**Stack:** Node.js, Express 5, EJS, no database.

```
develop branch
├── server.js                     ← Express app, 5 routes
├── package.json                  ← unchanged (express, ejs, helmet)
├── data/
│   └── site-data.js              ← all page content as JS objects
├── views/
│   ├── home.ejs                  ← unique home layout (slider, grids, form)
│   └── inner-page.ejs            ← shared template for 4 inner pages
└── public/
    ├── styles.css                ← green Divi-style CSS
    ├── app.js                    ← slider JS + mobile menu toggle
    └── images/                   ← all assets copied from old-website/
```

---

## 3. Routes

| Method | Path | Handler | Template |
|--------|------|---------|----------|
| GET | `/` | home | `home.ejs` |
| GET | `/about` | about | `inner-page.ejs` |
| GET | `/services` | services | `inner-page.ejs` |
| GET | `/news` | news | `inner-page.ejs` |
| GET | `/contact` | contact | `inner-page.ejs` |
| POST | `/contact` | contactSubmit | `inner-page.ejs` (thank-you state) |
| * | `*` | 404 | `inner-page.ejs` |

---

## 4. Images

All images copied from `old-website/` to `public/images/`:

| File | Used in |
|------|---------|
| `infinity-symbol-1.png` | Header logo |
| `infinity-banner-logo-green-1.png` | Services section |
| `o-TRAVEL-YOUNG-facebook-300x225.jpg` | Insurance card — Travel |
| `clearwater-beach-florida-Life-Insurance-quotes-300x225.jpg` | Insurance card — Life |
| `denta-health-300x225.jpg` | Insurance card — Health & Dental |
| `man-on-motorbike-1-1.png` | Icon — Disability |
| `visa-95.png` | Icon — Super Visa / Visitor Visa |
| `critical-illness-95.png` | Icon — Critical Illness |
| `TRAVEL-95.png` | Icon — Travel |
| `juvenile-95.png` | Icon — Juvenile |
| `accident-1.png` | Icon — Medical/Accident |
| `medical-95.png` | Icon — Dental & Health Plans |
| `quote-marks.jpg` | Testimonials section |
| `insurance-title-image_tcm7-198694.jpg` | About/passion section |
| `manulife_logo.gif` | Partners |
| `manulife_logo(1).gif` | Partners |
| `21stCenturyLogo-300x113.jpg` | Partners |
| `image001.jpg` | Partners |
| `destination-300x205.jpg` | Partners |
| `sunlife_logo.gif` | Partners |
| `CPP-w217.png` | Partners |
| `logo6-300x82.png` | Partners |

---

## 5. Home Page Sections

Rendered by `home.ejs`. Sections in document order:

### 5.1 Header
- Sticky, green background (`#416844`)
- Logo: `infinity-symbol-1.png`, links to `/`
- Nav: Home, About Us, Services, News, Contact Us
- Mobile: hamburger toggle at ≤767px

### 5.2 Hero Slider
- Full-width, auto-advances every 5500ms
- 6 slides, each with: background image (CSS `background-image`), overlay, title `<h2>`, body text, CTA button
- Prev/Next arrows + numbered dot controls
- Slide content:

| # | Title | Body | CTA |
|---|-------|------|-----|
| 1 | Life Insurance | Life can change quickly, secure your Family's future. | Compare Insurance |
| 2 | Health & Dental | A healthy smile could mean better health – that's why you need a good health insurance. | Get Quote |
| 3 | Travel Insurance | Travel knowing you and your family are well protected. | Get Quote |
| 4 | Disability Insurance | Disability Insurance is vital, but most people are under-insured in this area. | Get Quote |
| 5 | Juvenile Insurance | Give your child an advantage for life, insure them with a Juvenile Insurance today! | Get Quote |
| 6 | Super Visa Insurance | Inviting Parents or Grandparents on Super Visa? Get Super Visa Insurance today! | Compare Insurance |

- **Slider background images were not included in the `old-website/` download** (these were large remote images: `slider5.jpg`, `banner-dental.jpg`, `slider9.jpg`, `disability-insurance-banner-980x280.png`, `portland-banner-7.jpg`, `Supervisa-web.jpg`). Each slide will render with a solid green (`#416844`) gradient background so the text/CTA is fully visible. The user can drop replacement images into `public/images/` and update the CSS references at any time.

### 5.3 Insurances Section
- Green `INSURANCES` heading (centered)
- 3-column equal grid:
  - Travel & Super Visa (image + green button)
  - Life Insurance (image + green button)
  - Health & Dental (image + green button)

### 5.4 Compare Rates CTA Band
- Full-width dark green section
- Heading: "Compare Insurance Rates Online"
- Orange button: "Compare Insurances" → `/services`

### 5.5 Services Icon Grid
- Centered `infinity-banner-logo-green-1.png`
- 4-column grid, 2 icons per column (8 total):
  - Col 1: Disability, Super Visa
  - Col 2: Critical Illness, Travel
  - Col 3: Juvenile, Medical
  - Col 4: Dental & Health Plans, Visitor Visa
- Each icon links to `/contact` (get quote)
- Green CTA band below: "Have inquiry about any of above insurance?" + "Get Quote" button

### 5.6 Our Belief / Our Team
- 2-column split:
  - Left (green bg): "Our belief:" + Patricia Fripp quote
  - Right (light grey bg): "Our Team" heading + company description

### 5.7 Our Partners Accordion
- Collapsible panel, open by default
- Contains all partner logos inline

### 5.8 Why Act / Testimonials
- 2-column dark section:
  - Left: "Why Should You Take Action Immediately?" + insurance benefits bullet list (quoted from The Cooperators)
  - Right: quote-marks.jpg + "What our Clients Say" + 3 client quotes as `<ul>`

### 5.9 Passionate About Clients
- Heading: "We are Passionate About Helping Our Clients Get the Best Compensation"
- 2-column: left = company paragraph, right = `insurance-title-image_tcm7-198694.jpg`

### 5.10 Contact Section
- 2-column parallax:
  - Left: "OUR ADDRESS" — 5 Melanie Drive, Unit 10, Brampton, ON, L6T 4K8 | Tel: 905-799-800 | Mobile: 647-770-0450 | Hours: Mon–Fri 9–18, Sat 11–17
  - Right: "ONLINE APPOINTMENT" form — Name, Email, Message, Submit (POST `/contact`)

### 5.11 Footer
- Black background
- Footer nav: Home, About Us, Services, News, Contact Us
- Social icon links: Facebook, Twitter, Google+, RSS (href `#` placeholders)
- Copyright line: "Designed by Dexdam"

---

## 6. Inner Page Template (`inner-page.ejs`)

Shared layout for About Us, Services, News, Contact Us.

Structure:
- Same sticky green header
- Page hero band (green bg, white text): page title + subtitle
- Content section: text + optional image or cards
- Same black footer

Content for each page lives in `data/site-data.js` as a plain object.

---

## 7. Styling

### Colours
| Token | Value | Usage |
|-------|-------|-------|
| `--green` | `#416844` | Header, CTA bands, accent |
| `--black` | `#000000` | Footer |
| `--white` | `#ffffff` | Text on dark sections |
| `--grey-light` | `#e2e2de` | Our Team column bg |
| `--orange` | `#f38215` | CTA buttons (orange variant) |

### Typography
- Font: **Open Sans** via Google Fonts (`400`, `700`)
- Nav links: bold, uppercase
- Headings: bold

### Responsive
- ≤980px: 3-col grids → 2-col, icon grid → 2-col
- ≤767px: mobile hamburger menu, all grids → 1-col

---

## 8. JavaScript (`public/app.js`)

Two behaviours:
1. **Slider:** auto-advance every 5500ms, prev/next arrow click, dot click, pause on hover
2. **Mobile menu toggle:** hamburger button toggles `.open` class on `#site-nav`

---

## 9. Contact Form

- POST `/contact` handled server-side in `server.js`
- No email sending — server reads body, re-renders `inner-page.ejs` with `submitted: true`
- EJS shows "Thank you, we will be in touch." message when `submitted` is true

---

## 10. What Is NOT Replicated

- WordPress admin / login
- Compare Insurance quote tool (external links preserved as `/services` or `#`)
- Health plan external links (memberhealthplan.com, Manulife travel) — buttons link to `/services`
- WP emoji / Wayback toolbar scripts
- RSS feed

---

## 11. Out of Scope

- SEO meta beyond `<title>` and `<meta name="description">`
- Actual email delivery from contact form
- Blog/News post listing (News page = static placeholder matching style)
