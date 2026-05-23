const { loginAndSearchJobs } = require('./linkedin');
const { sendApplicationEmail } = require('./mailer');
const config = require('./config');

async function run() {
  try {
    // Step 1 + 2: Login to LinkedIn and find recruiter emails
    const recruiters = await loginAndSearchJobs(config);

    if (recruiters.length === 0) {
      console.log('No recruiter emails found in posts. Try again later.');
      return;
    }

    // Step 3 + 4: Send email to each recruiter
    for (const recruiter of recruiters) {
      console.log(`Sending to: ${recruiter.recruiterName} (${recruiter.email})`);
      await sendApplicationEmail(config.gmail, config.candidate, recruiter);

      // Wait 5 seconds between emails so Gmail doesn't flag as spam
      await new Promise(r => setTimeout(r, 5000));
    }

    console.log('All done! Applications sent.');

  } catch (err) {
    console.error('Something went wrong:', err.message);
  }
}

run();
