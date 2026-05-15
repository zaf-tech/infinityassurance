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

app.use((req, res, next) => {
  res.locals.site = {
    name: 'Infinity Assurance',
    domain: 'infinityassurance.ca',
    phone: '647-770-0450',
    phoneDisplay: '647-770-0450',
    addressLines: ['5 Gianmarco Way', 'Maple, ON', 'L6A 3J4']
  };
  res.locals.currentPath = req.path;
  next();
});

function renderPage(pageKey, req, res) {
  const page = pages[pageKey];

  if (!page) {
    return res.status(404).render('page', {
      page: pages.notFound,
      currentPath: req.path,
      site: res.locals.site
    });
  }

  return res.render(page.template || 'page', {
    page,
    currentPath: req.path,
    site: res.locals.site
  });
}

app.get('/', (req, res) => renderPage('home', req, res));
app.get('/about', (req, res) => renderPage('about', req, res));
app.get('/services', (req, res) => renderPage('services', req, res));
app.get('/contact', (req, res) => renderPage('contact', req, res));
app.get('/faq', (req, res) => renderPage('faq', req, res));
app.get('/testimonials', (req, res) => renderPage('testimonials', req, res));
app.get('/blog', (req, res) => renderPage('blog', req, res));
app.get('/privacy', (req, res) => renderPage('privacy', req, res));
app.get('/terms', (req, res) => renderPage('terms', req, res));

app.use((req, res) => {
  res.status(404).render('page', {
    page: pages.notFound,
    currentPath: req.path,
    site: res.locals.site
  });
});

app.listen(port, () => {
  console.log(`Infinity Assurance site running on http://localhost:${port}`);
});