const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'js/app.js');
let content = fs.readFileSync(file, 'utf8');

const newCode = `

    // 4. Upload Images Page Logic
    window.appState = {
        currentAccount: "Walk the Walk Professional Pet Care", // hardcoded default for now
        uploads: JSON.parse(localStorage.getItem('hyveUploads')) || {}
    };

    function saveUploads() {
        localStorage.setItem('hyveUploads', JSON.stringify(window.appState.uploads));
    }

    function renderImages() {
        const grid = document.getElementById('photos-grid');
        if(!grid) return;
        grid.innerHTML = '';
        const accountImages = window.appState.uploads[window.appState.currentAccount] || [];
        accountImages.forEach(src => {
            const div = document.createElement('div');
            div.className = "w-full h-[17.15625rem] md:w-[10rem] md:h-[10rem] overflow-hidden rounded-lg relative";
            div.innerHTML = \`<img src="\${src}" class="object-cover w-full h-full" />\`;
            grid.appendChild(div);
        });
    }

    // Initial render
    renderImages();

    window.switchTab = function(tab) {
        const tabs = ['link', 'dnd', 'int'];
        tabs.forEach(t => {
            const tEl = document.getElementById('tab-' + t);
            const vEl = document.getElementById('view-' + t);
            if(!tEl || !vEl) return;
            if(t === tab) {
                tEl.className = "w-full sm:w-auto sm:flex-1 p-2 sm:shrink-1 cursor-pointer rounded-lg bg-border-blue text-white";
                vEl.classList.remove('hidden');
            } else {
                tEl.className = "w-full sm:w-auto sm:flex-1 p-2 sm:shrink-1 cursor-pointer rounded-lg bg-gray-300 text-light-shade-gray";
                vEl.classList.add('hidden');
            }
        });
    };

    const urlBtn = document.getElementById('upload-link-btn');
    if(urlBtn) {
        urlBtn.addEventListener('click', () => {
            const input = document.getElementById('image-url-input');
            if(input.value.trim() !== "") {
                const acc = window.appState.currentAccount;
                if(!window.appState.uploads[acc]) window.appState.uploads[acc] = [];
                window.appState.uploads[acc].push(input.value.trim());
                saveUploads();
                renderImages();
                input.value = "";
            }
        });
    }

    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('file-input');
    if(dropzone && fileInput) {
        dropzone.addEventListener('click', () => fileInput.click());
        
        dropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzone.classList.add('border-blue-500', 'bg-blue-50');
        });
        
        dropzone.addEventListener('dragleave', () => {
            dropzone.classList.remove('border-blue-500', 'bg-blue-50');
        });
        
        dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('border-blue-500', 'bg-blue-50');
            if(e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                handleFiles(e.dataTransfer.files);
            }
        });
        
        fileInput.addEventListener('change', (e) => {
            if(e.target.files && e.target.files.length > 0) {
                handleFiles(e.target.files);
            }
        });
        
        function handleFiles(files) {
            const acc = window.appState.currentAccount;
            if(!window.appState.uploads[acc]) window.appState.uploads[acc] = [];
            Array.from(files).forEach(file => {
                const url = URL.createObjectURL(file);
                window.appState.uploads[acc].push(url);
            });
            saveUploads();
            renderImages();
        }
    }
`;

content = content.replace('});\n', newCode + '\n});\n');
fs.writeFileSync(file, content);
console.log("App.js Modified!");
