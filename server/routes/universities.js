const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const { University } = require('../models');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/universities  (public)
router.get('/', async (req, res) => {
  const { country } = req.query;
  const where = { is_active: true };
  if (country && country !== 'all') where.country_code = country;

  const universities = await University.findAll({ where, order: [['name', 'ASC']] });
  res.json(universities);
});

// GET /api/universities/all  (admin)
router.get('/all', protect, adminOnly, async (req, res) => {
  const universities = await University.findAll({ order: [['name', 'ASC']] });
  res.json(universities);
});

const validate = [
  body('name').trim().notEmpty(),
  body('deposit_amount').trim().notEmpty(),
];

// POST /api/universities
router.post('/', protect, adminOnly, validate, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const university = await University.create(req.body);
  res.status(201).json(university);
});

// PUT /api/universities/:id
router.put('/:id', protect, adminOnly, async (req, res) => {
  const university = await University.findByPk(req.params.id);
  if (!university) return res.status(404).json({ message: 'Not found' });
  await university.update(req.body);
  res.json(university);
});

// DELETE /api/universities/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  const university = await University.findByPk(req.params.id);
  if (!university) return res.status(404).json({ message: 'Not found' });
  await university.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;
