const router = require('express').Router();
const db = require('../config/db');
const requireAdmin = require('../middleware/requireAdmin');

router.use(requireAdmin);

router.get('/', async (req, res) => {
  const [{ rows: [stats] }, { rows: recentOrders }, { rows: recentConsults }] = await Promise.all([
    db.query(`
      SELECT
        (SELECT COUNT(*) FROM orders) AS total_orders,
        (SELECT COUNT(*) FROM orders WHERE status = 'pending') AS pending_orders,
        (SELECT COUNT(*) FROM users WHERE role = 'user') AS total_users,
        (SELECT COALESCE(SUM(amount),0) FROM orders WHERE status = 'completed') AS total_revenue
    `),
    db.query(`
      SELECT o.*, s.name AS service_name, u.name AS user_name, u.email AS user_email
      FROM orders o
      JOIN services s ON s.id = o.service_id
      JOIN users u ON u.id = o.user_id
      ORDER BY o.created_at DESC
      LIMIT 8
    `),
    db.query(`SELECT * FROM consultations ORDER BY created_at DESC LIMIT 5`),
  ]);
  res.render('admin/dashboard', { user: req.user, stats, recentOrders, recentConsults });
});

router.get('/orders', async (req, res) => {
  const { status } = req.query;
  const where = status ? `WHERE o.status = $1` : '';
  const params = status ? [status] : [];
  const { rows: orders } = await db.query(`
    SELECT o.*, s.name AS service_name, u.name AS user_name, u.email AS user_email
    FROM orders o
    JOIN services s ON s.id = o.service_id
    JOIN users u ON u.id = o.user_id
    ${where}
    ORDER BY o.created_at DESC
  `, params);
  res.render('admin/orders', { user: req.user, orders, status: status || '' });
});

router.post('/orders/:id/status', async (req, res) => {
  const { status, admin_comment } = req.body;
  const allowed = ['pending', 'in_progress', 'completed', 'cancelled'];
  if (!allowed.includes(status)) return res.redirect('/admin/orders?error=1');
  await db.query(
    `UPDATE orders SET status = $1, admin_comment = $2, updated_at = now() WHERE id = $3`,
    [status, (admin_comment || '').trim(), req.params.id]
  );
  res.redirect('/admin/orders?updated=1');
});

router.get('/services', async (req, res) => {
  const { rows: services } = await db.query('SELECT * FROM services ORDER BY category, price ASC');
  res.render('admin/services', { user: req.user, services, success: req.query.success || null });
});

router.post('/services', async (req, res) => {
  const { name, description, price, category } = req.body;
  if (!name || !price || !category) return res.redirect('/admin/services?error=1');
  await db.query(
    'INSERT INTO services (name, description, price, category) VALUES ($1,$2,$3,$4)',
    [name.trim(), (description || '').trim(), parseFloat(price), category.trim()]
  );
  res.redirect('/admin/services?success=1');
});

router.post('/services/:id/toggle', async (req, res) => {
  await db.query('UPDATE services SET active = NOT active WHERE id = $1', [req.params.id]);
  res.redirect('/admin/services');
});

router.post('/services/:id/delete', async (req, res) => {
  await db.query('DELETE FROM services WHERE id = $1', [req.params.id]);
  res.redirect('/admin/services');
});

router.get('/users', async (req, res) => {
  const { rows: users } = await db.query(
    'SELECT *, (SELECT COUNT(*) FROM orders WHERE user_id = users.id) AS order_count FROM users ORDER BY created_at DESC'
  );
  res.render('admin/users', { user: req.user, users });
});

router.get('/consultations', async (req, res) => {
  const { rows: consultations } = await db.query(
    'SELECT * FROM consultations ORDER BY created_at DESC'
  );
  res.render('admin/consultations', { user: req.user, consultations });
});

router.post('/consultations/:id/status', async (req, res) => {
  const { status } = req.body;
  await db.query('UPDATE consultations SET status = $1 WHERE id = $2', [status, req.params.id]);
  res.redirect('/admin/consultations');
});

module.exports = router;
