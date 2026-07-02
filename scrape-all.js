const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const urls = [
  { url: 'https://hyveai.brandhyve.com/dashboard', file: 'dashboard.html' },
  { url: 'https://hyveai.brandhyve.com/dashboard', file: 'index.html' },
  { url: 'https://hyveai.brandhyve.com/businesses', file: 'businesses.html' },
  { url: 'https://hyveai.brandhyve.com/automations/image-upload', file: 'upload-images.html' }
];

function wrapHTML(inner) {
  return `<!doctype html>
<html translate="no" lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hyve AI</title>
    <link rel="icon" href="https://d17lvxud83eqj6.cloudfront.net/5938d70f-cb99-4cf4-a3c8-34da6facf38b.png" />
    <style>
      :root {
        --active-blue: #666769!important;
        --border-blue: #666769!important;
        --active-dark-blue: #666769!important;
      }
    </style>
    <link rel="stylesheet" crossorigin href="css/hyve.css">
  </head>
  <body class="bg-[#F9F9F9]">
    <div id="root">${inner}</div>
  </body>
</html>`;
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  console.log("Logging in...");
  await page.goto('https://hyveai.brandhyve.com/client-login');
  await page.fill('input[type="email"]', 'abood@brandhyve.com');
  await page.fill('input[type="password"]', 'Bleach20');
  await page.click('button:has-text("Login")');
  
  await page.waitForURL('**/dashboard', { timeout: 15000 });
  console.log("Logged in!");

  for (const item of urls) {
    console.log(`Scraping ${item.url}...`);
    await page.goto(item.url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000); // Wait for React to render
    const innerHTML = await page.evaluate(() => document.getElementById('root').innerHTML);
    const wrapped = wrapHTML(innerHTML);
    fs.writeFileSync(path.join(__dirname, item.file), wrapped);
    console.log(`Saved to ${item.file}`);
  }
  
  await browser.close();
  console.log("All done!");
})();
