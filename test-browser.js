const puppeteer = require('puppeteer');

async function test() {
  console.log('Opening browser...');
  
  const browser = await puppeteer.launch({
    headless: false,  // you MUST see the browser open
    slowMo: 100,
  });

  const page = await browser.newPage();
  await page.goto('https://www.google.com');
  
  console.log('Page title:', await page.title());
  console.log('Browser is working!');

  await new Promise(r => setTimeout(r, 3000)); // wait 3 sec so you can see it
  await browser.close();
}

test();