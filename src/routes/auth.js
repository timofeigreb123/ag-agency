const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

router.get('/login', (req, res) => {
  if (req.user) return res.redirect('/profile');
  res.render('login', { user: null, error: req.query.error || null });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.render('login', { user: null, error: 'Заполните все поля' });

  const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);
  const user = rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.render('login', { user: null, error: 'Неверный email или пароль' });
  }

  const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000, sameSite: 'lax' });
  res.redirect(user.role === 'admin' ? '/admin' : '/profile');
});

router.get('/register', (req, res) => {
  if (req.user) return res.redirect('/profile');
  res.render('register', { user: null, error: null });
});

router.post('/register', async (req, res) => {
  const { email, password, name, phone, company_name } = req.body;
  if (!email || !password || !name) {
    return res.render('register', { user: null, error: 'Заполните обязательные поля' });
  }
  if (password.length < 6) {
    return res.render('register', { user: null, error: 'Пароль должен быть не менее 6 символов' });
  }

  const exists = await db.query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
  if (exists.rows.length) {
    return res.render('register', { user: null, error: 'Email уже зарегистрирован' });
  }

  const hash = await bcrypt.hash(password, 10);
  const { rows } = await db.query(
    'INSERT INTO users (email, password_hash, name, phone, company_name) VALUES ($1,$2,$3,$4,$5) RETURNING *',
    [email.toLowerCase(), hash, name.trim(), (phone || '').trim(), (company_name || '').trim()]
  );
  const user = rows[0];
  const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000, sameSite: 'lax' });
  res.redirect('/profile');
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/');
});

module.exports = router;
