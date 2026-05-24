const { Sequelize } = require('sequelize');

// Use DATABASE_SSL=true on Render (their Postgres requires SSL).
// Leave it unset locally so Docker Postgres works without SSL.
const useSSL = process.env.DATABASE_SSL === 'true';

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectOptions: useSSL
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {},
  logging: false,
});

module.exports = sequelize;
