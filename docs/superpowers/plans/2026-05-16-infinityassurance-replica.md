# Infinity Assurance Old-Site Replica — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the August 2025 infinityassurance.ca website as a clean Express+EJS app on the `develop` branch, preserving the original green Divi-style layout, all content, and all images.

**Architecture:** Two EJS templates (`home.ejs` for the full homepage with slider/grids/form; `inner-page.ejs` for About, Services, News, Contact). `data/site-data.js` holds all page content. `server.js` owns all routing including POST /contact. All images live in `public/images/`.

**Tech Stack:** Node.js, Express 5, EJS 3, Helmet 8, Supertest 7 (dev/test only), Node built-in test runner (`node:test`).

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `public/images/` | All site images (copied from `old-website/`) |
| Create | `tests/routes.test.js` | Route smoke tests (all 7 assertions) |
| Rewrite | `data/site-data.js` | All page content objects |
| Rewrite | `server.js` | 5 GET routes + POST /contact + 404, exports `app` |
| Create | `views/home.ejs` | Full home layout: header, slider, all sections, footer |
| Create | `views/inner-page.ejs` | Inner page layout: header, hero band, cards, contact form, footer |
| Rewrite | `public/styles.css` | Green Divi-style CSS, responsive |
| Rewrite | `public/app.js` | Slider auto-advance + mobile menu toggle |
| Delete | `views/page.ejs` | Replaced by home.ejs + inner-page.ejs |

---

## Task 1: Copy images to public/images/

**Files:**
- Create: `public/images/` (directory + all images)

- [ ] **Step 1.1: Create the images directory and copy all assets**

```powershell
New-Item -ItemType Directory -Force -Path "public\images"
Copy-Item "old-website\infinity-symbol-1.png"                              "public\images\"
Copy-Item "old-website\infinity-banner-logo-green-1.png"                  "public\images\"
Copy-Item "old-website\o-TRAVEL-YOUNG-facebook-300x225.jpg"               "public\images\"
Copy-Item "old-website\clearwater-beach-florida-Life-Insurance-quotes-300x225.jpg" "public\images\"
Copy-Item "old-website\denta-health-300x225.jpg"                          "public\images\"
Copy-Item "old-website\man-on-motorbike-1-1.png"                          "public\images\"
Copy-Item "old-website\visa-95.png"                                        "public\images\"
Copy-Item "old-website\critical-illness-95.png"                            "public\images\"
Copy-Item "old-website\TRAVEL-95.png"                                      "public\images\"
Copy-Item "old-website\juvenile-95.png"                                    "public\images\"
Copy-Item "old-website\accident-1.png"                                     "public\images\"
Copy-Item "old-website\medical-95.png"                                     "public\images\"
Copy-Item "old-website\quote-marks.jpg"                                    "public\images\"
Copy-Item "old-website\insurance-title-image_tcm7-198694.jpg"              "public\images\"
Copy-Item "old-website\manulife_logo.gif"                                  "public\images\"
Copy-Item "old-website\manulife_logo(1).gif"                               "public\images\"
Copy-Item "old-website\21stCenturyLogo-300x113.jpg"                        "public\images\"
Copy-Item "old-website\image001.jpg"                                       "public\images\"
Copy-Item "old-website\destination-300x205.jpg"                            "public\images\"
Copy-Item "old-website\sunlife_logo.gif"                                   "public\images\"
Copy-Item "old-website\CPP-w217.png"                                       "public\images\"
Copy-Item "old-website\logo6-300x82.png"                                   "public\images\"
Copy-Item "old-website\twitter-social-media-300x157.png"                   "public\images\"
```

- [ ] **Step 1.2: Verify count**

```powershell
(Get-ChildItem "public\images").Count
```
Expected output: `23`

- [ ] **Step 1.3: Commit**

```bash
git add public/images/
git commit -m "feat: copy all site images to public/images"
```

---

## Task 2: Install supertest and write route tests

**Files:**
- Modify: `package.json`
- Create: `tests/routes.test.js`

- [ ] **Step 2.1: Install supertest**

```bash
npm install --save-dev supertest
```

Expected: `added N packages` with no errors.

- [ ] **Step 2.2: Add test script to package.json**

In `package.json`, change the `"scripts"` block to:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js",
  "test": "node --test tests/routes.test.js"
},
```

- [ ] **Step 2.3: Create tests/routes.test.js**

Create `tests/routes.test.js` with this exact content:

```js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../server');

test('GET / returns 200 and contains Life Insurance', async () => {
  const res = await request(app).get('/');
  assert.equal(res.status, 200);
  assert.ok(res.text.includes('Life Insurance'), 'home must include Life Insurance slide');
});

test('GET /about returns 200', async () => {
  const res = await request(app).get('/about');
  assert.equal(res.status, 200);
  assert.ok(res.text.includes('About Us'));
});

test('GET /services returns 200', async () => {
  const res = await request(app).get('/services');
  assert.equal(res.status, 200);
  assert.ok(res.text.includes('Services'));
});

test('GET /news returns 200', async () => {
  const res = await request(app).get('/news');
  assert.equal(res.status, 200);
  assert.ok(res.text.includes('News'));
});

test('GET /contact returns 200 and contains ONLINE APPOINTMENT', async () => {
  const res = await request(app).get('/contact');
  assert.equal(res.status, 200);
  assert.ok(res.text.includes('ONLINE APPOINTMENT'));
});

test('POST /contact returns 200 and shows thank-you message', async () => {
  const res = await request(app)
    .post('/contact')
    .type('form')
    .send('name=Test&email=test%40example.com&message=Hello');
  assert.equal(res.status, 200);
  assert.ok(res.text.includes('Thank you'), 'POST /contact must render thank-you message');
});

