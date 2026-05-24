const router = require('express').Router();
const { Op } = require('sequelize');
const { body, validationResult } = require('express-validator');
const { Scholarship, User } = require('../models');
const { protect, adminOnly, partnerOrAdmin } = require('../middleware/auth');

// GET /api/scholarships  (public)
router.get('/', async (req, res) => {
  try {
    const { type, search } = req.query;
    const where = { is_active: true };
    if (type && type !== 'all') where.type = type;
    if (search) where.name = { [Op.iLike]: `%${search}%` };

    const scholarships = await Scholarship.findAll({
      where,
      include: [{ model: User, as: 'author', attributes: ['name', 'organization'] }],
      order: [['created_at', 'DESC']],
    });
    res.json(scholarships);
  } catch (err) {
    console.error('GET /scholarships:', err.message);
    res.status(500).json({ message: 'Failed to load scholarships' });
  }
});

// GET /api/scholarships/all  (admin — includes inactive)
router.get('/all', protect, adminOnly, async (req, res) => {
  try {
    const scholarships = await Scholarship.findAll({
      include: [{ model: User, as: 'author', attributes: ['name', 'organization'] }],
      order: [['created_at', 'DESC']],
    });
    res.json(scholarships);
  } catch (err) {
    console.error('GET /scholarships/all:', err.message);
    res.status(500).json({ message: 'Failed to load scholarships' });
  }
});

const validateScholarship = [
  body('name').trim().notEmpty(),
  body('organization').trim().notEmpty(),
  body('description').trim().notEmpty(),
];

// POST /api/scholarships  (admin or approved partner)
router.post('/', protect, partnerOrAdmin, validateScholarship, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { id, createdAt, updatedAt, created_at, updated_at, author, ...safe } = req.body;
    const scholarship = await Scholarship.create({
      ...safe,
      created_by: req.user.id,
      is_active: req.user.role === 'admin',
    });
    res.status(201).json(scholarship);
  } catch (err) {
    console.error('POST /scholarships:', err.message);
    res.status(500).json({ message: 'Failed to create scholarship' });
  }
});

// PUT /api/scholarships/:id
router.put('/:id', protect, partnerOrAdmin, async (req, res) => {
  try {
    const scholarship = await Scholarship.findByPk(req.params.id);
    if (!scholarship) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && scholarship.created_by !== req.user.id) {
      return res.status(403).json({ message: 'Not authorised' });
    }
    const { id, createdAt, updatedAt, created_at, updated_at, author, ...safe } = req.body;
    await scholarship.update(safe);
    res.json(scholarship);
  } catch (err) {
    console.error('PUT /scholarships/:id:', err.message);
    res.status(500).json({ message: 'Failed to update scholarship' });
  }
});

// DELETE /api/scholarships/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const scholarship = await Scholarship.findByPk(req.params.id);
    if (!scholarship) return res.status(404).json({ message: 'Not found' });
    await scholarship.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error('DELETE /scholarships/:id:', err.message);
    res.status(500).json({ message: 'Failed to delete scholarship' });
  }
});

module.exports = router;
