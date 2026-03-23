const express = require('express');
const path    = require('path');
const db      = require('./db');

const app  = express();
const PORT = process.env.PORT || 3000;

// Admin password — ganti sesuai keinginan
const ADMIN_PASS = process.env.ADMIN_PASS || 'admin123';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// POST /api/messages — Reni kirim pesan
app.post('/api/messages', (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) return res.status(400).json({ error: 'name dan message wajib diisi' });
  if (message.length > 1000) return res.status(400).json({ error: 'Pesan terlalu panjang' });
  db.saveMessage(name.trim(), message.trim());
  res.json({ ok: true });
});

// GET /api/messages?pass=xxx — kamu baca pesan
app.get('/api/messages', (req, res) => {
  if (req.query.pass !== ADMIN_PASS) return res.status(401).json({ error: 'Unauthorized' });
  res.json(db.getMessages());
});

// GET /admin — halaman admin
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