test('GET /nonexistent returns 404', async () => {
  const res = await request(app).get('/nonexistent-page-xyz');
  assert.equal(res.status, 404);
});
```

- [ ] **Step 2.4: Run tests — expect all to fail (templates don't exist yet)**

```bash
npm test
```

Expected: errors referencing missing templates or `app` not exporting correctly. This confirms the tests are wired up and real.

- [ ] **Step 2.5: Commit test scaffolding**

```bash
git add package.json package-lock.json tests/routes.test.js
git commit -m "test: add route smoke tests with supertest"
```

---

## Task 3: Rewrite data/site-data.js

**Files:**
- Rewrite: `data/site-data.js`

- [ ] **Step 3.1: Replace data/site-data.js with this content**

```js
module.exports = {
  home: {
    title: 'Infinity Assurance | Insurance Services',
    description: 'Infinity Assurance provides trusted insurance services across Ontario.',
    slides: [
      {
        title: 'Life Insurance',
        body: "Life can change quickly, secure your Family's future.",
        cta: { label: 'Compare Insurance', href: '/services' }
      },
      {
        title: 'Health &amp; Dental',
        body: "A healthy smile could mean better health – that's why you need a good health insurance.",
        cta: { label: 'Get Quote', href: '/contact' }
      },
      {
        title: 'Travel Insurance',
        body: 'Travel knowing you and your family are well protected.',
        cta: { label: 'Get Quote', href: '/contact' }
      },
      {
        title: 'Disability Insurance',
        body: 'Disability Insurance is vital, but most people are under-insured in this area.',
        cta: { label: 'Get Quote', href: '/contact' }
      },
      {
        title: 'Juvenile Insurance',
        body: 'Give your child an advantage for life, insure them with a Juvenile Insurance today!',
        cta: { label: 'Get Quote', href: '/contact' }
      },
      {
        title: 'Super Visa Insurance',
        body: 'Inviting Parents or Grandparents on Super Visa? Get Super Visa Insurance today!',
        cta: { label: 'Compare Insurance', href: '/services' }
      }
    ],
    insuranceCards: [
      {
        label: 'Travel &amp; Super Visa',
        image: '/images/o-TRAVEL-YOUNG-facebook-300x225.jpg',
        href: '/services'
      },
      {
        label: 'Life Insurance',
        image: '/images/clearwater-beach-florida-Life-Insurance-quotes-300x225.jpg',
        href: '/services'
      },
      {
        label: 'Health &amp; Dental',
        image: '/images/denta-health-300x225.jpg',
        href: '/services'
      }
    ],
    iconGrid: [
      [
        { label: 'Disability',  image: '/images/man-on-motorbike-1-1.png', href: '/contact' },
        { label: 'Super Visa',  image: '/images/visa-95.png',              href: '/contact' }
      ],
      [
        { label: 'Critical Illness', image: '/images/critical-illness-95.png', href: '/contact' },
        { label: 'Travel',           image: '/images/TRAVEL-95.png',           href: '/contact' }
      ],
      [
        { label: 'Juvenile', image: '/images/juvenile-95.png', href: '/contact' },
        { label: 'Medical',  image: '/images/accident-1.png',  href: '/contact' }
      ],
      [
        { label: 'Dental &amp; Health Plans', image: '/images/medical-95.png', href: '/contact' },
        { label: 'Visitor Visa',              image: '/images/visa-95.png',    href: '/contact' }
      ]
    ],
    partners: [
      { image: '/images/manulife_logo.gif',            alt: 'Manulife' },
      { image: '/images/manulife_logo(1).gif',         alt: 'Manulife' },
      { image: '/images/21stCenturyLogo-300x113.jpg',  alt: '21st Century' },
      { image: '/images/image001.jpg',                  alt: 'Partner' },
      { image: '/images/destination-300x205.jpg',       alt: 'Destination' },
      { image: '/images/sunlife_logo.gif',              alt: 'Sun Life' },
      { image: '/images/CPP-w217.png',                  alt: 'CPP' },
      { image: '/images/logo6-300x82.png',              alt: 'Partner' },
      { image: '/images/twitter-social-media-300x157.png', alt: 'Social Media' }
    ],
    testimonials: [
      'Infinity Assurance is brilliant for finding insurance knowledge and news that actually matter. It’s truly a one-stop shop for helpful advertising information.',
      'Knowledge is power and Infinity Assurance gives you the competitive edge. It’s a rich source of insights and can be the secret weapon for a powerful strategy.',
      'Thanks for a great service, Infinity Assurance – well worth the cost. I really like that there’s no shortage of really insightful digital information, which is difficult to find.'
    ]
  },

  about: {
    title: 'About Us | Infinity Assurance',
    description: 'Learn about Infinity Assurance and our commitment to our clients.',
    label: 'About Us',
    heading: 'Our belief: building long-term relationships.',
    copy: 'Infinity Assurance is a customer-focused insurance brokerage dedicated to providing caring, convenient and high-quality services. When you work with us, experienced professionals seek the most reliable and efficient insurance policy for your needs.',
    cards: [
      {
        title: 'Our Approach',
        text: 'We listen first. Every recommendation is built around your specific needs and goals.'
      },
      {
        title: 'Our Team',
        text: 'Experienced insurance professionals and dedicated support staff working for your success.'
      },
      {
        title: 'Our Promise',
        text: 'Transparent advice, responsive service, and long-term relationships over one-time transactions.'
      }
    ]
  },

  services: {
    title: 'Services | Infinity Assurance',
    description: 'Insurance services offered by Infinity Assurance across Ontario.',
    label: 'Services',
    heading: 'Insurance solutions for every stage of life.',
    copy: "We offer a full range of personal and business insurance products through Canada’s leading carriers.",
    cards: [
      {
        title: 'Life Insurance',
        text: "Protect your family’s financial future. Term, whole life, and universal life options available."
      },
      {
        title: 'Health &amp; Dental',
        text: 'Comprehensive coverage for prescription drugs, dental, vision, and paramedical services.'
      },
      {
        title: 'Travel &amp; Super Visa',
        text: 'Coverage for trips abroad and mandatory Super Visa insurance for visiting parents and grandparents.'
      },
      {
        title: 'Disability Insurance',
        text: 'Replace lost income if illness or injury prevents you from working.'
      },
      {
        title: 'Critical Illness',
        text: 'Lump-sum benefit if you are diagnosed with a covered serious illness.'
      },
      {
        title: 'Juvenile Insurance',
        text: 'Give your child a head start with lifetime coverage locked in at low childhood rates.'
      }
    ]
  },

  news: {
    title: 'News | Infinity Assurance',
    description: 'Insurance news and updates from Infinity Assurance.',
    label: 'News',
    heading: 'Insurance news and insights.',
    copy: 'Stay informed with the latest updates on insurance products, industry changes, and tips for protecting what matters most.',
    cards: [
      {
        title: 'Super Visa Insurance Changes 2025',
        text: 'Updated minimum coverage requirements for Super Visa applications — what you need to know.'
      },
      {
        title: 'Critical Illness: Common Misconceptions',
        text: 'Many Canadians underestimate the financial impact of a serious diagnosis. Here’s what CI coverage actually does.'
      },
      {
        title: 'Reviewing Your Life Insurance Annually',
        text: 'Major life events — marriage, children, new home — are all reasons to revisit your coverage.'
      }
    ]
  },

  contact: {
    title: 'Contact Us | Infinity Assurance',
    description: 'Contact Infinity Assurance for insurance advice and quotes.',
    label: 'Contact Us',
    heading: 'Get in touch.',
    copy: "We’d love to hear from you. Fill in the form below or call us directly."
  },

  notFound: {
    title: 'Page Not Found | Infinity Assurance',
    description: 'The requested page could not be found.',
    label: '404',
    heading: 'Page not found.',
    copy: 'Use the navigation above to return to the main site.',
    cards: []
  }
};
```

- [ ] **Step 3.2: Commit**

```bash
git add data/site-data.js
git commit -m "feat: rewrite site-data with original site content"
```

---

## Task 4: Rewrite server.js

**Files:**
- Rewrite: `server.js`

- [ ] **Step 4.1: Replace server.js with this content**

```js
const express = require('express');
const helmet = require('helmet');
const path = require('path');
const pages = require('./data/site-data');

