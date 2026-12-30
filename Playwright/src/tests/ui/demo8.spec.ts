import { test, expect } from "@playwright/test";

test('hello', async ({page})=>{
  await page.goto("https://mdbasheer333.github.io/equalitydemosite/#checkbox-radio-demo");

    let someData = 1 > 0;
    if(someData === true){
        await page.locator("#cbEnabled").check();
    }else{
        await page.locator("#cbEnabled").uncheck();
    }

    await page.locator("#cbEnabled").setChecked( 10 > 1); //check
    await page.locator("#cbEnabled").setChecked( 1 > 10); //uncheck
});
