const puppeteer = require('puppeteer');

async function loginAndSearchJobs(config) {
  console.log('Opening browser...');

  const browser = await puppeteer.launch({
    headless: false,      // set to true to run invisibly
    slowMo: 50,           // slows actions so LinkedIn doesn't flag as bot
  });

  const page = await browser.newPage();

  // --- STEP 1: Login to LinkedIn ---
  console.log('Logging in to LinkedIn...');
  await page.goto('https://www.linkedin.com/login');
  await page.type('#username', config.linkedin.email, { delay: 80 });
  await page.type('#password', config.linkedin.password, { delay: 80 });
  await page.click('[type="submit"]');
  await page.waitForNavigation();
  console.log('Logged in!');

  // --- STEP 2: Search posts for keywords ---
  // LinkedIn posts search URL with 24-hour filter
  const keyword = config.searchKeywords.join(' ');
  const searchUrl = `https://www.linkedin.com/search/results/content/?keywords=${encodeURIComponent(keyword)}&datePosted=past-24h&sortBy=date_posted`;

  console.log(`Searching for: "${keyword}"...`);
  await page.goto(searchUrl);
  await page.waitForSelector('.search-results-container', { timeout: 10000 });

  // Wait a moment for posts to load
  await new Promise(r => setTimeout(r, 3000));

  // --- STEP 3: Extract recruiter emails from posts ---
  const posts = await page.evaluate(() => {
    const results = [];
    const postElements = document.querySelectorAll('.search-result__wrapper, .entity-result');

    postElements.forEach(el => {
      const text = el.innerText || '';
      // Find email addresses using regex
      const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
      const nameEl = el.querySelector('.entity-result__title-text, .actor-name');

      if (emailMatch) {
        results.push({
          recruiterName: nameEl ? nameEl.innerText.trim() : 'Hiring Manager',
          email: emailMatch[0],
          postText: text.substring(0, 200),
        });
      }
    });

    return results;
  });

  console.log(`Found ${posts.length} posts with recruiter emails`);
  await browser.close();
  return posts;
}

module.exports = { loginAndSearchJobs };