const app = express();
const port = process.env.PORT || 3001;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));

const site = {
  name: 'Infinity Assurance',
  phone: '647-770-0450',
  address: ['5 Gianmarco Way', 'Maple, ON', 'L6A 3J4'],
  hours: 'Monday–Friday: 9:00 – 18:00 | Saturday: 11:00 – 17:00'
};

app.get('/', (req, res) => {
  res.render('home', { page: pages.home, site, currentPath: '/' });
});

app.get('/about', (req, res) => {
  res.render('inner-page', { page: pages.about, site, currentPath: '/about', submitted: false });
});

app.get('/services', (req, res) => {
  res.render('inner-page', { page: pages.services, site, currentPath: '/services', submitted: false });
});

app.get('/news', (req, res) => {
  res.render('inner-page', { page: pages.news, site, currentPath: '/news', submitted: false });
});

app.get('/contact', (req, res) => {
  res.render('inner-page', { page: pages.contact, site, currentPath: '/contact', submitted: false });
});

app.post('/contact', (req, res) => {
  res.render('inner-page', { page: pages.contact, site, currentPath: '/contact', submitted: true });
});

app.use((req, res) => {
  res.status(404).render('inner-page', {
    page: pages.notFound,
    site,
    currentPath: req.path,
    submitted: false
  });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Infinity Assurance running on http://localhost:${port}`);
  });
}

module.exports = app;
```

- [ ] **Step 4.2: Commit**

```bash
git add server.js
git commit -m "feat: rewrite server with all routes and app export"
```

---

## Task 5: Write views/inner-page.ejs

**Files:**
- Create: `views/inner-page.ejs`

- [ ] **Step 5.1: Create views/inner-page.ejs**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0">
  <title><%= page.title %></title>
  <meta name="description" content="<%= page.description %>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>

  <header id="main-header">
    <div class="container header-inner">
      <div class="logo-wrap">
        <a href="/"><img src="/images/infinity-symbol-1.png" alt="Infinity Assurance" id="logo"></a>
      </div>
      <div id="et-top-navigation">
        <button class="mobile-toggle" id="mobile-toggle" aria-expanded="false">&#9776;</button>
        <nav id="site-nav">
          <ul>
            <li class="<%= currentPath === '/'         ? 'current' : '' %>"><a href="/">Home</a></li>
            <li class="<%= currentPath === '/about'    ? 'current' : '' %>"><a href="/about">About Us</a></li>
            <li class="<%= currentPath === '/services' ? 'current' : '' %>"><a href="/services">Services</a></li>
            <li class="<%= currentPath === '/news'     ? 'current' : '' %>"><a href="/news">News</a></li>
            <li class="<%= currentPath === '/contact'  ? 'current' : '' %>"><a href="/contact">Contact Us</a></li>
          </ul>
        </nav>
      </div>
    </div>
  </header>

  <div id="page-container">

    <section class="page-hero green-bg">
      <div class="container">
        <h1><%- page.label %></h1>
        <% if (page.heading) { %>
          <p class="page-subheading"><%- page.heading %></p>
        <% } %>
      </div>
    </section>

    <main id="main-content">

      <% if (submitted) { %>
        <section class="section">
          <div class="container">
            <div class="thankyou-box">
              <h2>Thank you!</h2>
              <p>We have received your message and will be in touch shortly.</p>
              <a href="/" class="et_pb_button green-btn">Back to Home</a>
            </div>
          </div>
        </section>

      <% } else { %>

        <% if (page.copy) { %>
          <section class="section">
            <div class="container">
              <p class="page-copy"><%- page.copy %></p>
            </div>
          </section>
        <% } %>

        <% if (page.cards && page.cards.length > 0) { %>
          <section class="section">
            <div class="container card-grid">
              <% page.cards.forEach(function(card) { %>
                <div class="card">
                  <h3><%- card.title %></h3>
                  <p><%- card.text %></p>
                </div>
              <% }); %>
            </div>
          </section>
        <% } %>

        <% if (currentPath === '/contact') { %>
          <section class="section">
            <div class="container contact-cols">
              <div class="contact-info green-bg">
                <p>Visit us</p>
                <h2>OUR ADDRESS</h2>
                <% site.address.forEach(function(line) { %><p><%= line %></p><% }); %>
                <h2>PHONE</h2>
                <p>Mobile: <%= site.phone %></p>
                <h2>WORKING HOURS</h2>
                <p><%- site.hours %></p>
              </div>
              <div class="contact-form-wrap">
                <h2 class="form-title">ONLINE APPOINTMENT</h2>
                <form method="POST" action="/contact" class="contact-form">
                  <div class="form-row">
                    <div class="form-field">
                      <label for="name">Name</label>
                      <input type="text" id="name" name="name" placeholder="Name" required>
                    </div>
                    <div class="form-field">
                      <label for="email">Email Address</label>
                      <input type="email" id="email" name="email" placeholder="Email Address" required>
                    </div>
                  </div>
                  <div class="form-field">
                    <label for="message">Message</label>
                    <textarea id="message" name="message" placeholder="Message" rows="6" required></textarea>
                  </div>
                  <button type="submit" class="et_pb_button green-btn">Submit</button>
                </form>
              </div>
            </div>
          </section>
        <% } %>

      <% } %>

    </main>

    <footer id="main-footer">
      <div id="et-footer-nav">
        <div class="container">
          <ul class="bottom-nav">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/news">News</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div id="footer-bottom">
        <div class="container footer-bottom-inner">
          <ul class="et-social-icons">
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Google+</a></li>
            <li><a href="#">RSS</a></li>
          </ul>
          <p id="footer-info">Designed by <a href="http://www.dexdam.ca/" class="dexdam-link">Dexdam</a></p>
        </div>
      </div>
    </footer>

  </div><!-- #page-container -->

  <script src="/app.js"></script>
</body>
</html>
```

