import { test, expect, Page } from "@playwright/test";
 
async function login(page: Page) {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.getByText("Log in").click();
    await page.getByLabel('Email:').fill("pushpha338@gmail.com");
    await page.getByLabel('Password:', { exact: true }).fill("123456");
    await page.getByRole('button', { name: 'Log in' }).click();
}

async function logout(page: Page) {
    await page.getByText("Log out").click();
}

function randomZipcode() {
    return Math.floor(10000 + Math.random() * 90000).toString();
}

function randomEmail() {
    return `pushpha${Date.now()}@gmail.com`;
}

test("Test1: Registration success message",{tag:['@BVT']},
    async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.getByText("Register").click();
    await page.getByText("Male", { exact: true }).click();
    await page.getByLabel("First name:").fill("pushpha");
    await page.getByLabel("Last name:").fill("raj");
    await page.getByLabel('Email:').fill(randomEmail());
    await page.getByLabel('Password:', { exact: true }).fill("123456");
    await page.getByLabel('Confirm password:', { exact: true }).fill('123456');
    await page.getByRole('button', { name: 'Register' }).click();
    await expect(page.getByText('Your registration completed')).toBeVisible();
    await page.getByText("Log out").click();
});

test("Test2: Verify Login success after registration", {tag:['@BVT', '@Smoke', '@Regression']},
     async ({ page }) => {
    await login(page);
    await logout(page);
});

test("Test3: Verify the Categories in home page",{tag:['@BVT', '@Smoke', '@Regression']},
     async ({ page }) => {
    await login(page);
    const categories = await page.getByRole('list').filter({
        has: page.getByRole('link', { name: /Books|Computers|Electronics|Apparel|Digital downloads|Jewelry|Gift Cards/ })
    }).allInnerTexts();
    const result = categories.filter(category => category !== category.toUpperCase());
    console.log(result);
    for (const category of categories) {
        await expect(page.getByText(category)).toBeVisible();
    }
    await logout(page);
});


test("Test4: Verify the community poll",{tag:['@BVT', '@Smoke', '@Regression']},
     async ({ page }) => {
    await login(page);
    const present = await page.getByLabel("Excellent").count();
    if (present > 0) {
        await page.getByLabel("Excellent").click();
        await page.getByRole('button', { name: 'Vote' }).click();
        console.log("Vote submitted successfully");
    }
    else {
        const results = page.locator('.poll-results .answer');
        await expect(results).toHaveCount(4);
        const vote = await results.allInnerTexts();

        console.log(vote);
        for (const poll of vote) {
            await expect(results.filter({ hasText: poll })).toBeVisible();
        }
    }
    await logout(page);
});

test("Test5: Verify the added cart in shopping cart", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
    await login(page);
    await page.getByRole('link', {name: 'Gift Cards', exact: true }).first().click();
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await page.getByLabel("Recipient's Name:").fill('pushpha');
    await page.getByLabel("Recipient's Email:").fill("pushpha338@gmail.com");
    await page.getByLabel("Message:").fill('pushpha the rule');
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await page.getByRole('link', { name: 'Shopping cart', exact: true }).click();
    await expect(page).toHaveURL(/cart/);
    //const giftCard = page.getByAltText('Picture of $5 Virtual Gift Card');
    const giftCard = page.locator('.product-picture').getByAltText('Picture of $5 Virtual Gift Card');

    await expect(giftCard).toBeVisible({ timeout: 15000 });
    console.log('Gift card count:', await giftCard.count());
    /* console.log(
  'Image details:',
  await giftCard.evaluateAll(elements =>
    elements.map(element => ({  
      alt: element.getAttribute('alt'),
      visible: !!(element as HTMLElement).offsetWidth,
      parent: element.parentElement?.className
    }))
  )
); */

    //await expect(page.getByAltText('Picture of $5 Virtual Gift Card').last()).toBeVisible();
    await logout(page);
});

test("Test6: Verify Newsletter subscription", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
    await login(page);
    await page.locator("#newsletter-email").fill("pushpha338@gmail.com");
    await page.getByRole("button",{name: 'Subscribe'}).click();
    await expect(page.getByText("Thank you for signing up! A verification email has been sent. We appreciate your interest."));
    await logout(page);
});

test("Test7: Verify update shopping cart", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
    await login(page);
    await page.getByRole('link', {name: 'Gift Cards', exact: true }).first().click();
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await page.getByLabel("Recipient's Name:").fill('pushpha');
    await page.getByLabel("Recipient's Email:").fill("pushpha338@gmail.com");
    await page.getByLabel("Message:").fill('pushpha the rule');
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await page.getByRole('link', { name: 'Shopping cart', exact: true }).click();
   // await expect(page.getByAltText('Picture of $5 Virtual Gift Card').last()).toBeVisible();
    const giftCard = page.locator('.product-picture').getByAltText('Picture of $5 Virtual Gift Card');

    await expect(giftCard).toBeVisible({ timeout: 15000 });
    await page.getByRole("button", {name: 'Update shopping cart'}).click();
    const qty = await page.locator('.qty-input').first().inputValue();
    console.log(qty);
    let ran_qty = qty +1;
    await page.locator('.qty-input').first().fill(ran_qty);
    console.log(ran_qty);
    await expect(page.locator('.qty-input').first()).toHaveValue(ran_qty);
    await logout(page);
});

