import { test, expect } from "@playwright/test";



  test('one', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#checkbox-radio-demo");

    let someData = 1 > 0;
    if(someData === true){
        await page.locator("#cbEnabled").check();
    }else{
        await page.locator("#cbEnabled").uncheck();
    }

    await page.locator("#cbEnabled").setChecked( 10 > 1); //check
    await page.locator("#cbEnabled").setChecked( 1 > 10); //uncheck

    //await page.locator("#cbEnabled").setChecked(true);

    // await page.waitForTimeout(3000);

    // await page.locator("").check();
    
    // await page.locator("").setChecked(false);
    // await page.locator("").uncheck();

  });