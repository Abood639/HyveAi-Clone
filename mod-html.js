const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'upload-images.html');
let content = fs.readFileSync(file, 'utf8');

// 1. Remove grayscale pointer-events-none (two occurrences)
content = content.replace(/grayscale pointer-events-none/g, '');

// 2. Add id="photos-grid"
content = content.replace(
  '<h4 class="text-md font-semibold text-shade-black my-3">Photos</h4><div class="grid md:grid-cols-4 grid-cols-1 gap-y-3 md:gap-2.5 md:max-h-[21rem] md:overflow-y-scroll">',
  '<h4 class="text-md font-semibold text-shade-black my-3">Photos</h4><div id="photos-grid" class="grid md:grid-cols-4 grid-cols-1 gap-y-3 md:gap-2.5 md:max-h-[21rem] md:overflow-y-scroll">'
);

// 3. Replace Tabs and UI
const tabsOld = `<div class="flex flex-wrap sm:flex-nowrap gap-1.5 mb-8"><div class="w-full sm:w-auto sm:flex-1 p-2 sm:shrink-1 cursor-pointer rounded-lg bg-border-blue text-white"><p class="w-full py-1 text-sm text-start">Upload using link</p><p class="text-xs ">Upload from the go using our upload link</p></div><div class="w-full sm:w-auto sm:flex-1 p-2 sm:shrink-1 cursor-pointer rounded-lg bg-gray-300 text-light-shade-gray"><p class="w-full py-1 text-sm text-start">Drag and Drop</p><p class="text-xs ">Upload images directly here</p></div><div class="w-full sm:w-auto sm:flex-1 p-2 sm:shrink-1 cursor-pointer rounded-lg bg-gray-300 text-light-shade-gray"><p class="w-full py-1 text-sm text-start">Integrations</p><p class="text-xs ">Upload via integration partners</p></div></div>`;
const tabsNew = `<div class="flex flex-wrap sm:flex-nowrap gap-1.5 mb-8">
  <div id="tab-link" class="w-full sm:w-auto sm:flex-1 p-2 sm:shrink-1 cursor-pointer rounded-lg bg-border-blue text-white" onclick="switchTab('link')"><p class="w-full py-1 text-sm text-start">Upload using link</p><p class="text-xs ">Upload from the go using our upload link</p></div>
  <div id="tab-dnd" class="w-full sm:w-auto sm:flex-1 p-2 sm:shrink-1 cursor-pointer rounded-lg bg-gray-300 text-light-shade-gray" onclick="switchTab('dnd')"><p class="w-full py-1 text-sm text-start">Drag and Drop</p><p class="text-xs ">Upload images directly here</p></div>
  <div id="tab-int" class="w-full sm:w-auto sm:flex-1 p-2 sm:shrink-1 cursor-pointer rounded-lg bg-gray-300 text-light-shade-gray" onclick="switchTab('int')"><p class="w-full py-1 text-sm text-start">Integrations</p><p class="text-xs ">Upload via integration partners</p></div>
</div>`;

content = content.replace(tabsOld, tabsNew);

// Now replace the "Upload using link" content with dynamic views.
// I will just use regex to slice out from `<div class="w-full"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"` down to `&amp; password</button></div></div></div></div>`

const startIdx = content.indexOf('<div class="w-full"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"');
const endMarker = 'Email myself link &amp; password</button></div></div></div></div>';
const endIdx = content.indexOf(endMarker) + endMarker.length;

if(startIdx !== -1 && endIdx !== -1) {
  const newViews = `
<div id="view-link" class="w-full space-y-4">
  <h4 class="text-md font-semibold text-shade-black">Upload images via URL</h4>
  <p class="text-sm font-normal text-light-shade-gray py-2">Paste a direct image link below to attach it to this account.</p>
  <div class="flex items-center gap-2">
    <input id="image-url-input" type="text" placeholder="https://example.com/image.png" class="flex-1 border rounded-[4px] px-2.5 py-2.5 text-sm focus:outline-none" />
    <button id="upload-link-btn" class="text-sm bg-border-blue py-2.5 rounded-lg text-white px-4 hover:opacity-90">Upload Image</button>
  </div>
</div>

<div id="view-dnd" class="w-full hidden">
  <div id="dropzone" class="w-full h-48 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
    <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
    <p class="text-sm text-gray-500 font-medium">Click or drag images here to upload</p>
    <input type="file" id="file-input" class="hidden" multiple accept="image/*" />
  </div>
</div>

<div id="view-int" class="w-full hidden">
  <div class="w-full h-48 bg-gray-50 rounded-lg flex items-center justify-center">
    <p class="text-lg text-gray-400 font-medium">Integrations Coming Soon</p>
  </div>
</div>
`;
  content = content.substring(0, startIdx) + newViews + content.substring(endIdx);
} else {
  console.log("Could not find view boundaries!");
}

fs.writeFileSync(file, content);
console.log("HTML Modified!");