test("Test8: Verify Continue shopping cart", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
    await login(page);
    await page.getByRole('link', {name: 'Gift Cards', exact: true }).first().click();
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await page.getByLabel("Recipient's Name:").fill('pushpha');
    await page.getByLabel("Recipient's Email:").fill("pushpha338@gmail.com");
    await page.getByLabel("Message:").fill('pushpha the rule');
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await page.getByRole('link', { name: 'Shopping cart', exact: true }).click();
   // await expect(page.getByAltText('Picture of $5 Virtual Gift Card').last()).toBeVisible();
    const giftCard = page.locator('.product-picture').getByAltText('Picture of $5 Virtual Gift Card');

    await expect(giftCard).toBeVisible({ timeout: 15000 });
    await page.getByRole('button', {name: 'Continue shopping', exact: true}).click();
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await page.getByLabel("Recipient's Name:").fill('pushpha');
    await page.getByLabel("Recipient's Email:").fill("pushpha338@gmail.com");
    await page.getByLabel("Message:").fill('pushpha the rule');
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await expect(page.getByAltText('Picture of $5 Virtual Gift Card').last()).toBeVisible();
     await logout(page);
});

test("Test9: Verify Estimate shopping", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
    await login(page);
    await page.getByRole('link', {name:'Books'}).first().click();
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await expect(page.locator('.bar-notification')).toContainText('The product has been added');
    await page.getByRole('link', { name: 'Shopping cart', exact: true }).click();
    await page.getByLabel("Country:").selectOption("India");
    await page.getByRole('button', {name:'Estimate shipping'}).click();
    const expectedOptions = [
    'Ground (0.00)',
    'Next Day Air (0.00)',
    '2nd Day Air (0.00)',
    'In-Store Pickup (0.00)'
    ];
    await expect(page.locator('.option-name')).toHaveText(expectedOptions);
    await logout(page);
});

test("Test10:Verify shopping cart order successfully placed", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
    await login(page);
    await page.getByRole('link', {name:'Books'}).first().click();
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await expect(page.locator('.bar-notification')).toContainText('The product has been added');
    await page.getByRole('link', { name: 'Shopping cart', exact: true }).click();
    await page.locator("#termsofservice").check();
    await page.getByRole('button', {name:'checkout'}).click();
    await page.locator('#billing-address-select').selectOption('New Address');
    await page.getByLabel("Country:").selectOption("India");
    await page.getByLabel("City:").fill("ongole");
    await page.getByLabel("Address 1:").fill("ongole");
    await page.getByLabel("Zip / postal code:").fill(randomZipcode());
    await page.getByLabel("Phone number:").fill("9856895689");
    await page.getByRole('button', {name: 'Continue'}).click();
    await page.locator('#shipping-buttons-container .new-address-next-step-button').click();
    await page.locator('#shipping-method-buttons-container .shipping-method-next-step-button').click();
    await page.locator('#payment-method-buttons-container .payment-method-next-step-button').click();
    await page.locator('#payment-info-buttons-container .payment-info-next-step-button').click();
    await page.locator('#confirm-order-buttons-container .confirm-order-next-step-button').click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await logout(page);
});

test("Test11: Verify pdf invoice Order information", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
    await login(page);
    await page.getByRole('link', {name:'Books'}).first().click();
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await expect(page.locator('.bar-notification')).toContainText('The product has been added');
    await page.getByRole('link', { name: 'Shopping cart', exact: true }).click();
    await page.locator("#termsofservice").check();
    await page.getByRole('button', {name:'checkout'}).click();
    await page.locator('#billing-address-select').selectOption('New Address');
    await page.getByLabel("Country:").selectOption("India");
    await page.getByLabel("City:").fill("ongole");
    await page.getByLabel("Address 1:").fill("ongole");
    await page.getByLabel("Zip / postal code:").fill(randomZipcode());
    await page.getByLabel("Phone number:").fill("9856895689");
    await page.getByRole('button', {name: 'Continue'}).click();
    await page.locator('#shipping-buttons-container .new-address-next-step-button').click();
    await page.locator('#shipping-method-buttons-container .shipping-method-next-step-button').click();
    await page.locator('#payment-method-buttons-container .payment-method-next-step-button').click();
    await page.locator('#payment-info-buttons-container .payment-info-next-step-button').click();
    await page.locator('#confirm-order-buttons-container .confirm-order-next-step-button').click();
    await page.getByText("Click here for order details.").click();
    const downloadPromise = page.waitForEvent('download');
    await page.getByText('PDF Invoice').click();
    const download = await downloadPromise;
    await download.saveAs('C:/Test/reports/DemoWebShoporder.pdf');
    await logout(page);
});

