const fs = require('fs/promises');
const path = require('path');
const { chromium } = require('playwright');
const { pathToFileURL } = require('url');

const label = process.argv[2];

if (!label) {
  console.error('Usage: node scripts/capture-screenshots.js <before|after>');
  process.exit(1);
}

const maybeRootDir = process.argv[3];
const rootDir = maybeRootDir
  ? path.resolve(maybeRootDir)
  : path.resolve(__dirname, '..');
const outputDir = path.join(rootDir, 'screenshots', label);
const indexUrl = pathToFileURL(path.join(rootDir, 'index.html')).href;
const viewport = { width: 375, height: 667 };

const capture = async () => {
  await fs.mkdir(outputDir, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport });

  await page.goto(indexUrl);
  await page.waitForTimeout(750);
  await page.screenshot({
    path: path.join(outputDir, 'mobile.png'),
    fullPage: true,
  });

  await browser.close();
};

capture().catch((error) => {
  console.error(error);
  process.exit(1);
});