- [ ] **Step 5.2: Run tests — /about /services /news /contact /404 should now pass; / still fails**

```bash
npm test
```

Expected: 5 tests pass, 2 fail (GET / and POST /contact need `home.ejs`).

- [ ] **Step 5.3: Commit**

```bash
git add views/inner-page.ejs
git commit -m "feat: add inner-page EJS template"
```

---

## Task 6: Write views/home.ejs

**Files:**
- Create: `views/home.ejs`

- [ ] **Step 6.1: Create views/home.ejs**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0">
  <title><%= page.title %></title>
  <meta name="description" content="<%= page.description %>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>

  <header id="main-header">
    <div class="container header-inner">
      <div class="logo-wrap">
        <a href="/"><img src="/images/infinity-symbol-1.png" alt="Infinity Assurance" id="logo"></a>
      </div>
      <div id="et-top-navigation">
        <button class="mobile-toggle" id="mobile-toggle" aria-expanded="false">&#9776;</button>
        <nav id="site-nav">
          <ul>
            <li class="current"><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/news">News</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </nav>
      </div>
    </div>
  </header>

  <div id="page-container">

    <!-- ============================================================
         HERO SLIDER
         ============================================================ -->
    <section class="et_pb_slider">
      <div class="et_pb_slides" id="slider-track">
        <% page.slides.forEach(function(slide, i) { %>
          <div class="et_pb_slide<%= i === 0 ? ' et-pb-active-slide' : '' %>">
            <div class="et_pb_container">
              <div class="et_pb_slide_description">
                <h2 class="et_pb_slide_title"><%- slide.title %></h2>
                <div class="et_pb_slide_content"><p><%= slide.body %></p></div>
                <a href="<%= slide.cta.href %>" class="et_pb_more_button et_pb_button"><%= slide.cta.label %></a>
              </div>
            </div>
          </div>
        <% }); %>
      </div>
      <a class="et-pb-arrow-prev" id="slider-prev" href="#">&#10094;</a>
      <a class="et-pb-arrow-next" id="slider-next" href="#">&#10095;</a>
      <div class="et-pb-controllers" id="slider-dots">
        <% page.slides.forEach(function(slide, i) { %>
          <a href="#" class="<%= i === 0 ? 'et-pb-active-control' : '' %>" data-index="<%= i %>"><%= i + 1 %></a>
        <% }); %>
      </div>
    </section>

    <!-- ============================================================
         INSURANCES — 3-column card grid
         ============================================================ -->
    <section class="et_pb_section law2-section">
      <div class="container">
        <h1 class="section-heading-green">INSURANCES</h1>
        <div class="insurance-card-grid">
          <% page.insuranceCards.forEach(function(card) { %>
            <div class="insurance-card-col">
              <a href="<%= card.href %>"><img src="<%= card.image %>" alt="<%- card.label %>"></a>
              <div class="card-btn-wrap">
                <a class="et_pb_button green-outline-btn" href="<%= card.href %>"><%- card.label %></a>
              </div>
            </div>
          <% }); %>
        </div>
      </div>
    </section>

    <!-- ============================================================
         COMPARE RATES CTA BAND
         ============================================================ -->
    <section class="compare-band green-bg">
      <div class="container compare-band-inner">
        <h2>Compare Insurance Rates Online</h2>
        <a href="/services" class="big-button bigorange">Compare Insurances</a>
      </div>
    </section>

    <!-- ============================================================
         SERVICES ICON GRID
         ============================================================ -->
    <section class="icon-grid-section">
      <div class="container">
        <div class="banner-logo-wrap">
          <img src="/images/infinity-banner-logo-green-1.png" alt="Infinity Assurance">
        </div>
        <div class="icon-grid">
          <% page.iconGrid.forEach(function(col) { %>
            <div class="icon-col">
              <% col.forEach(function(item) { %>
                <div class="icon-item">
                  <p><%- item.label %></p>
                  <a href="<%= item.href %>"><img src="<%= item.image %>" alt="<%- item.label %>" width="95" height="95"></a>
                </div>
              <% }); %>
            </div>
          <% }); %>
        </div>
        <div class="inquiry-band green-bg">
          <h2>Have inquiry about any of above insurance?</h2>
          <a class="et_pb_button" href="/contact">Get Quote</a>
        </div>
      </div>
    </section>

    <!-- ============================================================
         OUR BELIEF / OUR TEAM
         ============================================================ -->
    <section class="belief-section">
      <div class="belief-cols">
        <div class="belief-left green-bg">
          <h2>Our belief:</h2>
          <p>&ldquo;You don&rsquo;t close a sale, you open a relationship if you want to build long term, successful enterprise.&rdquo; &nbsp;&mdash;Patricia Fripp</p>
        </div>
        <div class="belief-right grey-bg">
          <h2>Our Team</h2>
          <p>When you buy your policy on InfinityAssurance.ca, there are plenty of people behind the scenes working for your success. It starts with the experienced professionals and web developers on our development team and then leads to our Insurance Agents Team, which put endless efforts in seeking reliable and most efficient insurance policy for your needs.</p>
        </div>
      </div>
    </section>

    <!-- ============================================================
         PARTNERS ACCORDION
         ============================================================ -->
    <section class="partners-section">
      <div class="container">
        <div class="accordion">
          <div class="accordion-header" id="partners-toggle">
            Our Partners <span class="acc-arrow">&#9650;</span>
          </div>
          <div class="accordion-body" id="partners-body">
            <div class="partners-logos">
              <% page.partners.forEach(function(p) { %>
                <img src="<%= p.image %>" alt="<%= p.alt %>" class="partner-logo">
              <% }); %>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
         WHY ACT / TESTIMONIALS
         ============================================================ -->
    <section class="why-section">
      <div class="container why-cols">
        <div class="why-left">
          <h2>Why Should You Take Action Immediately?</h2>
          <p>&ldquo;Insurance is a way of managing risks. When you buy insurance, you transfer the cost of a potential loss to the insurance company in exchange for a fee, known as the <strong>premium</strong>. Insurance companies invest the funds securely, so it can grow, and pay out when there&rsquo;s a claim.</p>
          <p>Insurance helps you:</p>
          <ul class="contentbullets">
            <li><strong>Maintain your current standard of living</strong> if you become disabled or have a critical illness</li>
            <li><strong>Cover health care costs</strong> like prescription drugs, dental care, vision care and other health-related items</li>
            <li><strong>Provide for your family</strong> in the event of a death</li>
            <li>Take vacations without worrying about flight cancellations or other potential issues&rdquo;</li>
          </ul>
          <p class="attribution">&mdash;The Cooperators</p>
        </div>
        <div class="why-right">
          <img src="/images/quote-marks.jpg" alt="" class="quote-marks">
          <h2>What our Clients Say</h2>
          <ul>
            <% page.testimonials.forEach(function(t) { %>
              <li><p><%= t %></p></li>
            <% }); %>
          </ul>
        </div>
      </div>
    </section>

    <!-- ============================================================
         PASSIONATE ABOUT CLIENTS
         ============================================================ -->
    <section class="passion-section">
      <div class="container">
        <h2 class="passion-heading">We are Passionate About Helping Our Clients Get the Best Compensation</h2>
        <div class="passion-cols">
          <div class="passion-text">
            <p>As a customer-focused and service-oriented company, Infinity Assurance is dedicated to providing our valued customers with caring, convenient and high quality services.</p>
            <p>We have in place a Customer Services Policy, with service targets set to cover all major service areas. Achievements of the service targets are published and reviewed every year for continuous improvements.</p>
          </div>
          <div class="passion-image">
            <img src="/images/insurance-title-image_tcm7-198694.jpg" alt="Insurance services">
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
         CONTACT SECTION
         ============================================================ -->
    <section class="contact-band-section">
      <div class="contact-cols">
        <div class="contact-info green-bg">
          <p>Visit us</p>
          <h2>OUR ADDRESS</h2>
          <% site.address.forEach(function(line) { %><p><%= line %></p><% }); %>
          <h2>PHONE</h2>
          <p>Mobile: <%= site.phone %></p>
          <h2>WORKING HOURS</h2>
          <p>Monday&ndash;Friday: 9:00 &ndash; 18:00</p>
          <p>Saturday: 11:00 &ndash; 17:00</p>
        </div>
        <div class="contact-form-wrap">
          <h2 class="form-title">ONLINE APPOINTMENT</h2>
          <form method="POST" action="/contact" class="contact-form">
            <div class="form-row">
              <div class="form-field">
                <label for="h-name">Name</label>
                <input type="text" id="h-name" name="name" placeholder="Name" required>
              </div>
              <div class="form-field">
                <label for="h-email">Email Address</label>
                <input type="email" id="h-email" name="email" placeholder="Email Address" required>
              </div>
            </div>
            <div class="form-field">
              <label for="h-message">Message</label>
              <textarea id="h-message" name="message" placeholder="Message" rows="6" required></textarea>
            </div>
            <button type="submit" class="et_pb_button et_pb_contact_submit">Submit</button>
          </form>
        </div>
      </div>
    </section>

    <!-- ============================================================
         FOOTER
         ============================================================ -->
    <footer id="main-footer">
      <div id="et-footer-nav">
        <div class="container">
          <ul class="bottom-nav">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/news">News</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div id="footer-bottom">
        <div class="container footer-bottom-inner">
          <ul class="et-social-icons">
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Google+</a></li>
            <li><a href="#">RSS</a></li>
          </ul>
          <p id="footer-info">Designed by <a href="http://www.dexdam.ca/" class="dexdam-link">Dexdam</a></p>
        </div>
      </div>
    </footer>

  </div><!-- #page-container -->

  <script src="/app.js"></script>
