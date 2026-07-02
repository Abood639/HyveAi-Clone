document.addEventListener('DOMContentLoaded', () => {
    // 1. Dropdown Logic
    const businessSelector = document.querySelector('.selected-business');
    const dropdownMenu = document.querySelector('.business-dropdown-menu');

    if (businessSelector && dropdownMenu) {
        businessSelector.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.classList.toggle('show');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            dropdownMenu.classList.remove('show');
        });
        dropdownMenu.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent closing when clicking inside menu
        });
    }

    // 2. Modal Logic (Businesses Page)
    const addBusinessBtn = document.getElementById('btn-add-business');
    const addBusinessModal = document.getElementById('modal-add-business');
    const viewDetailsBtns = document.querySelectorAll('.btn-view-details');
    const viewDetailsModal = document.getElementById('modal-view-details');
    
    // Close buttons
    const closeBtns = document.querySelectorAll('.modal-close');

    if (addBusinessBtn && addBusinessModal) {
        addBusinessBtn.addEventListener('click', () => {
            addBusinessModal.classList.add('show');
        });
    }

    if (viewDetailsBtns.length > 0 && viewDetailsModal) {
        viewDetailsBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                // Optionally grab data from the card to populate the modal
                const cardBody = e.target.closest('.card-body');
                if(cardBody) {
                    const title = cardBody.querySelector('strong').innerText;
                    viewDetailsModal.querySelector('.modal-business-title').innerText = title;
                }
                viewDetailsModal.classList.add('show');
            });
        });
    }

    if (closeBtns.length > 0) {
        closeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal-overlay');
                if (modal) modal.classList.remove('show');
            });
        });
    }

    // Close modal on background click
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    });

    // 3. HeadlessUI Popover Polyfill
    const popoverButtons = document.querySelectorAll('button[id^="headlessui-popover-button-"]');
    popoverButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            let panel = btn.parentNode.querySelector('.headlessui-popover-panel');
            if (!panel) {
                panel = document.createElement('div');
                panel.className = 'headlessui-popover-panel absolute right-0 z-50 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none';
                panel.innerHTML = '<div class="py-1"><a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</a><a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</a><a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</a></div>';
                btn.parentNode.appendChild(panel);
            } else {
                panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
            }
        });
    });

    document.addEventListener('click', () => {
        document.querySelectorAll('.headlessui-popover-panel').forEach(panel => {
            panel.style.display = 'none';
        });
    });
});

// 4. Upload Images Page Logic
document.addEventListener('DOMContentLoaded', () => {
    window.appState = {
        currentAccount: "Walk the Walk Professional Pet Care", // hardcoded default for now
        uploads: JSON.parse(localStorage.getItem('hyveUploads')) || {}
    };

    window.saveUploads = function() {
        localStorage.setItem('hyveUploads', JSON.stringify(window.appState.uploads));
    }

        window.renderImages = function() {
        const grid = document.getElementById('photos-grid');
        if(!grid) return;
        grid.innerHTML = '';
        const accountImages = window.appState.uploads[window.appState.currentAccount] || [];
        accountImages.forEach((src, index) => {
            const div = document.createElement('div');
            div.className = "w-full h-[17.15625rem] md:w-[10rem] md:h-[10rem] overflow-hidden rounded-lg relative group";
            div.innerHTML = `
                <img src="${src}" class="object-cover w-full h-full" />
                <button onclick="window.deleteImage(${index})" class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded p-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow" title="Delete Image">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            `;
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
    }

    // Initial render
    window.renderImages();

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
                window.saveUploads();
                window.renderImages();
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
            window.saveUploads();
            window.renderImages();
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Account Switcher Logic
    const accountBtn = document.getElementById('headlessui-popover-button-:rp:');
    if(accountBtn) {
        // Prevent the generic popover from firing by removing it if it exists
        const oldClone = accountBtn.cloneNode(true);
        accountBtn.parentNode.replaceChild(oldClone, accountBtn);
        
        oldClone.addEventListener('click', (e) => {
            e.stopPropagation();
            let panel = oldClone.parentNode.querySelector('.account-panel');
            if(!panel) {
                panel = document.createElement('div');
                panel.className = 'account-panel absolute right-0 z-50 mt-2 w-64 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none';
                panel.innerHTML = `
                    <div class="py-1">
                        <a href="#" class="account-option block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-semibold bg-gray-50">Walk the Walk Professional Pet Care</a>
                        <a href="#" class="account-option block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">John's Pet Store</a>
                        <a href="#" class="account-option block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Hyve Demo Account</a>
                    </div>
                `;
                oldClone.parentNode.appendChild(panel);
                
                // Add click events to the options
                const options = panel.querySelectorAll('.account-option');
                options.forEach(opt => {
                    opt.addEventListener('click', (e) => {
                        e.preventDefault();
                        window.appState.currentAccount = e.target.innerText;
                        
                        // Update UI
                        const titleEl = oldClone.querySelector('.text-shade-black');
                        if(titleEl) titleEl.innerText = e.target.innerText;
                        
                        // Update styles
                        options.forEach(o => { o.classList.remove('font-semibold', 'bg-gray-50'); });
                        e.target.classList.add('font-semibold', 'bg-gray-50');
                        
                        panel.style.display = 'none';
                        
                        // Re-render images for the newly selected account
                        if(window.renderImages) window.renderImages();
                    });
                });
            } else {
                panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
            }
        });
        
        document.addEventListener('click', () => {
            const panels = document.querySelectorAll('.account-panel');
            panels.forEach(p => p.style.display = 'none');
        });
    }
});
