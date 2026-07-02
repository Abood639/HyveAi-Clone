const fs = require('fs');
const path = require('path');

const map = {
  '/dashboard': 'dashboard.html',
  '/businesses': 'businesses.html',
  '/automations/image-upload': 'upload-images.html',
  '/automations/posting': 'automate-posting.html',
  '/automations/review-management': 'review-management.html',
  '/automations/video': 'automate-videos.html',
  '/automations/ai-seo': 'ai-seo.html',
  '/automations/account-manager': 'account-manager.html',
  '/automations/reporting': 'automation-reporting.html',
  '/automations/upcoming-automations': 'automation-summary.html',
  '/reviews': 'reviews.html',
  '/reports': 'reports.html',
  '/citations': 'citations.html',
  '/settings': 'settings.html',
  '/partnerhub/dashboard': 'partner-hub.html'
};

const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  for (const [key, value] of Object.entries(map)) {
    // replace exact matches like href="/dashboard"
    const regex = new RegExp(`href="${key}"`, 'g');
    content = content.replace(regex, `href="${value}"`);
  }
  fs.writeFileSync(file, content);
}
console.log("Links fixed!");
