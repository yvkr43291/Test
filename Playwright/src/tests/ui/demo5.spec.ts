
import { test, expect } from "@playwright/test";


test('basic 1st test', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#data-testid-demo");
    await page.waitForTimeout(2000);
    //web - first assertions    
    //await expect(page.locator("#infoText")).toHaveText("This is a sample paragraph for getByText demo.");
    /* const title = await page.title();
    expect(title).toBe('Playwright Demo Page'); */
    /* const title = await page.title();
    console.log(expect(title).toBeDefined()); */
    
    const isLoggedIn = false;
    expect(isLoggedIn).toBeFalsy(); 
    
    //it will lead to flaky tests
    //const txt = await page.locator("#infoText").innerText();    
    //expect(txt).toBe("This is a sample paragraph for getByText demo.");


    // console.log(txt);
    

    // if(txt === "This is a sample paragraph for getByText demo."){
    //     console.log("tc passed");        
    // }else{
    //     console.log("tc failed");        
    // }

    //await page.waitForTimeout(2000);

});