</body>
</html>
```

- [ ] **Step 6.2: Run tests — all 7 should now pass**

```bash
npm test
```

Expected output (all green):
```
▶ GET / returns 200 and contains Life Insurance
  ✓ GET / returns 200 and contains Life Insurance (Xms)
▶ GET /about returns 200
  ✓ GET /about returns 200 (Xms)
▶ GET /services returns 200
  ✓ GET /services returns 200 (Xms)
▶ GET /news returns 200
  ✓ GET /news returns 200 (Xms)
▶ GET /contact returns 200 and contains ONLINE APPOINTMENT
  ✓ GET /contact returns 200 and contains ONLINE APPOINTMENT (Xms)
▶ POST /contact returns 200 and shows thank-you message
  ✓ POST /contact returns 200 and shows thank-you message (Xms)
▶ GET /nonexistent returns 404
  ✓ GET /nonexistent returns 404 (Xms)
```

If any test fails, check that `server.js` has `module.exports = app` at the bottom and the `require.main === module` guard on `app.listen`.

- [ ] **Step 6.3: Commit**

```bash
git add views/home.ejs
git commit -m "feat: add home EJS template with slider and all sections"
```

---

## Task 7: Rewrite public/styles.css

**Files:**
- Rewrite: `public/styles.css`

- [ ] **Step 7.1: Replace public/styles.css with this content**

```css
/* ============================================================
   VARIABLES
   ============================================================ */
:root {
  --green:      #416844;
  --green-dark: #2d4a30;
  --black:      #000000;
  --white:      #ffffff;
  --grey-light: #e2e2de;
  --grey-bg:    #f9f9f9;
  --orange:     #f38215;
  --text:       #333333;
  --muted:      #666666;
  --dark-bg:    #333333;
}

/* ============================================================
   RESET / BASE
   ============================================================ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }

body {
  font-family: 'Open Sans', Helvetica, Arial, Lucida, sans-serif;
  font-size: 16px;
  color: var(--text);
  background: #fff;
}

a { color: inherit; text-decoration: none; }
img { max-width: 100%; height: auto; display: block; }
ul { list-style: none; }

.container {
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 20px;
}

/* ============================================================
   UTILITY
   ============================================================ */
