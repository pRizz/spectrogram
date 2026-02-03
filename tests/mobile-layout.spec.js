const path = require('path');
const { pathToFileURL } = require('url');
const { test, expect } = require('@playwright/test');

const indexUrl = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('mobile layout', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('instructions fit within the viewport', async ({ page }) => {
    await page.goto(indexUrl);

    const instructions = page.locator('#instructions');
    await expect(instructions).toBeVisible();

    const viewport = page.viewportSize();
    const box = await instructions.boundingBox();

    expect(box).not.toBeNull();
    expect(box.width).toBeLessThanOrEqual(viewport.width - 8);

    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(scrollWidth).toBeLessThanOrEqual(viewport.width);
  });

  test('controls and about link stay on-screen', async ({ page }) => {
    await page.goto(indexUrl);

    const controls = page.locator('g-spectrogram-controls');
    const aboutLink = page.locator('#about a');

    await expect(controls).toBeVisible();
    await expect(aboutLink).toBeVisible();

    const viewport = page.viewportSize();
    const controlsBox = await controls.boundingBox();
    const aboutBox = await aboutLink.boundingBox();

    expect(controlsBox).not.toBeNull();
    expect(aboutBox).not.toBeNull();

    expect(controlsBox.width).toBeLessThanOrEqual(viewport.width - 16);
    expect(controlsBox.x).toBeGreaterThanOrEqual(0);
    expect(aboutBox.x).toBeGreaterThanOrEqual(0);
    expect(aboutBox.y).toBeGreaterThanOrEqual(0);
    expect(aboutBox.x + aboutBox.width).toBeLessThanOrEqual(viewport.width);
    expect(aboutBox.y + aboutBox.height).toBeLessThanOrEqual(viewport.height);
  });
});
