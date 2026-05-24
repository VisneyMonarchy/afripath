const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const { University } = require('../models');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/universities  (public)
router.get('/', async (req, res) => {
  try {
    const { country } = req.query;
    const where = { is_active: true };
    if (country && country !== 'all') where.country_code = country;

    const universities = await University.findAll({ where, order: [['name', 'ASC']] });
    res.json(universities);
  } catch (err) {
    console.error('GET /universities:', err.message);
    res.status(500).json({ message: 'Failed to load universities' });
  }
});

// GET /api/universities/all  (admin)
router.get('/all', protect, adminOnly, async (req, res) => {
  try {
    const universities = await University.findAll({ order: [['name', 'ASC']] });
    res.json(universities);
  } catch (err) {
    console.error('GET /universities/all:', err.message);
    res.status(500).json({ message: 'Failed to load universities' });
  }
});

const validate = [
  body('name').trim().notEmpty(),
  body('deposit_amount').trim().notEmpty(),
];

// POST /api/universities
router.post('/', protect, adminOnly, validate, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { id, createdAt, updatedAt, created_at, updated_at, ...safe } = req.body;
    const university = await University.create({ ...safe, is_active: true });
    res.status(201).json(university);
  } catch (err) {
    console.error('POST /universities:', err.message);
    res.status(500).json({ message: 'Failed to create university' });
  }
});

// PUT /api/universities/:id
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const university = await University.findByPk(req.params.id);
    if (!university) return res.status(404).json({ message: 'Not found' });
    const { id, createdAt, updatedAt, created_at, updated_at, ...safe } = req.body;
    await university.update(safe);
    res.json(university);
  } catch (err) {
    console.error('PUT /universities/:id:', err.message);
    res.status(500).json({ message: 'Failed to update university' });
  }
});

// DELETE /api/universities/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const university = await University.findByPk(req.params.id);
    if (!university) return res.status(404).json({ message: 'Not found' });
    await university.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error('DELETE /universities/:id:', err.message);
    res.status(500).json({ message: 'Failed to delete university' });
  }
});

module.exports = router;
