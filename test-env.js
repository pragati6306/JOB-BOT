require('dotenv').config();

console.log('GMAIL_USER:', process.env.GMAIL_USER);
console.log('GMAIL_APP_PASSWORD:', process.env.GMAIL_APP_PASSWORD);

if (!process.env.GMAIL_USER) {
  console.log('ERROR: GMAIL_USER is empty — .env file not found or wrong location');
}

if (!process.env.GMAIL_APP_PASSWORD) {
  console.log('ERROR: GMAIL_APP_PASSWORD is empty — check your .env file');
}
