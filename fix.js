const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/user/Documents/antigravity/noble-raman';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(f => {
    let p = path.join(dir, f);
    let content = fs.readFileSync(p, 'utf8');
    // Replace if it hasn't been replaced yet
    if (!content.includes("classList.add('js')")) {
        content = content.replace(
            '<meta charset="UTF-8" />', 
            '<meta charset="UTF-8" />\n    <script>document.documentElement.classList.add(\'js\')</script>'
        );
        fs.writeFileSync(p, content);
    }
});

const cssPath = path.join(dir, 'css', 'hyve.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');
if (!cssContent.includes('.js .animate-on-scroll')) {
    cssContent += '\n.animate-on-scroll { transition: opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }\n.js .animate-on-scroll { opacity: 0; transform: translateY(30px); }\n';
    fs.writeFileSync(cssPath, cssContent);
}

console.log("Done");
