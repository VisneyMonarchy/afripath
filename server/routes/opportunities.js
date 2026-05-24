const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const { Opportunity, User } = require('../models');
const { protect, adminOnly, partnerOrAdmin } = require('../middleware/auth');

// GET /api/opportunities  (admin sees all; partners see their own)
router.get('/', protect, partnerOrAdmin, async (req, res) => {
  const where = req.user.role === 'admin' ? {} : { created_by: req.user.id };
  const opportunities = await Opportunity.findAll({
    where,
    include: [{ model: User, as: 'author', attributes: ['name', 'organization'] }],
    order: [['created_at', 'DESC']],
  });
  res.json(opportunities);
});

// GET /api/opportunities/public  (approved opportunities — public)
router.get('/public', async (req, res) => {
  const opportunities = await Opportunity.findAll({
    where: { status: 'approved' },
    include: [{ model: User, as: 'author', attributes: ['name', 'organization'] }],
    order: [['created_at', 'DESC']],
  });
  res.json(opportunities);
});

const validate = [
  body('title').trim().notEmpty(),
  body('organization').trim().notEmpty(),
  body('description').trim().notEmpty(),
];

// POST /api/opportunities
router.post('/', protect, partnerOrAdmin, validate, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const opportunity = await Opportunity.create({
    ...req.body,
    created_by: req.user.id,
    status: req.user.role === 'admin' ? 'approved' : 'pending',
  });
  res.status(201).json(opportunity);
});

// PATCH /api/opportunities/:id/status  (admin approve/reject)
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  const opportunity = await Opportunity.findByPk(req.params.id);
  if (!opportunity) return res.status(404).json({ message: 'Not found' });
  await opportunity.update({ status: req.body.status });
  res.json(opportunity);
});

// PUT /api/opportunities/:id
router.put('/:id', protect, partnerOrAdmin, async (req, res) => {
  const opportunity = await Opportunity.findByPk(req.params.id);
  if (!opportunity) return res.status(404).json({ message: 'Not found' });

  if (req.user.role !== 'admin' && opportunity.created_by !== req.user.id) {
    return res.status(403).json({ message: 'Not authorised' });
  }
  await opportunity.update({ ...req.body, status: 'pending' });
  res.json(opportunity);
});

// DELETE /api/opportunities/:id
router.delete('/:id', protect, partnerOrAdmin, async (req, res) => {
  const opportunity = await Opportunity.findByPk(req.params.id);
  if (!opportunity) return res.status(404).json({ message: 'Not found' });

  if (req.user.role !== 'admin' && opportunity.created_by !== req.user.id) {
    return res.status(403).json({ message: 'Not authorised' });
  }
  await opportunity.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;
