require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const { sequelize } = require('./models');

const app = express();

// trust proxy so express-rate-limit works correctly behind Render / reverse proxies
app.set('trust proxy', 1);

// ── Security & parsing ────────────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }));
const ALLOWED_ORIGINS = [
  // ── Local development ────────────────────────────────────────
  'http://localhost:3000',
  'http://localhost:5000',
  // ── Production — custom domain ───────────────────────────────
  'https://afripath.net',
  'https://www.afripath.net',
  // ── Production — Render default URL (before custom domain) ───
  'https://afripath.onrender.com',
  // ── Dynamic overrides via env vars ───────────────────────────
  process.env.CLIENT_URL,          // set in Render dashboard if needed
  process.env.RENDER_EXTERNAL_URL, // Render injects this automatically
].filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    // allow same-origin requests (no Origin header) and any allowed origin
    // normalise trailing slash before comparing (CRA proxy sends http://localhost:5000/)
    const normalized = origin ? origin.replace(/\/$/, '') : origin;
    if (!normalized || ALLOWED_ORIGINS.map(o => o.replace(/\/$/, '')).includes(normalized))
      return cb(null, true);
    cb(new Error(`CORS: origin ${origin} not allowed`));
  },
  credentials: true,
}));
app.use(express.json());

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200, validate: { trustProxy: false } });
app.use('/api/', limiter);

// ── API Routes ────────────────────────────────────────────────────────────────
app.use('/api/auth',          require('./routes/auth'));
app.use('/api/scholarships',  require('./routes/scholarships'));
app.use('/api/universities',  require('./routes/universities'));
app.use('/api/opportunities', require('./routes/opportunities'));
app.use('/api/mentorship',    require('./routes/mentorship'));
app.use('/api/newsletter',    require('./routes/newsletter'));
app.use('/api/admin',         require('./routes/admin'));

// ── Serve React build in production ──────────────────────────────────────────
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
  });
}

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL connected');
    await sequelize.sync({ alter: process.env.NODE_ENV !== 'production' });
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start:', err);
    process.exit(1);
  }
};

start();
