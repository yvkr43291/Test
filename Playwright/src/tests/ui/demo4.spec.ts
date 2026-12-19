import {test, expect} from "@playwright/test";

test('test4', async ({page}) => {

    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');

   //  await page.getByRole("listbox").selectOption(['Banana', 'Grapes', 'Strawberry']);
    //await page.waitForTimeout(10000);
    //await page.getByText("Show Selected Fruits").click();
    //await page.waitForTimeout(5000);

    await page.getByTestId("myTestBtn").isVisible();
    await page.getByTestId("myTestBtn").click();
    await page.waitForTimeout(5000);

    const checkd = await page.getByText(" Enabled / Checked").isChecked();
    console.log("Is checked", checkd);
    await page.getByText(" Enabled / Checked").highlight();
    await page.waitForTimeout(5000);

    await page.locator("#radioDisabledSelected").isEnabled();
    await page.waitForTimeout(5000);

    const section=await page.locator("section").filter({hasText: "User Name"});
    const editable = section.getByPlaceholder("Enter username").isEditable();
    console.log("Is username editable:", await editable);
    section.getByPlaceholder("Enter username").fill("krishna");
    await page.waitForTimeout(6000);
    





});