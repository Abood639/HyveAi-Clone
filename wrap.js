const fs = require('fs');

const inputFile = process.argv[2];
const outputFile = process.argv[3];

if (!inputFile || !outputFile) {
  console.error("Usage: node wrap.js <input> <output>");
  process.exit(1);
}

const inner = fs.readFileSync(inputFile, 'utf-8');

const html = `<!doctype html>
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

fs.writeFileSync(outputFile, html);
console.log(`Wrapped and saved to ${outputFile}`);
