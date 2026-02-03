const puppeteer = require('puppeteer');

// Sleep function - JavaScript equivalent of Python's os.system('sleep X')
function sleep(seconds) {
  return new Promise(resolve => setTimeout(resolve, seconds * 1000));
}

async function main() {
  console.log('Launching browser...');
  
  // Launch browser in headful mode
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    args: ['--start-maximized']
  });

  // Create a new page
  const page = await browser.newPage();
  
  // Navigate to the CUNY Global Search page
  console.log('Navigating to CUNY Global Search...');
  await page.goto('https://globalsearch.cuny.edu/CFGlobalSearchTool/CFSearchToolController', {
    waitUntil: 'networkidle2'
  });
  
  console.log('Page loaded successfully!');
  console.log('Waiting for 30 seconds...');

  // Wait for 30 seconds (equivalent to os.system('sleep 30') in Python)
  await sleep(300);
  
  console.log('30 seconds elapsed. Closing browser...');
  
  // Close the browser
  await browser.close();
  console.log('Browser closed.');
}

// Run the main function
main().catch(console.error);