.green-bg { background-color: var(--green); color: var(--white); }
.grey-bg  { background-color: var(--grey-light); color: var(--text); }

/* ============================================================
   BUTTONS
   ============================================================ */
.et_pb_button {
  display: inline-block;
  padding: 10px 22px;
  border: 2px solid var(--white);
  color: var(--white);
  font-family: inherit;
  font-weight: 700;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  background: transparent;
  transition: background 0.2s, color 0.2s;
}
.et_pb_button:hover {
  background: var(--white);
  color: var(--green);
}

/* Green outline variant (insurance cards) */
.green-outline-btn {
  border-color: var(--green);
  color: var(--green);
}
.green-outline-btn:hover {
  background: var(--green);
  color: var(--white);
}

/* Green solid variant (forms, inner pages) */
.green-btn {
  border-color: var(--green);
  color: var(--green);
}
.green-btn:hover {
  background: var(--green);
  color: var(--white);
}

/* Orange CTA */
.big-button.bigorange {
  display: inline-block;
  padding: 14px 32px;
  background: var(--orange);
  color: var(--white);
  font-weight: 700;
  font-size: 18px;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
}
.big-button.bigorange:hover { background: #d4700f; }

/* ============================================================
   HEADER
   ============================================================ */
#main-header {
  background-color: var(--green);
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 80px;
  z-index: 100;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

#logo { height: 60px; width: auto; }

#et-top-navigation { display: flex; align-items: center; }

#site-nav ul {
  display: flex;
  align-items: center;
}

#site-nav ul li a {
  display: block;
  color: var(--white);
  font-weight: 700;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 0 15px;
  transition: opacity 0.2s;
}
#site-nav ul li a:hover,
#site-nav ul li.current a { opacity: 0.75; }

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--white);
  font-size: 26px;
  cursor: pointer;
  padding: 8px 12px;
  line-height: 1;
}

#page-container { padding-top: 80px; }

/* ============================================================
   HERO SLIDER
   ============================================================ */
.et_pb_slider {
  position: relative;
  background: var(--green);
  overflow: hidden;
}

.et_pb_slides {
  position: relative;
  height: 420px;
}

.et_pb_slide {
  position: absolute;
  inset: 0;
  display: none;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--green) 0%, var(--green-dark) 100%);
}
.et_pb_slide.et-pb-active-slide { display: flex; }

.et_pb_container {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 40px 20px;
}

.et_pb_slide_description { text-align: center; color: var(--white); }

.et_pb_slide_title {
  font-size: 42px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 16px;
  text-shadow: 0 2px 6px rgba(0,0,0,0.4);
}

.et_pb_slide_content {
  font-size: 18px;
  color: rgba(255,255,255,0.9);
  margin-bottom: 8px;
}

.et_pb_more_button { margin-top: 22px; }

.et-pb-arrow-prev,
.et-pb-arrow-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: var(--white);
  font-size: 22px;
  font-weight: 700;
  background: rgba(0,0,0,0.25);
  padding: 12px 18px;
  z-index: 10;
  line-height: 1;
  transition: background 0.2s;
}
.et-pb-arrow-prev { left: 0; }
.et-pb-arrow-next { right: 0; }
.et-pb-arrow-prev:hover,
.et-pb-arrow-next:hover { background: rgba(0,0,0,0.55); }

.et-pb-controllers {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  z-index: 10;
}
.et-pb-controllers a {
  width: 28px;
  height: 28px;
  line-height: 24px;
  text-align: center;
  border: 2px solid var(--white);
  color: var(--white);
  font-size: 12px;
  font-weight: 700;
  border-radius: 50%;
  display: inline-block;
  transition: background 0.2s, color 0.2s;
}
.et-pb-controllers a.et-pb-active-control {
  background: var(--white);
  color: var(--green);
}

/* ============================================================
   INSURANCES SECTION
   ============================================================ */
.law2-section { padding: 54px 0; }

.section-heading-green {
  text-align: center;
  color: var(--green);
  font-size: 30px;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 32px;
}

.insurance-card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.insurance-card-col { text-align: center; }
.insurance-card-col img { width: 100%; margin-bottom: 14px; }
.card-btn-wrap { text-align: center; margin-top: 10px; }

/* ============================================================
   COMPARE RATES BAND
   ============================================================ */
.compare-band { padding: 48px 0; }
.compare-band-inner { text-align: center; }
.compare-band h2 {
  font-size: 28px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 22px;
}

/* ============================================================
   ICON GRID
   ============================================================ */
.icon-grid-section { background: var(--grey-bg); padding: 54px 0; }

.banner-logo-wrap { text-align: center; margin-bottom: 32px; }
.banner-logo-wrap img { max-width: 300px; margin: 0 auto; }

.icon-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 36px;
}

.icon-col { display: flex; flex-direction: column; gap: 24px; }

.icon-item { text-align: center; }
.icon-item p {
  font-weight: 700;
  font-size: 13px;
  text-transform: uppercase;
  margin-bottom: 8px;
  color: var(--text);
}
.icon-item img { display: inline-block; }

.inquiry-band {
  text-align: center;
  padding: 32px 20px;
  margin-top: 10px;
}
.inquiry-band h2 {
  font-size: 22px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--white);
  margin-bottom: 20px;
}

/* ============================================================
   OUR BELIEF / OUR TEAM
   ============================================================ */
.belief-section { padding: 0; }
.belief-cols { display: grid; grid-template-columns: 1fr 1fr; }

.belief-left,
.belief-right { padding: 56px 48px; }

.belief-left h2 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 40px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 20px;
}
.belief-left p { font-size: 18px; color: var(--white); line-height: 1.7; }

.belief-right h2 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 28px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 16px;
}
.belief-right p { font-size: 17px; color: var(--text); line-height: 1.7; }

/* ============================================================
   PARTNERS ACCORDION
   ============================================================ */
.partners-section { background: #fff; padding: 40px 0; }

.accordion-header {
  font-weight: 700;
  font-size: 18px;
  cursor: pointer;
  padding: 14px 0;
  border-top: 1px solid #ddd;
  border-bottom: 1px solid #ddd;
  display: flex;
  justify-content: space-between;
  align-items: center;
  user-select: none;
}

.accordion-body { padding: 20px 0; }
.accordion-body.closed { display: none; }

.partners-logos { display: flex; flex-wrap: wrap; gap: 20px; align-items: center; }
.partner-logo { height: 50px; width: auto; object-fit: contain; display: inline-block; }

/* ============================================================
   WHY ACT / TESTIMONIALS
   ============================================================ */
.why-section { background: var(--dark-bg); padding: 54px 0; }
.why-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }

