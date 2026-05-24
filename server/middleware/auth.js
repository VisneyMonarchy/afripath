const jwt = require('jsonwebtoken');
const { User } = require('../models');

const protect = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorised — no token' });
  }
  const token = header.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findByPk(decoded.id, {
      attributes: { exclude: ['password'] },
    });
    if (!req.user) return res.status(401).json({ message: 'User not found' });
    next();
  } catch {
    return res.status(401).json({ message: 'Token invalid or expired' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

const partnerOrAdmin = (req, res, next) => {
  if (!['admin', 'partner'].includes(req.user?.role)) {
    return res.status(403).json({ message: 'Partner or admin access required' });
  }
  if (req.user.role === 'partner' && !req.user.is_approved) {
    return res.status(403).json({ message: 'Your partner account is pending approval' });
  }
  next();
};

module.exports = { protect, adminOnly, partnerOrAdmin };
