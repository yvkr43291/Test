import { test, expect } from "@playwright/test";

test("Test1: Registration success message", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForTimeout(5000);
    await page.getByText("Register").click();
    await page.waitForTimeout(5000);
    await page.getByText("Male", { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.getByLabel("First name:").fill("pushpha");
    await page.waitForTimeout(2000);
    await page.locator("#LastName").fill("raj");
    await page.waitForTimeout(2000);
    await page.getByLabel('Email:').fill("pushpha338@gmail.com");
    //await page.waitForTimeout(10000);
    await page.getByLabel('Password:', { exact: true }).fill("123456");
    await page.waitForTimeout(2000);
    await page.getByLabel('Confirm password:', { exact: true }).fill('123456');
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Register' }).click();
    //await page.waitForTimeout(10000);
    await expect(page.getByText('Your registration completed')).toBeVisible();
    await page.getByText("Log out").click();
});

test("Test2: Verify Login success after registration", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForTimeout(5000);
    await page.getByText("Log in").click();
    await page.getByLabel('Email:').fill("pushpha338@gmail.com");
    await page.getByLabel('Password:', { exact: true }).fill("123456");
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.getByText("Log out").click();
});

test("Test3: Verify the Categories in home page", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForTimeout(5000);
    await page.getByText("Log in").click();
    await page.getByLabel('Email:').fill("pushpha338@gmail.com");
    await page.getByLabel('Password:', { exact: true }).fill("123456");
    await page.getByRole('button', { name: 'Log in' }).click();
    const categories = await page.locator('ul.list').allInnerTexts();
    console.log(categories);
    for (const category of categories) {
        await expect(page.getByText(category, { exact: true })).toBeVisible();
    }
});

async function login(page) {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.getByText("Log in").click();
    await page.getByLabel('Email:').fill("pushpha338@gmail.com");
    await page.getByLabel('Password:', { exact: true }).fill("123456");
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.waitForTimeout(2000);
}

test("Test4: Verify the community poll", async ({ page }) => {
    await login(page);
    const present = await page.getByLabel("Excellent").count();
    if (present > 0) {
        await page.getByLabel("Excellent").click();
        await page.getByRole('button', { name: 'Vote' }).click();
        console.log("Vote submitted successfully");
    }
    else {
        //const vote = await page.locator('.poll-results.answer').allInnerTexts();
        //console.log(vote);
        const results = page.locator('.poll-results .answer');
        await expect(results).toHaveCount(4);
        const vote = await results.allInnerTexts();

        console.log(vote);
        for (const poll of vote) {
            await expect(results.filter({ hasText: poll })).toBeVisible();
        }
    }
});

test.only("Test5: Verify the added cart in shopping cart", async ({page})=>{
    await login(page);
    await page.locator("div.listbox ul.list").getByText('Gift Cards').click();
    await page.waitForTimeout(5000);
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await page.waitForTimeout(5000);
    await page.getByLabel("Recipient's Name:").fill('pushpha');
    await page.getByLabel("Recipient's Email:").fill("pushpha338@gmail.com");
    await page.getByLabel("Message:").fill('pushpha the rule');
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await page.waitForTimeout(5000);
    await page.locator('li#topcartlink a.ico-cart').click();
    await page.waitForTimeout(2000);
    await expect(page.locator("td.product-picture img")).toBeVisible();

});

