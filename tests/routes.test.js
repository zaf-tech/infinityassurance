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
