const { test, expect } = require('@playwright/test');

test('Technical Rider App', async ({ page }) => {
  await page.goto('file:///app/technical-rider-app/index.html');
  await expect(page.locator('h1')).toHaveText('Technical Rider');
  await page.screenshot({ path: '/home/jules/verification/rider.png' });
});
