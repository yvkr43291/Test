import { test, expect } from '@playwright/test';

test('My first Playwright test', async ({ page }) => {
   await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(5000);
});