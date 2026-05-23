const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

async function sendApplicationEmail(gmailConfig, candidate, recruiter) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailConfig.user,
      pass: gmailConfig.appPassword,
    },
  });

  const emailBody = `
Dear ${recruiter.recruiterName},

I hope this message finds you well. I came across your recent post on LinkedIn regarding a Java Developer (Contract) opportunity and I am very interested in applying for this position.

I have strong experience in Java development and I believe my skills align well with what you are looking for. Please find my resume attached for your review.

I would welcome the opportunity to discuss how I can contribute to your team.

Name    : ${candidate.name}
Phone   : ${candidate.phone}
Email   : ${gmailConfig.user}

Thank you for your time and consideration. I look forward to hearing from you.

Best regards,
${candidate.name}
  `.trim();

  const mailOptions = {
    from: `"${candidate.name}" <${gmailConfig.user}>`,
    to: recruiter.email,
    subject: `Application for Java Developer (Contract) – ${candidate.name}`,
    text: emailBody,
    attachments: [
      {
        filename: 'Resume.pdf',
        path: path.resolve(candidate.resumePath),
        contentType: 'application/pdf',
      },
    ],
  };

  await transporter.sendMail(mailOptions);
  console.log(`Email sent to: ${recruiter.email}`);
}

module.exports = { sendApplicationEmail };
