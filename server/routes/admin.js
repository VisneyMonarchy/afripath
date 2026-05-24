const router = require('express').Router();
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const { User, Scholarship, University, Opportunity, MentorApplication, MenteeApplication, NewsletterSubscriber } = require('../models');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/admin/stats
router.get('/stats', protect, adminOnly, async (req, res) => {
  const [
    scholarships,
    universities,
    mentors,
    mentees,
    subscribers,
    partners,
    pendingOpportunities,
  ] = await Promise.all([
    Scholarship.count({ where: { is_active: true } }),
    University.count({ where: { is_active: true } }),
    MentorApplication.count(),
    MenteeApplication.count(),
    NewsletterSubscriber.count({ where: { is_active: true } }),
    User.count({ where: { role: 'partner' } }),
    Opportunity.count({ where: { status: 'pending' } }),
  ]);

  res.json({ scholarships, universities, mentors, mentees, subscribers, partners, pendingOpportunities });
});

// GET /api/admin/partners
router.get('/partners', protect, adminOnly, async (req, res) => {
  const partners = await User.findAll({
    where: { role: 'partner' },
    attributes: { exclude: ['password'] },
    order: [['created_at', 'DESC']],
  });
  res.json(partners);
});

// PATCH /api/admin/partners/:id/approve
router.patch('/partners/:id/approve', protect, adminOnly, async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'Not found' });
  await user.update({ is_approved: req.body.is_approved });
  res.json({ message: req.body.is_approved ? 'Partner approved' : 'Partner suspended' });
});

// DELETE /api/admin/partners/:id
router.delete('/partners/:id', protect, adminOnly, async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'Not found' });
  await user.destroy();
  res.json({ message: 'Partner account deleted' });
});

// POST /api/admin/partners  (admin creates partner account directly)
router.post(
  '/partners',
  protect,
  adminOnly,
  [
    body('name').trim().notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 8 }),
    body('organization').trim().notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password, organization, website, bio } = req.body;
    const existing = await User.findOne({ where: { email: email.toLowerCase() } });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({
      name, email: email.toLowerCase(), password: hashed,
      role: 'partner', organization, website, bio, is_approved: true,
    });

    res.status(201).json({
      id: user.id, name: user.name, email: user.email,
      organization: user.organization, is_approved: true,
    });
  }
);

module.exports = router;
