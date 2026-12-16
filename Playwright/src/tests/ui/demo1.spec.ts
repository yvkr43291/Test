import { test, expect } from '@playwright/test';

test.only('My first Playwright test', async ({ page }) => {
   await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(5000);
   // await page.getByPlaceholder("Enter username").first().fill("krishna");
    //await page.waitForTimeout(6000);
    //await page.getByAltText("Sample Image").click();
    //await page.waitForTimeout(6000);
    //await page.getByLabel("Username", {exact:true}).fill("Pavithra");
    //await page.waitForTimeout(6000);
    
    // Verify paragraph text visibility
    await expect(
        page.getByText(
            'This is a sample paragraph for getByText demo.',
            { exact: true }
        )
    ).toBeVisible();
    
   await expect(
        page.getByTitle('Help Link', { exact: true })
    ).toBeVisible();

});