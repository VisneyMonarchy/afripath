const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// ── User (admin + partner accounts) ──────────────────────────────────────────
const User = sequelize.define('User', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'partner'), defaultValue: 'partner' },
  organization: { type: DataTypes.STRING },
  website: { type: DataTypes.STRING },
  bio: { type: DataTypes.TEXT },
  is_approved: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'users', underscored: true });

// ── Scholarship ───────────────────────────────────────────────────────────────
const Scholarship = sequelize.define('Scholarship', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  organization: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  type: { type: DataTypes.ENUM('full', 'partial', 'online'), defaultValue: 'full' },
  deadline: { type: DataTypes.STRING },
  deadline_urgent: { type: DataTypes.BOOLEAN, defaultValue: false },
  countries: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
  tags: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
  link: { type: DataTypes.STRING },
  flag_emoji: { type: DataTypes.STRING },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  created_by: { type: DataTypes.UUID, references: { model: 'users', key: 'id' } },
}, { tableName: 'scholarships', underscored: true });

// ── University ────────────────────────────────────────────────────────────────
const University = sequelize.define('University', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  country_code: { type: DataTypes.STRING },
  deposit_amount: { type: DataTypes.STRING, allowNull: false },
  deposit_label: { type: DataTypes.STRING, defaultValue: 'Tuition Deposit' },
  description: { type: DataTypes.TEXT },
  tags: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
  flag_emoji: { type: DataTypes.STRING },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'universities', underscored: true });

// ── Opportunity (partner-posted) ──────────────────────────────────────────────
const Opportunity = sequelize.define('Opportunity', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  organization: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  type: { type: DataTypes.ENUM('scholarship', 'program', 'event', 'internship', 'other'), defaultValue: 'scholarship' },
  deadline: { type: DataTypes.STRING },
  link: { type: DataTypes.STRING },
  tags: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
  status: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' },
  created_by: { type: DataTypes.UUID, references: { model: 'users', key: 'id' } },
}, { tableName: 'opportunities', underscored: true });

// ── Mentor Application ────────────────────────────────────────────────────────
const MentorApplication = sequelize.define('MentorApplication', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  first_name: { type: DataTypes.STRING, allowNull: false },
  last_name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, validate: { isEmail: true } },
  role: { type: DataTypes.STRING },
  expertise: { type: DataTypes.STRING },
  availability: { type: DataTypes.STRING },
  story: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('pending', 'active', 'inactive'), defaultValue: 'pending' },
}, { tableName: 'mentor_applications', underscored: true });

// ── Mentee Application ────────────────────────────────────────────────────────
const MenteeApplication = sequelize.define('MenteeApplication', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  first_name: { type: DataTypes.STRING, allowNull: false },
  last_name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, validate: { isEmail: true } },
  country: { type: DataTypes.STRING },
  guidance_area: { type: DataTypes.STRING },
  about: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('pending', 'matched', 'closed'), defaultValue: 'pending' },
}, { tableName: 'mentee_applications', underscored: true });

// ── Newsletter Subscriber ─────────────────────────────────────────────────────
const NewsletterSubscriber = sequelize.define('NewsletterSubscriber', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'newsletter_subscribers', underscored: true });

// ── Associations ──────────────────────────────────────────────────────────────
User.hasMany(Scholarship, { foreignKey: 'created_by', as: 'scholarships' });
Scholarship.belongsTo(User, { foreignKey: 'created_by', as: 'author' });

User.hasMany(Opportunity, { foreignKey: 'created_by', as: 'opportunities' });
Opportunity.belongsTo(User, { foreignKey: 'created_by', as: 'author' });

module.exports = {
  sequelize,
  User,
  Scholarship,
  University,
  Opportunity,
  MentorApplication,
  MenteeApplication,
  NewsletterSubscriber,
};
