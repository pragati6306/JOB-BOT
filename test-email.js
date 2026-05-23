require('dotenv').config();
const nodemailer = require('nodemailer');

async function testEmail() {
  // First print what credentials were loaded
  console.log('Loaded GMAIL_USER:', process.env.GMAIL_USER);
  console.log('Loaded GMAIL_APP_PASSWORD:', process.env.GMAIL_APP_PASSWORD ? 'Found (not empty)' : 'MISSING!');

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.log('\nFIX: Your .env file is not loading correctly.');
    console.log('Make sure .env is in the same folder as this file.');
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  // Verify connection before sending
  console.log('\nVerifying Gmail connection...');
  try {
    await transporter.verify();
    console.log('Gmail connection verified! Credentials are correct.');
  } catch (err) {
    console.log('Connection failed:', err.message);
    console.log('\nMost likely causes:');
    console.log('1. App Password is wrong — re-generate it from Google Account settings');
    console.log('2. 2-Step Verification is not turned ON in your Google account');
    console.log('3. You used your real Gmail password instead of the App Password');
    return;
  }

  console.log('\nSending test email...');
  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: process.env.GMAIL_USER,
    subject: 'TEST - Job bot is working!',
    text: 'If you see this email, everything is set up correctly!',
  });

  console.log('Success! Check your Gmail inbox now.');
}

testEmail().catch(err => {
  console.error('Unexpected error:', err.message);
});