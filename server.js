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
