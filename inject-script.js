const fs = require('fs');
const path = require('path');

const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  if (!content.includes('<script src="js/app.js"></script>')) {
    content = content.replace('</body>', '  <script src="js/app.js"></script>\n  </body>');
    fs.writeFileSync(file, content);
  }
}
console.log("Script tags injected!");
