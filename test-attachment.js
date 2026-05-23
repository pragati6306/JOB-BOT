require('dotenv').config();
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');

async function testAttachment() {
  const resumePath = path.resolve('./resume.pdf');

  // Check file exists and has content
  if (!fs.existsSync(resumePath)) {
    console.log('ERROR: resume.pdf not found in JOB-BOT folder');
    return;
  }

  const fileSize = fs.statSync(resumePath).size;
  console.log('resume.pdf size:', fileSize, 'bytes');

  if (fileSize === 0) {
    console.log('ERROR: resume.pdf is empty! Copy your real resume PDF into the JOB-BOT folder');
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: process.env.GMAIL_USER,
    subject: 'TEST - Resume attachment',
    text: 'Check that your resume PDF is attached below.',
    attachments: [
      {
        filename: 'Resume.pdf',
        path: resumePath,
        contentType: 'application/pdf',
      },
    ],
  });

  console.log('Email with resume sent! Check your inbox.');
}

testAttachment().catch(console.error);