.why-left h2,
.why-right h2 {
  font-size: 22px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 16px;
}

.why-left p { color: rgba(255,255,255,0.88); line-height: 1.7; margin-bottom: 10px; }

.contentbullets { padding-left: 20px; margin: 10px 0; list-style: disc; }
.contentbullets li { color: rgba(255,255,255,0.88); line-height: 1.7; margin-bottom: 8px; }

.attribution { text-align: right; color: rgba(255,255,255,0.7) !important; font-style: italic; }

.quote-marks { width: 60px; margin-bottom: 12px; }

.why-right ul { list-style: disc; padding-left: 18px; }
.why-right ul li { margin-bottom: 16px; }
.why-right ul li p { font-size: 16px; color: rgba(255,255,255,0.88); line-height: 1.6; }

/* ============================================================
   PASSION SECTION
   ============================================================ */
.passion-section { background: #fff; padding: 54px 0; }

.passion-heading {
  font-size: 22px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text);
  margin-bottom: 30px;
}

.passion-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.passion-text p { color: var(--muted); line-height: 1.7; margin-bottom: 14px; }

/* ============================================================
   CONTACT BAND (home page)
   ============================================================ */
.contact-band-section { padding: 0; }
.contact-cols { display: grid; grid-template-columns: 1fr 1fr; }

.contact-info { padding: 56px 48px; }
.contact-info p { color: rgba(255,255,255,0.85); line-height: 1.7; margin-bottom: 8px; }
.contact-info h2 {
  color: var(--white);
  font-size: 17px;
  text-transform: uppercase;
  font-weight: 700;
  margin: 20px 0 6px;
}

.contact-form-wrap { background: #fff; padding: 56px 48px; }

.form-title {
  font-size: 20px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text);
  margin-bottom: 24px;
}

.contact-form .form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 14px;
}

.contact-form .form-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 14px;
}

.contact-form label {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--muted);
}

.contact-form input,
.contact-form textarea {
  padding: 10px 12px;
  border: 1px solid #ccc;
  font-family: inherit;
  font-size: 14px;
  width: 100%;
}

.contact-form textarea { resize: vertical; }

.et_pb_contact_submit {
  border-color: var(--green) !important;
  color: var(--green) !important;
  background: transparent;
  cursor: pointer;
  margin-top: 6px;
}
.et_pb_contact_submit:hover {
  background: var(--green) !important;
  color: var(--white) !important;
}

/* ============================================================
   INNER PAGE HERO
   ============================================================ */
.section { padding: 40px 0; }

.page-hero { padding: 64px 0 44px; text-align: center; }
.page-hero h1 {
  font-size: 34px;
  color: var(--white);
  font-weight: 700;
  text-transform: uppercase;
}
.page-subheading { font-size: 18px; color: rgba(255,255,255,0.85); margin-top: 10px; }
.page-copy { font-size: 16px; color: var(--muted); line-height: 1.7; max-width: 760px; }

/* Card grid (inner pages) */
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.card {
  background: var(--grey-bg);
  border: 1px solid #e0e0e0;
  padding: 24px;
  border-radius: 4px;
}
.card h3 { font-size: 17px; font-weight: 700; color: var(--green); margin-bottom: 10px; }
.card p  { font-size: 15px; color: var(--muted); line-height: 1.6; }

/* Thank-you box */
.thankyou-box { text-align: center; padding: 60px 20px; }
.thankyou-box h2 { font-size: 30px; color: var(--green); margin-bottom: 14px; }
.thankyou-box p  { font-size: 18px; color: var(--muted); margin-bottom: 24px; }

/* ============================================================
   FOOTER
   ============================================================ */
#main-footer { background-color: var(--black); }

#et-footer-nav { padding: 20px 0; border-bottom: 1px solid #2a2a2a; }

.bottom-nav { display: flex; flex-wrap: wrap; gap: 20px; }
.bottom-nav li a {
  color: var(--white);
  font-size: 13px;
  text-transform: uppercase;
  font-weight: 700;
  transition: opacity 0.2s;
}
.bottom-nav li a:hover { opacity: 0.65; }

#footer-bottom { padding: 18px 0; }
.footer-bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.et-social-icons { display: flex; gap: 16px; }
.et-social-icons li a { color: var(--white); font-size: 13px; transition: opacity 0.2s; }
.et-social-icons li a:hover { opacity: 0.65; }

#footer-info { font-size: 13px; color: var(--white); }
.dexdam-link { color: var(--orange) !important; }

/* ============================================================
   RESPONSIVE — TABLET ≤980px
   ============================================================ */
@media (max-width: 980px) {
  .insurance-card-grid { grid-template-columns: 1fr 1fr; }
  .icon-grid            { grid-template-columns: repeat(2, 1fr); }
  .card-grid            { grid-template-columns: 1fr 1fr; }
  .passion-cols         { grid-template-columns: 1fr; }
}

/* ============================================================
   RESPONSIVE — MOBILE ≤767px
   ============================================================ */
