import { test, expect } from "@playwright/test";

test.only("test 3", async ({ page }) => {
    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.locator('.colorBtn').first().click();
    await page.waitForTimeout(5000);
    await page.goBack();
    await page.goForward();
    const t = await page.locator('#fruitTextListAdv').textContent()
    console.log(t);
    const ti = await page.locator('#fruitTextListAdv').innerText();
    console.log(ti);

    const str1: string[] = await page.locator("#fruitTextListAdv li").allTextContents();
    console.log(str1);

    const str2: string[] = await page.locator("#fruitTextListAdv li").allInnerTexts();
    console.log(str2);

});