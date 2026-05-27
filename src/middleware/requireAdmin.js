const { requireAuth } = require('./auth');

async function requireAdmin(req, res, next) {
  await new Promise(resolve => requireAuth(req, res, resolve));
  if (res.headersSent) return;
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).render('error', { user: req.user, code: 403, message: 'Forbidden' });
  }
  next();
}

module.exports = requireAdmin;