@media (max-width: 767px) {
  .mobile-toggle { display: block; }

  #site-nav {
    display: none;
    position: absolute;
    top: 80px; left: 0; right: 0;
    background: var(--green);
    z-index: 200;
  }
  #site-nav.open { display: block; }

  #site-nav ul { flex-direction: column; padding: 8px 0; }
  #site-nav ul li a { padding: 12px 20px; display: block; }

  .et_pb_slides        { height: 360px; }
  .et_pb_slide_title   { font-size: 28px; }

  .insurance-card-grid,
  .belief-cols,
  .why-cols,
  .contact-cols         { grid-template-columns: 1fr; }

  .card-grid            { grid-template-columns: 1fr; }

  .contact-form .form-row { grid-template-columns: 1fr; }

  .footer-bottom-inner { flex-direction: column; align-items: flex-start; }

  .belief-left,
  .belief-right,
  .contact-info,
  .contact-form-wrap    { padding: 36px 24px; }
}
```

- [ ] **Step 7.2: Run tests to confirm CSS change didn't break anything**

```bash
npm test
```

Expected: all 7 tests pass (CSS has no effect on HTTP responses).

- [ ] **Step 7.3: Commit**

```bash
git add public/styles.css
git commit -m "feat: rewrite CSS in original green Divi style"
```

---

## Task 8: Rewrite public/app.js

**Files:**
- Rewrite: `public/app.js`

- [ ] **Step 8.1: Replace public/app.js with this content**

```js
(function () {
  'use strict';

  /* ---- Mobile menu toggle ---- */
  var toggle = document.getElementById('mobile-toggle');
  var nav    = document.getElementById('site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  /* ---- Slider ---- */
  var slides = document.querySelectorAll('.et_pb_slide');
  var dots   = document.querySelectorAll('#slider-dots a');
  var prev   = document.getElementById('slider-prev');
  var next   = document.getElementById('slider-next');

  if (!slides.length) return;

  var current  = 0;
  var timer    = null;
  var INTERVAL = 5500;

  function goTo(idx) {
    slides[current].classList.remove('et-pb-active-slide');
    dots[current].classList.remove('et-pb-active-control');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('et-pb-active-slide');
    dots[current].classList.add('et-pb-active-control');
  }

  function startAuto() {
    timer = setInterval(function () { goTo(current + 1); }, INTERVAL);
  }

  function stopAuto() {
    clearInterval(timer);
  }

  if (prev) {
    prev.addEventListener('click', function (e) {
      e.preventDefault();
      stopAuto();
      goTo(current - 1);
      startAuto();
    });
  }

  if (next) {
    next.addEventListener('click', function (e) {
      e.preventDefault();
      stopAuto();
      goTo(current + 1);
      startAuto();
    });
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function (e) {
      e.preventDefault();
      stopAuto();
      goTo(i);
      startAuto();
    });
  });

  var sliderEl = document.querySelector('.et_pb_slider');
  if (sliderEl) {
    sliderEl.addEventListener('mouseenter', stopAuto);
    sliderEl.addEventListener('mouseleave', startAuto);
  }

  startAuto();

  /* ---- Partners accordion ---- */
  var accHeader = document.getElementById('partners-toggle');
  var accBody   = document.getElementById('partners-body');
  var accArrow  = accHeader ? accHeader.querySelector('.acc-arrow') : null;

  if (accHeader && accBody) {
    accHeader.addEventListener('click', function () {
      var closed = accBody.classList.toggle('closed');
      if (accArrow) accArrow.textContent = closed ? '▼' : '▲';
    });
  }

})();
```

- [ ] **Step 8.2: Commit**

```bash
git add public/app.js
git commit -m "feat: rewrite app.js with slider and mobile menu"
```

---

## Task 9: Clean up and final visual test

**Files:**
- Delete: `views/page.ejs`

- [ ] **Step 9.1: Delete the old template**

```bash
git rm views/page.ejs
```

- [ ] **Step 9.2: Run tests one final time**

```bash
npm test
```

Expected: all 7 tests pass.

- [ ] **Step 9.3: Start the server and visually verify all pages**

```bash
npm start
```

Open `http://localhost:3001` in a browser and confirm:

| Check | Expected |
|-------|----------|
| Header | Green bar, infinity logo, 5 nav links |
| Hero slider | Green slide, title + body text + CTA button visible |
| Slider arrows | ‹ / › arrows change slide |
| Slider dots | Numbered dots, active dot highlights |
| INSURANCES section | 3 images with green buttons below |
| Compare band | Dark green, orange "Compare Insurances" button |
| Icon grid | 4 columns, 8 icons with labels |
| Our Belief section | Green left column, grey right column |
| Partners accordion | Logos visible, click header to collapse |
| Why Act / Testimonials | Dark grey background, two columns |
| Contact section | Green left (address), white right (form) |
| Footer | Black, white nav links, "Designed by Dexdam" in white with orange link |
| `/about` | Green hero, 3 cards |
| `/services` | Green hero, 6 cards |
| `/news` | Green hero, 3 cards |
| `/contact` | Green hero, address + appointment form |
| POST /contact | Thank-you message shown, no crash |
| Mobile (≤767px) | Hamburger button appears, nav collapses |
| `/bad-url` | 404 page rendered |

- [ ] **Step 9.4: Final commit**

```bash
git add -A
git commit -m "feat: complete old-site replica — all pages, styles, and interactions"
```

---

## Self-Review

**Spec coverage check:**

| Spec section | Task that implements it |
|---|---|
| 2. Architecture (two templates, site-data, server) | Tasks 3, 4, 5, 6 |
| 3. All 7 routes (5 GET + POST + 404) | Task 4 |
| 4. All 23 images copied | Task 1 |
| 5.1 Header (sticky green, logo, 5 nav) | Tasks 5 & 6 |
| 5.2 Hero slider (6 slides, arrows, dots, 5500ms) | Tasks 6 & 8 |
| 5.3 Insurances 3-col grid | Task 6 |
| 5.4 Compare rates CTA band | Task 6 |
| 5.5 Icon grid (4-col, 8 icons, inquiry band) | Task 6 |
| 5.6 Our Belief / Our Team split | Task 6 |
| 5.7 Partners accordion | Tasks 6 & 8 |
| 5.8 Why Act / Testimonials | Task 6 |
| 5.9 Passionate About section | Task 6 |
| 5.10 Contact section (address + form) | Task 6 |
| 5.11 Footer (black, nav, social, Dexdam) | Tasks 5 & 6 |
| 6. Inner page template (hero band, cards, contact form) | Task 5 |
| 7. Styling (colours, Open Sans, responsive) | Task 7 |
| 8. app.js (slider + mobile toggle) | Task 8 |
| 9. Contact form POST → thank-you | Tasks 4 & 5 |
| New address (5 Gianmarco Way) | Task 4 |

All spec requirements covered. No placeholders. Type/name consistency verified:
- `goTo()` in app.js matches no external dependency
- `#slider-prev`, `#slider-next`, `#slider-dots`, `.et_pb_slide`, `.et-pb-active-slide`, `.et-pb-active-control` — identical in home.ejs and app.js
- `#partners-toggle`, `#partners-body`, `.acc-arrow` — identical in home.ejs and app.js
- `submitted` variable passed from server.js in all inner-page routes and read in inner-page.ejs
- `site.address`, `site.phone`, `site.hours` defined in server.js and used in both templates
