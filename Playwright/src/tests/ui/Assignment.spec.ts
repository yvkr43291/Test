import {test, expect} from "@playwright/test";

test.only("Test1: Registration success message", async ({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
await page.waitForTimeout(5000);
await page.getByText("Register").click();
await page.waitForTimeout(5000);
await page.getByText("Male", {exact: true}).click();
await page.waitForTimeout(2000);
await page.getByLabel("First name:").fill("pushpha");
await page.waitForTimeout(2000);
await page.locator("#LastName").fill("raj");
await page.waitForTimeout(2000);
await page.getByLabel('Email:').fill("pushpha338@gmail.com");
//await page.waitForTimeout(10000);
await page.getByLabel('Password:', {exact: true}).fill("123456");
await page.waitForTimeout(2000);
await page.getByLabel('Confirm password:', {exact: true}).fill('123456');
await page.waitForTimeout(2000);
await page.getByRole('button', { name: 'Register' }).click();
//await page.waitForTimeout(10000);
await expect(page.getByText('Your registration completed')).toBeVisible();
await page.getByText("Log out").click();
});

test.only("Test2: Verify Login success after registration", async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForTimeout(5000);
    await page.getByText("Log in").click();
    await page.getByLabel('Email:').fill("pushpha338@gmail.com");
    await page.getByLabel('Password:', {exact: true}).fill("123456");
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.getByText("Log out").click();
});; 