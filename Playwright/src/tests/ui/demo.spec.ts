import {test, expect} from "@playwright/test";

test('test route', async ({page})=>{
    await page.goto("https://mdbasheer333.github.io/equalitydemosite/");
    await page.getByRole('heading', {name: 'External API Data'}).scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);
    await page.getByRole('button', {name: 'Fetch API Data'}).click();
    await page.route('**/api/users*', async (route)=>{
        await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
            data: [
                {
                    id: 1,
                    email: 'test@example.com',
                    first_name: 'John',
                    last_name: 'Smith',
                    avatar: 'https://example.com/avatar.png'
                }
            ]
        })
    });
    });
});