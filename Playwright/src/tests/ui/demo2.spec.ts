import {test, expect} from '@playwright/test';

test('My second test case', async ({page})=>{
    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(5000);

    const bbx = await page.getByTestId("myTestBtn").boundingBox();
    console.log(bbx);

    await page.getByTestId("myTestBtn").click();
});