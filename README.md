# Empty Class Finder

A Puppeteer-based script to interact with the CUNY Global Search Tool.

## Installation

Install the required dependencies:

```bash
npm install
```

This will install Puppeteer and download the necessary Chromium browser.

## Usage

Run the script:

```bash
npm start
```

Or directly with Node:

```bash
node index.js
```

The script will:
1. Launch a browser in headful mode (visible window)
2. Navigate to the CUNY Global Search page
3. Wait for 30 seconds
4. Close the browser automatically

## Configuration

The browser is configured with the following options:
- **headless: false** - Browser window is visible
- **defaultViewport: null** - Uses the default viewport size
- **args: ['--start-maximized']** - Starts the browser maximized

You can modify these settings in `index.js` as needed.
