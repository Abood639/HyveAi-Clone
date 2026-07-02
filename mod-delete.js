const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'js/app.js');
let content = fs.readFileSync(file, 'utf8');

const newRenderLogic = `    window.renderImages = function() {
        const grid = document.getElementById('photos-grid');
        if(!grid) return;
        grid.innerHTML = '';
        const accountImages = window.appState.uploads[window.appState.currentAccount] || [];
        accountImages.forEach((src, index) => {
            const div = document.createElement('div');
            div.className = "w-full h-[17.15625rem] md:w-[10rem] md:h-[10rem] overflow-hidden rounded-lg relative group";
            div.innerHTML = \`
                <img src="\${src}" class="object-cover w-full h-full" />
                <button onclick="window.deleteImage(\${index})" class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded p-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow" title="Delete Image">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            \`;
            grid.appendChild(div);
        });
    }
    
    window.deleteImage = function(index) {
        const acc = window.appState.currentAccount;
        if(window.appState.uploads[acc]) {
            window.appState.uploads[acc].splice(index, 1);
            window.saveUploads();
            window.renderImages();
        }
    }`;

// Replace the old renderImages
content = content.replace(/window\.renderImages = function\(\) \{[\s\S]*?\}\n/, newRenderLogic + '\n');
fs.writeFileSync(file, content);
console.log("Delete functionality added!");
