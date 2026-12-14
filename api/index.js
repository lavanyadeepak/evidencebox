const express = require('express');
const path = require('path');
require('ejs'); // ensures Vercel bundles it
const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

const clientIp = req => (req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();

app.get('/', (req, res) => res.render('index'));
app.get('/stamp', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ ip: clientIp(req), utc: new Date().toISOString() });
});
module.exports = app;
