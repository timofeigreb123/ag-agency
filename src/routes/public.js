const router = require('express').Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
  const { rows: services } = await db.query(
    'SELECT * FROM services WHERE active = true ORDER BY price ASC LIMIT 3'
  );
  const { rows: cases } = await db.query(
    'SELECT * FROM cases ORDER BY created_at DESC LIMIT 3'
  );
  res.render('index', { user: req.user, services, cases, success: req.query.success });
});

router.get('/services', async (req, res) => {
  const { rows: services } = await db.query(
    'SELECT * FROM services WHERE active = true ORDER BY category, price ASC'
  );
  res.render('services', { user: req.user, services });
});

router.get('/cases', async (req, res) => {
  const { rows: cases } = await db.query(
    'SELECT * FROM cases ORDER BY created_at DESC'
  );
  res.render('cases', { user: req.user, cases });
});

router.post('/consultation', async (req, res) => {
  const { name, phone, email, message } = req.body;
  if (!name || !phone || !email) return res.redirect('/?error=fields');
  await db.query(
    'INSERT INTO consultations (name, phone, email, message) VALUES ($1,$2,$3,$4)',
    [name.trim(), phone.trim(), email.trim(), (message || '').trim()]
  );
  res.redirect('/?success=1');
});

module.exports = router;
