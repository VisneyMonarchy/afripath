const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const { MentorApplication, MenteeApplication } = require('../models');
const { protect, adminOnly } = require('../middleware/auth');
const { sendEmail } = require('../config/mailer');

// POST /api/mentorship/mentor  (public sign-up)
router.post(
  '/mentor',
  [
    body('first_name').trim().notEmpty(),
    body('last_name').trim().notEmpty(),
    body('email').isEmail(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const existing = await MentorApplication.findOne({ where: { email: req.body.email } });
    if (existing) return res.status(409).json({ message: 'This email has already applied as a mentor' });

    const app = await MentorApplication.create(req.body);

    await sendEmail({
      to: req.body.email,
      subject: 'Welcome to AfriPath — Mentor Application Received',
      html: `
        <p>Hi ${req.body.first_name},</p>
        <p>Thank you for applying to be an AfriPath mentor! We're reviewing your profile and will be in touch within 7–10 days.</p>
        <p>— The AfriPath Team</p>
      `,
    });

    res.status(201).json({ message: 'Mentor application received', id: app.id });
  }
);

// POST /api/mentorship/mentee  (public sign-up)
router.post(
  '/mentee',
  [
    body('first_name').trim().notEmpty(),
    body('last_name').trim().notEmpty(),
    body('email').isEmail(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const app = await MenteeApplication.create(req.body);

    await sendEmail({
      to: req.body.email,
      subject: 'Welcome to AfriPath — Mentee Application Received',
      html: `
        <p>Hi ${req.body.first_name},</p>
        <p>You're on the list! We'll match you with a mentor within 7–10 days and send you an introduction by email.</p>
        <p>— The AfriPath Team</p>
      `,
    });

    res.status(201).json({ message: 'Mentee application received', id: app.id });
  }
);

// GET /api/mentorship/mentors  (admin)
router.get('/mentors', protect, adminOnly, async (req, res) => {
  const mentors = await MentorApplication.findAll({ order: [['created_at', 'DESC']] });
  res.json(mentors);
});

// GET /api/mentorship/mentees  (admin)
router.get('/mentees', protect, adminOnly, async (req, res) => {
  const mentees = await MenteeApplication.findAll({ order: [['created_at', 'DESC']] });
  res.json(mentees);
});

// PATCH /api/mentorship/mentors/:id/status  (admin)
router.patch('/mentors/:id/status', protect, adminOnly, async (req, res) => {
  const mentor = await MentorApplication.findByPk(req.params.id);
  if (!mentor) return res.status(404).json({ message: 'Not found' });
  await mentor.update({ status: req.body.status });
  res.json(mentor);
});

// PATCH /api/mentorship/mentees/:id/status  (admin)
router.patch('/mentees/:id/status', protect, adminOnly, async (req, res) => {
  const mentee = await MenteeApplication.findByPk(req.params.id);
  if (!mentee) return res.status(404).json({ message: 'Not found' });
  await mentee.update({ status: req.body.status });
  res.json(mentee);
});

module.exports = router;
