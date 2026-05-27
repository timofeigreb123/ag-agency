const router = require('express').Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  const { rows: orders } = await db.query(`
    SELECT o.*, s.name AS service_name
    FROM orders o
    JOIN services s ON s.id = o.service_id
    WHERE o.user_id = $1
    ORDER BY o.created_at DESC
    LIMIT 5
  `, [req.user.id]);
  res.render('profile', { user: req.user, orders });
});

router.get('/orders', requireAuth, async (req, res) => {
  const { rows: orders } = await db.query(`
    SELECT o.*, s.name AS service_name, s.category
    FROM orders o
    JOIN services s ON s.id = o.service_id
    WHERE o.user_id = $1
    ORDER BY o.created_at DESC
  `, [req.user.id]);
  res.render('orders', { user: req.user, orders, success: req.query.success });
});

router.post('/orders', requireAuth, async (req, res) => {
  const { service_id, comment } = req.body;
  if (!service_id) return res.redirect('/services?error=1');

  const { rows } = await db.query('SELECT * FROM services WHERE id = $1 AND active = true', [service_id]);
  if (!rows.length) return res.redirect('/services?error=1');

  const service = rows[0];
  await db.query(
    'INSERT INTO orders (user_id, service_id, amount, comment) VALUES ($1,$2,$3,$4)',
    [req.user.id, service.id, service.price, (comment || '').trim()]
  );
  res.redirect('/profile/orders?success=1');
});

module.exports = router;
