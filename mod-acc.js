const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'js/app.js');
let content = fs.readFileSync(file, 'utf8');

const newCode = `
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
                panel.innerHTML = \`
                    <div class="py-1">
                        <a href="#" class="account-option block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-semibold bg-gray-50">Walk the Walk Professional Pet Care</a>
                        <a href="#" class="account-option block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">John's Pet Store</a>
                        <a href="#" class="account-option block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Hyve Demo Account</a>
                    </div>
                \`;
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
                        renderImages();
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
`;

content = content.replace('});\n', newCode + '\n});\n');
fs.writeFileSync(file, content);
console.log("Account Switcher Added!");
