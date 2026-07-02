const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERR:', err.message));
    await page.goto('http://localhost:8888/upload-images.html');
    await page.waitForTimeout(1000);
    console.log('Page loaded');
    const dnd = await page.$('#tab-dnd');
    if(dnd) {
        console.log('Found dnd tab, trying to click...');
        try {
            await dnd.click({ timeout: 2000 });
            console.log('Clicked successfully');
        } catch(e) {
            console.log('Click failed:', e.message);
        }
    } else {
        console.log('Did not find dnd tab');
    }
    await browser.close();
})();