test("Test12: Verify print Order information", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
    await login(page);
    await page.getByRole('link', {name:'Books'}).first().click();
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await expect(page.locator('.bar-notification')).toContainText('The product has been added');
    await page.getByRole('link', { name: 'Shopping cart', exact: true }).click();
    await page.locator("#termsofservice").check();
    await page.getByRole('button', {name:'checkout'}).click();
    await page.locator('#billing-address-select').selectOption('New Address');
    await page.getByLabel("Country:").selectOption("India");
    await page.getByLabel("City:").fill("ongole");
    await page.getByLabel("Address 1:").fill("ongole");
    await page.getByLabel("Zip / postal code:").fill(randomZipcode());
    await page.getByLabel("Phone number:").fill("9856895689");
    await page.getByRole('button', {name: 'Continue'}).click();
    await page.locator('#shipping-buttons-container .new-address-next-step-button').click();
    await page.locator('#shipping-method-buttons-container .shipping-method-next-step-button').click();
    await page.locator('#payment-method-buttons-container .payment-method-next-step-button').click();
    await page.locator('#payment-info-buttons-container .payment-info-next-step-button').click();
    await page.locator('#confirm-order-buttons-container .confirm-order-next-step-button').click();
    await page.getByText("Click here for order details.").click();
    await page.getByText('Print').click();
    await page.pdf({
        path: 'C:/Test/reports/DemoWebShopOrderprint.pdf',
        format: 'A4',
        printBackground: true
    });
    
});

test("Test13: Verify Re Order", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
    await page.waitForLoadState('domcontentloaded');
    await login(page);
    await page.getByRole('link', {name:'Books'}).first().click();
    await page.getByRole('button', {name: 'Add to cart'}).first().click();
    await expect(page.locator('.bar-notification')).toContainText('The product has been added');
    await page.getByRole('link', { name: 'Shopping cart', exact: true }).click();
    await page.locator("#termsofservice").check();
    await page.getByRole('button', {name:'checkout'}).click();
    await page.locator('#billing-address-select').selectOption('New Address');
    await page.getByLabel("Country:").selectOption("India");
    await page.getByLabel("City:").fill("ongole");
    await page.getByLabel("Address 1:").fill("ongole");
    await page.getByLabel("Zip / postal code:").fill(randomZipcode());
    await page.getByLabel("Phone number:").fill("9856895689");
    await page.getByRole('button', {name: 'Continue'}).click();
    await page.locator('#shipping-buttons-container .new-address-next-step-button').click();
    await page.locator('#shipping-method-buttons-container .shipping-method-next-step-button').click();
    await page.locator('#payment-method-buttons-container .payment-method-next-step-button').click();
    await page.locator('#payment-info-buttons-container .payment-info-next-step-button').click();
    await page.locator('#confirm-order-buttons-container .confirm-order-next-step-button').click();
    await page.getByText("Click here for order details.").click();
    await page.getByRole('button', {name: 'Re-order'}).click();
    await page.locator("#termsofservice").check();
    await page.getByRole('button', {name:'checkout'}).click();
    await page.locator('#billing-address-select').selectOption('New Address');
    await page.getByLabel("Country:").selectOption("India");
    await page.getByLabel("City:").fill("ongole");
    await page.getByLabel("Address 1:").fill("ongole");
    await page.getByLabel("Zip / postal code:").fill(randomZipcode());
    await page.getByLabel("Phone number:").fill("9856895689");
    await page.getByRole('button', {name: 'Continue'}).click();
    await page.locator('#shipping-buttons-container .new-address-next-step-button').click();
    await page.locator('#shipping-method-buttons-container .shipping-method-next-step-button').click();
    await page.locator('#payment-method-buttons-container .payment-method-next-step-button').click();
    await page.locator('#payment-info-buttons-container .payment-info-next-step-button').click();
    await page.locator('#confirm-order-buttons-container .confirm-order-next-step-button').click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await logout(page);
});

test("Test14: Verify Change Password", {tag:['@BVT', '@Smoke', '@Regression']},
    async ({page})=>{
        await login(page);
        await page.locator('.header-links ul li a.account').click();
        await page.getByRole('link', {name: 'Change password'}).click();
        await page.getByLabel('Old password:').fill('123456');
        await page.getByLabel('New password:').fill('123456');
        await page.getByLabel('Confirm password:').fill('123456');
        await page.getByRole('button', {name: 'Change password'}).click();
    });

