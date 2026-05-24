const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const { NewsletterSubscriber } = require('../models');
const { protect, adminOnly } = require('../middleware/auth');
const { sendEmail } = require('../config/mailer');

// POST /api/newsletter/subscribe  (public)
router.post(
  '/subscribe',
  [body('email').isEmail()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email } = req.body;
    const existing = await NewsletterSubscriber.findOne({ where: { email: email.toLowerCase() } });
    if (existing) {
      if (!existing.is_active) {
        await existing.update({ is_active: true });
        return res.json({ message: 'Welcome back — you\'re re-subscribed!' });
      }
      return res.json({ message: 'You\'re already subscribed' });
    }

    await NewsletterSubscriber.create({ email: email.toLowerCase() });

    await sendEmail({
      to: email,
      subject: 'Welcome to AfriPath — You\'re Subscribed!',
      html: `
        <p>You're in! You'll receive monthly scholarship alerts, university guides, and mentorship updates from AfriPath.</p>
        <p>— The AfriPath Team</p>
      `,
    });

    res.status(201).json({ message: 'Subscribed successfully' });
  }
);

// GET /api/newsletter/subscribers  (admin)
router.get('/subscribers', protect, adminOnly, async (req, res) => {
  const subscribers = await NewsletterSubscriber.findAll({
    where: { is_active: true },
    order: [['created_at', 'DESC']],
  });
  res.json(subscribers);
});

// DELETE /api/newsletter/subscribers/:id  (admin)
router.delete('/subscribers/:id', protect, adminOnly, async (req, res) => {
  const sub = await NewsletterSubscriber.findByPk(req.params.id);
  if (!sub) return res.status(404).json({ message: 'Not found' });
  await sub.update({ is_active: false });
  res.json({ message: 'Unsubscribed' });
});

module.exports = router;
