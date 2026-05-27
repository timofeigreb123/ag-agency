const jwt = require('jsonwebtoken');
const db = require('../config/db');

async function requireAuth(req, res, next) {
  const token = req.cookies?.token;
  if (!token) return res.redirect('/auth/login');

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const { rows } = await db.query('SELECT * FROM users WHERE id = $1', [payload.userId]);
    if (!rows.length) return res.redirect('/auth/login');
    req.user = rows[0];
    next();
  } catch {
    res.clearCookie('token');
    return res.redirect('/auth/login');
  }
}

async function loadUser(req, res, next) {
  const token = req.cookies?.token;
  if (!token) return next();

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const { rows } = await db.query('SELECT * FROM users WHERE id = $1', [payload.userId]);
    if (rows.length) req.user = rows[0];
  } catch {
    res.clearCookie('token');
  }
  next();
}

module.exports = { requireAuth, loadUser };
