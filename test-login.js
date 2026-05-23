const puppeteer = require('puppeteer');
require('dotenv').config();

async function testLogin() {
  const browser = await puppeteer.launch({ headless: false, slowMo: 80 });
  const page = await browser.newPage();

  console.log('Going to LinkedIn login page...');
  await page.goto('https://www.linkedin.com/login');
  await page.waitForSelector('#username');

  console.log('Typing email...');
  await page.type('#username', process.env.LINKEDIN_EMAIL, { delay: 80 });

  console.log('Typing password...');
  await page.type('#password', process.env.LINKEDIN_PASSWORD, { delay: 80 });

  console.log('Clicking login...');
  await page.click('[type="submit"]');

  await page.waitForNavigation({ waitUntil: 'networkidle2' });

  const url = page.url();
  console.log('Current URL after login:', url);

  if (url.includes('feed') || url.includes('mynetwork')) {
    console.log('LOGIN SUCCESSFUL!');
  } else if (url.includes('challenge') || url.includes('checkpoint')) {
    console.log('LinkedIn wants CAPTCHA or verification — solve it manually in the browser');
  } else {
    console.log('Login may have failed — check your credentials in .env');
  }

  await new Promise(r => setTimeout(r, 5000));
  await browser.close();
}

testLogin();