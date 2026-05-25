// Load .env for local dev; in production (Render) env vars are already in process.env
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const bcrypt = require('bcryptjs');
const { sequelize, User, Scholarship, University } = require('../models');

const run = async () => {
  await sequelize.authenticate();
  // In production never alter existing columns — just create missing tables
  await sequelize.sync({ alter: process.env.NODE_ENV !== 'production' });
  console.log('DB synced');

  // Admin user
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@afripath.net';
  const [admin, created] = await User.findOrCreate({
    where: { email: adminEmail },
    defaults: {
      name: process.env.ADMIN_NAME || 'Richard',
      email: adminEmail,
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Change_me_2026!', 12),
      role: 'admin',
      organization: 'AfriPath Initiative',
      is_approved: true,
    },
  });
  if (created) console.log('Admin created:', adminEmail);
  else console.log('Admin already exists:', adminEmail);

  // Scholarships
  const scholarships = [
    {
      name: 'Mastercard Foundation Scholars Program',
      organization: 'Multiple Partner Universities — USA, Canada, Africa',
      description: 'Full scholarship for academically talented students from Sub-Saharan Africa. Covers tuition, accommodation, living allowance, and return flights with a strong leadership development focus.',
      type: 'full',
      deadline: 'Varies by institution',
      deadline_urgent: false,
      countries: ['Sub-Saharan Africa'],
      tags: ['Postgraduate', 'Sub-Saharan Africa', 'Leadership'],
      flag_emoji: '🌍',
      link: '#',
      created_by: admin.id,
    },
    {
      name: 'Chevening Scholarship',
      organization: 'UK Foreign, Commonwealth & Development Office',
      description: 'One-year master\'s degree at any UK university. Covers full tuition, return airfare, living stipend, and visa fees. Open to future leaders from over 160 countries.',
      type: 'full',
      deadline: 'Nov each year',
      deadline_urgent: false,
      countries: ['All Africa'],
      tags: ['Postgraduate', 'UK', 'Leadership'],
      flag_emoji: '🇬🇧',
      link: '#',
      created_by: admin.id,
    },
    {
      name: 'Gates Cambridge Scholarship',
      organization: 'Gates Cambridge Trust — University of Cambridge',
      description: 'Full-cost scholarships for outstanding applicants from outside the UK to pursue any postgraduate degree at the University of Cambridge, including PhD, MPhil, and one-year masters.',
      type: 'full',
      deadline: 'Oct – Dec each year',
      deadline_urgent: false,
      countries: ['All Africa'],
      tags: ['PhD', 'Masters', 'Cambridge'],
      flag_emoji: '🇬🇧',
      link: '#',
      created_by: admin.id,
    },
    {
      name: 'DAAD Scholarships',
      organization: 'German Academic Exchange Service',
      description: 'Various scholarships for African students to study in Germany, covering tuition, living costs, and health insurance. Available for undergraduate, masters, and doctoral levels.',
      type: 'full',
      deadline: 'Oct – Nov (annual)',
      deadline_urgent: false,
      countries: ['All Africa'],
      tags: ['All Levels', 'Germany', 'Research'],
      flag_emoji: '🇩🇪',
      link: '#',
      created_by: admin.id,
    },
    {
      name: 'Commonwealth Scholarship',
      organization: 'Commonwealth Scholarship Commission — UK',
      description: 'For students from Commonwealth countries to pursue postgraduate study in the UK. Covers airfare, tuition, living allowance, and thesis grants. Strong focus on development impact.',
      type: 'full',
      deadline: 'Dec – Jan each year',
      deadline_urgent: false,
      countries: ['Commonwealth Africa'],
      tags: ['PhD', 'Masters', 'Commonwealth'],
      flag_emoji: '🇬🇧',
      link: '#',
      created_by: admin.id,
    },
    {
      name: 'Aga Khan Foundation Scholarship',
      organization: 'Aga Khan Foundation International',
      description: 'Half-grant, half-loan awards for outstanding graduate students from developing countries. Strong focus on public health, education, environment, and social development.',
      type: 'partial',
      deadline: 'March – May each year',
      deadline_urgent: false,
      countries: ['East Africa'],
      tags: ['Postgraduate', 'East Africa', 'Development'],
      flag_emoji: '🌍',
      link: '#',
      created_by: admin.id,
    },
    {
      name: 'ASU Mastercard Foundation Online Program',
      organization: 'Arizona State University × Mastercard Foundation at Kepler',
      description: 'Fully-funded online graduate degrees delivered via Kepler College, Kigali. Purpose-built for African scholars remaining on the continent — study globally without leaving Africa.',
      type: 'online',
      deadline: 'May 25, 2026',
      deadline_urgent: true,
      countries: ['All Africa'],
      tags: ['Online', 'Graduate', 'Africa-Based'],
      flag_emoji: '🇺🇸',
      link: '#',
      created_by: admin.id,
    },
    {
      name: 'Orange Knowledge Programme',
      organization: 'Nuffic — Netherlands Government',
      description: 'Scholarships for working professionals from developing countries to pursue short courses or full master\'s programmes at Dutch institutions, with a focus on applied knowledge transfer.',
      type: 'full',
      deadline: 'Rolling applications',
      deadline_urgent: false,
      countries: ['All Africa'],
      tags: ['Short Courses', 'Masters', 'Professionals'],
      flag_emoji: '🇳🇱',
      link: '#',
      created_by: admin.id,
    },
    {
      name: 'Mastercard Foundation Scholars at African Universities',
      organization: 'Mastercard Foundation — African Partner Universities',
      description: 'Scholarships for talented students to study at selected African universities, including University of Ghana, Makerere, and others. Includes academic support and leadership programming.',
      type: 'full',
      deadline: 'See individual universities',
      deadline_urgent: false,
      countries: ['All Africa'],
      tags: ['Undergraduate', 'Postgraduate', 'Africa-Based'],
      flag_emoji: '🌍',
      link: '#',
      created_by: admin.id,
    },
  ];

  for (const s of scholarships) {
    await Scholarship.findOrCreate({ where: { name: s.name }, defaults: s });
  }
  console.log('Scholarships seeded');

  // Universities
  const universities = [
    {
      name: 'Coventry University',
      country_code: 'uk',
      deposit_amount: '£2,000',
      deposit_label: 'Tuition Deposit',
      description: 'Highly accessible UK university with a strong international community and wide range of postgraduate programmes. Well-regarded for business, engineering, and health sciences.',
      tags: ['Postgraduate', 'Undergraduate', 'Coventry & London'],
      flag_emoji: '🇬🇧',
    },
    {
      name: 'York St John University',
      country_code: 'uk',
      deposit_amount: '£1,500',
      deposit_label: 'Tuition Deposit (CAS)',
      description: 'One of the lowest deposit requirements in the UK. Inclusive, student-centred campus in historic York. Strong pastoral support for international students.',
      tags: ['Postgraduate', 'York, UK', 'Lowest Deposit'],
      flag_emoji: '🇬🇧',
    },
    {
      name: 'University of Sunderland',
      country_code: 'uk',
      deposit_amount: '£2,000',
      deposit_label: 'Tuition Deposit',
      description: 'Affordable tuition and a strong commitment to international student success. Campus in Sunderland and a London campus in the heart of the city.',
      tags: ['Postgraduate', 'London Campus', 'Affordable Fees'],
      flag_emoji: '🇬🇧',
    },
    {
      name: 'Teesside University',
      country_code: 'uk',
      deposit_amount: '£2,500',
      deposit_label: 'Tuition Deposit',
      description: 'Excellent for STEM, business, and creative arts. Known for strong industry partnerships and graduate employability support for international students.',
      tags: ['STEM', 'Business', 'North East UK'],
      flag_emoji: '🇬🇧',
    },
    {
      name: 'University of Wolverhampton',
      country_code: 'uk',
      deposit_amount: '£2,000',
      deposit_label: 'Tuition Deposit',
      description: 'Teaching-focused university with a warm, diverse campus. Good range of professional and vocational postgraduate programmes with strong career support.',
      tags: ['Postgraduate', 'West Midlands', 'Professional Focus'],
      flag_emoji: '🇬🇧',
    },
    {
      name: 'University of Saskatchewan',
      country_code: 'canada',
      deposit_amount: 'CAD 1,000',
      deposit_label: 'Acceptance Deposit',
      description: 'Research-intensive university in Saskatoon. Strong programmes in agriculture, health sciences, law, and engineering. One of Canada\'s lowest acceptance deposits.',
      tags: ['Research', 'Graduate', 'Saskatchewan'],
      flag_emoji: '🇨🇦',
    },
    {
      name: 'University of Manitoba',
      country_code: 'canada',
      deposit_amount: 'CAD 1,500',
      deposit_label: 'Acceptance Deposit',
      description: 'One of Canada\'s top comprehensive universities with competitive tuition and strong research infrastructure. Known for inclusive international student policies.',
      tags: ['Comprehensive', 'Graduate', 'Winnipeg'],
      flag_emoji: '🇨🇦',
    },
    {
      name: 'University of the People',
      country_code: 'usa',
      deposit_amount: '$0',
      deposit_label: 'Tuition-Free, Accredited',
      description: 'Fully online, tuition-free accredited US university. Students pay only small assessment fees (~$120/course). Programmes in Business Administration, Computer Science, and Health Sciences.',
      tags: ['Online', 'Tuition-Free', 'Accredited'],
      flag_emoji: '🇺🇸',
    },
    {
      name: 'African Leadership University',
      country_code: 'online',
      deposit_amount: 'Flexible',
      deposit_label: 'Income-Adjusted Plans',
      description: 'Purpose-built online university for Africa\'s next generation of leaders. Online MBA and undergraduate programmes centred on entrepreneurship, ethics, and social innovation.',
      tags: ['Online', 'MBA', 'Africa-Focused'],
      flag_emoji: '🌍',
    },
    {
      name: 'Coursera / edX Degrees',
      country_code: 'online',
      deposit_amount: 'Low',
      deposit_label: 'Flexible Payment Plans',
      description: 'Accredited online bachelor\'s and master\'s degrees from universities including University of London, HEC Paris, and University of Michigan. Financial aid widely available.',
      tags: ['Online', 'Financial Aid', 'Global Universities'],
      flag_emoji: '🌐',
    },
  ];

  for (const u of universities) {
    await University.findOrCreate({ where: { name: u.name }, defaults: u });
  }
  console.log('Universities seeded');

  await sequelize.close();
  console.log('Seed complete');
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
