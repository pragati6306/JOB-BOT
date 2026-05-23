require('dotenv').config();

module.exports = {
  linkedin: {
    email: process.env.LINKEDIN_EMAIL,
    password: process.env.LINKEDIN_PASSWORD,
  },
  gmail: {
    user: process.env.GMAIL_USER,
    appPassword: process.env.GMAIL_APP_PASSWORD,
  },
  candidate: {
    name: process.env.CANDIDATE_NAME,
    phone: process.env.CANDIDATE_PHONE,
    resumePath: './resume.pdf',
  },
  searchKeywords: ['Java Developer', 'Contract'],
};
