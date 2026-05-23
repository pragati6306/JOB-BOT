# Job Application Bot

A Node.js automation bot that searches LinkedIn posts for job opportunities 
and automatically sends application emails with resume to recruiters.

## What it does

- Logs into LinkedIn automatically using Puppeteer
- Searches posts from the last 24 hours for keywords like "Java Developer" and "Contract"
- Extracts recruiter email addresses from job posts
- Logs into Gmail and sends a formal application email
- Attaches your resume PDF automatically to every email

## Tech Stack

- Node.js
- Puppeteer (browser automation)
- Nodemailer (email sending)
- dotenv (environment variables)

## Project Structure
job-bot/
├── index.js        → main file, runs everything
├── linkedin.js     → LinkedIn login and job search
├── mailer.js       → Gmail email sending
├── config.js       → loads environment variables
├── resume.pdf      → your resume (not committed to GitHub)
└── .env            → your credentials (never share this)

## Setup

1. Clone the repository
git clone https://github.com/yourusername/job-bot.git
cd job-bot

2. Install dependencies
npm install

3. Create your `.env` file from the template
copy .env.example .env

4. Fill in your credentials in `.env`
LINKEDIN_EMAIL=your@gmail.com
LINKEDIN_PASSWORD=yourpassword
GMAIL_USER=your@gmail.com
GMAIL_APP_PASSWORD=your-16-letter-app-password
CANDIDATE_NAME=Your Full Name
CANDIDATE_PHONE=+91-9999999999

5. Add your resume PDF to the project folder
resume.pdf

6. Run the bot
node index.js

## Getting Gmail App Password

1. Go to myaccount.google.com/security
2. Turn on 2-Step Verification
3. Go to myaccount.google.com/apppasswords
4. Create a new app password and copy the 16-letter code
5. Paste it as GMAIL_APP_PASSWORD in your .env file

## Important Notes

- Never commit your `.env` file to GitHub
- LinkedIn may ask for CAPTCHA verification on first run — solve it manually
- This bot is for personal use only
- Use responsibly and follow LinkedIn's terms of service

## Author

Pragati Pandey
