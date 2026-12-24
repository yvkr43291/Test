import {test, expect} from "@playwright/test";

test.describe('this is group', async ()=>{
    test.fail('Verify login with valid credentials', async ({ page }) => {
        
        console.log("i am test2");
        expect(1).toBe(2);
    });

   /*  test('Verify login with invalid credentials', async ({ page }) => {
        test.fail();
        await page.goto('https://example.com');
    });
    test.fixme('Verify login with valid credentials are', async ({ page }) => {
        await page.goto('https://example.com');
    }); */

    /* test('login test2', async ({ page,  browserName }) => {
     test.fail(browserName === 'webkit', 'This feature is not implemented for Mac yet');
     console.log("i am test2");
     expect(1).toBe(2);
 }); */
});