
using System;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using Microsoft.Playwright;
using Microsoft.Playwright.NUnit;
using NUnit.Framework;

namespace PlaywrightNet.Tests;

[TestFixture]
public class HomePageTests : PageTest
{
    private const string BaseUrl = "https://demowebshop.tricentis.com/";
    private const string Email = "pushpha338@gmail.com";
    private const string Password = "123456";

    // Random test data
    private static string RandomZipcode()
        => Random.Shared.Next(10000, 100000).ToString();

    private static string RandomEmail()
        => $"pushpha{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}@gmail.com";

    // Login method
    private async Task LoginAsync()
    {
        await Page.GotoAsync(BaseUrl);
        await Page.GetByText("Log in").ClickAsync();
        await Page.GetByLabel("Email:").FillAsync(Email);
        await Page.GetByLabel("Password:",
            new() { Exact = true }).FillAsync(Password);

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Log in" }).ClickAsync();
    }

    // Logout method
    private async Task LogoutAsync()
    {
        await Page.GetByText("Log out").ClickAsync();
    }

    // Add gift card
    private async Task AddGiftCardToCartAsync()
    {
        await Page.GetByRole(AriaRole.Link,
            new() { Name = "Gift Cards", Exact = true })
            .First.ClickAsync();

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Add to cart" }).First.ClickAsync();

        await Page.GetByLabel("Recipient's Name:")
            .FillAsync("pushpha");

        await Page.GetByLabel("Recipient's Email:")
            .FillAsync(Email);

        await Page.GetByLabel("Message:")
            .FillAsync("pushpha the rule");

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Add to cart" }).First.ClickAsync();
    }

    // Add book to cart
    private async Task AddBookToCartAsync()
    {
        await Page.GetByRole(AriaRole.Link,
            new() { Name = "Books" }).First.ClickAsync();

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Add to cart" }).First.ClickAsync();

        await Expect(Page.Locator(".bar-notification"))
            .ToContainTextAsync("The product has been added");
    }

    // Checkout workflow
    private async Task CompleteCheckoutAsync()
    {
        await Page.Locator("#billing-address-select")
            .SelectOptionAsync("New Address");

        await Page.GetByLabel("Country:")
            .SelectOptionAsync(new SelectOptionValue { Label = "India" });

        await Page.GetByLabel("City:").FillAsync("ongole");
        await Page.GetByLabel("Address 1:").FillAsync("ongole");

        await Page.GetByLabel("Zip / postal code:")
            .FillAsync(RandomZipcode());

        await Page.GetByLabel("Phone number:")
            .FillAsync("9856895689");

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Continue" }).ClickAsync();

        await Page.Locator(
            "#shipping-buttons-container .new-address-next-step-button")
            .ClickAsync();

        await Page.Locator(
            "#shipping-method-buttons-container .shipping-method-next-step-button")
            .ClickAsync();

        await Page.Locator(
            "#payment-method-buttons-container .payment-method-next-step-button")
            .ClickAsync();

        await Page.Locator(
            "#payment-info-buttons-container .payment-info-next-step-button")
            .ClickAsync();

        await Page.Locator(
            "#confirm-order-buttons-container .confirm-order-next-step-button")
            .ClickAsync();
    }

    private async Task StartCheckoutFromCartAsync()
    {
        await Page.GetByRole(AriaRole.Link,
            new() { Name = "Shopping cart", Exact = true }).ClickAsync();

        await Page.Locator("#termsofservice").CheckAsync();

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "checkout" }).ClickAsync();

        await CompleteCheckoutAsync();
    }

    // TEST 1
    [Test]
    [Category("BVT")]
    public async Task Test1_RegistrationSuccessMessage()
    {
        await Page.GotoAsync(BaseUrl);

        await Page.GetByText("Register").ClickAsync();
        await Page.GetByText("Male",
            new() { Exact = true }).ClickAsync();

        await Page.GetByLabel("First name:").FillAsync("pushpha");
        await Page.GetByLabel("Last name:").FillAsync("raj");
        await Page.GetByLabel("Email:").FillAsync(RandomEmail());

        await Page.GetByLabel("Password:",
            new() { Exact = true }).FillAsync(Password);

        await Page.GetByLabel("Confirm password:",
            new() { Exact = true }).FillAsync(Password);

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Register" }).ClickAsync();

        await Expect(Page.GetByText(
            "Your registration completed")).ToBeVisibleAsync();

        await LogoutAsync();
    }

    // TEST 2
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test2_VerifyLoginSuccessAfterRegistration()
    {
        await LoginAsync();
        await LogoutAsync();
    }

    // TEST 3
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test3_VerifyCategoriesOnHomePage()
    {
        await LoginAsync();

        var categories = await Page.GetByRole(AriaRole.List)
            .Filter(new()
            {
                Has = Page.GetByRole(AriaRole.Link,
                    new()
                    {
                        NameRegex = new Regex(
                            "Books|Computers|Electronics|Apparel|Digital downloads|Jewelry|Gift Cards")
                    })
            })
            .AllInnerTextsAsync();

        var result = categories
            .Where(category =>
                category != category.ToUpperInvariant())
            .ToArray();

        TestContext.WriteLine(string.Join(
            Environment.NewLine, result));

        foreach (var category in result)
        {
            await Expect(Page.GetByText(category))
                .ToBeVisibleAsync();
        }

        await LogoutAsync();
    }

    // TEST 4
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test4_VerifyCommunityPoll()
    {
        await LoginAsync();

        var present = await Page.GetByLabel("Excellent")
            .CountAsync();

        if (present > 0)
        {
            await Page.GetByLabel("Excellent").ClickAsync();

            await Page.GetByRole(AriaRole.Button,
                new() { Name = "Vote" }).ClickAsync();

            TestContext.WriteLine(
                "Vote submitted successfully");
        }
        else
        {
            var results = Page.Locator(
                ".poll-results .answer");

            await Expect(results).ToHaveCountAsync(4);

            var votes = await results.AllInnerTextsAsync();

            TestContext.WriteLine(string.Join(
                Environment.NewLine, votes));

            foreach (var poll in votes)
            {
                await Expect(results.Filter(
                    new() { HasText = poll }))
                    .ToBeVisibleAsync();
            }
        }

        await LogoutAsync();
    }

    // TEST 5
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]

public async Task Test5_VerifyAddGiftCardToCartAsync()
{
    await Page.GotoAsync(
        "https://demowebshop.tricentis.com/5-virtual-gift-card");

    await Page.GetByLabel("Recipient's Name:")
        .FillAsync("pushpha");

    await Page.GetByLabel("Recipient's Email:")
        .FillAsync("pushpha338@gmail.com");

    await Page.GetByLabel("Your Name:")
        .FillAsync("pushpha raj");

    await Page.GetByLabel("Your Email:")
        .FillAsync("pushpha338@gmail.com");

    await Page.GetByLabel("Message:")
        .FillAsync("pushpha the rule");

    await Page.GetByLabel("Qty:").FillAsync("1");

    var addToCart = Page.Locator(".product-essential")
        .GetByRole(AriaRole.Button,
            new() { Name = "Add to cart" });

    await addToCart.ClickAsync();

    await Expect(Page.Locator(".bar-notification"))
        .ToContainTextAsync(
            "The product has been added to your shopping cart",
            new() { Timeout = 15000 });
}


    // TEST 6
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test6_VerifyNewsletterSubscription()
    {
        await LoginAsync();

        await Page.Locator("#newsletter-email")
            .FillAsync(Email);

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Subscribe" }).ClickAsync();

        await Expect(Page.GetByText(
            "Thank you for signing up! A verification email has been sent. We appreciate your interest."))
            .ToBeVisibleAsync();

        await LogoutAsync();
    }

    // TEST 7
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test7_VerifyUpdateShoppingCart()
    {
        await LoginAsync();

        await AddGiftCardToCartAsync();

        await Page.GetByRole(AriaRole.Link,
            new() { Name = "Shopping cart", Exact = true })
            .ClickAsync();

        var giftCard = Page.Locator(".product-picture")
            .GetByAltText("Picture of $5 Virtual Gift Card");

        await Expect(giftCard).ToBeVisibleAsync(
            new() { Timeout = 15000 });

        var quantityInput = Page.Locator(".qty-input").First;

        var quantity = int.Parse(
            await quantityInput.InputValueAsync());

        var updatedQuantity = (quantity + 1).ToString();

        await quantityInput.FillAsync(updatedQuantity);

        await Expect(quantityInput)
            .ToHaveValueAsync(updatedQuantity);

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Update shopping cart" })
            .ClickAsync();

        await LogoutAsync();
    }

    // TEST 8
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test8_VerifyContinueShopping()
    {
        await LoginAsync();

        await AddGiftCardToCartAsync();

        await Page.GetByRole(AriaRole.Link,
            new() { Name = "Shopping cart", Exact = true })
            .ClickAsync();

        var giftCard = Page.Locator(".product-picture")
            .GetByAltText("Picture of $5 Virtual Gift Card");

        await Expect(giftCard).ToBeVisibleAsync(
            new() { Timeout = 15000 });

        await Page.GetByRole(AriaRole.Button,
            new()
            {
                Name = "Continue shopping",
                Exact = true
            }).ClickAsync();

        await AddGiftCardToCartAsync();

        await Expect(Page.GetByAltText(
            "Picture of $5 Virtual Gift Card").Last)
            .ToBeVisibleAsync();

        await LogoutAsync();
    }

    // TEST 9
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test9_VerifyEstimateShopping()
    {
        await LoginAsync();

        await AddBookToCartAsync();

        await Page.GetByRole(AriaRole.Link,
            new() { Name = "Shopping cart", Exact = true })
            .ClickAsync();

        await Page.GetByLabel("Country:")
            .SelectOptionAsync(
                new SelectOptionValue { Label = "India" });

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Estimate shipping" }).ClickAsync();

        string[] expectedOptions =
        {
            "Ground (0.00)",
            "Next Day Air (0.00)",
            "2nd Day Air (0.00)",
            "In-Store Pickup (0.00)"
        };

        await Expect(Page.Locator(".option-name"))
            .ToHaveTextAsync(expectedOptions);

        await LogoutAsync();
    }

    // TEST 10
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test10_VerifyShoppingCartOrderSuccessfullyPlaced()
    {
        await LoginAsync();

        await AddBookToCartAsync();
        await StartCheckoutFromCartAsync();

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Continue" }).ClickAsync();

        await LogoutAsync();
    }

    // TEST 11
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test11_VerifyPdfInvoiceOrderInformation()
    {
        await LoginAsync();

        await AddBookToCartAsync();
        await StartCheckoutFromCartAsync();

        await Page.GetByText(
            "Click here for order details.").ClickAsync();

        Directory.CreateDirectory(@"C:\Test\reports");

        var download = await Page.RunAndWaitForDownloadAsync(
            async () =>
            {
                await Page.GetByText("PDF Invoice").ClickAsync();
            });

        await download.SaveAsAsync(
            @"C:\Test\reports\DemoWebShoporder.pdf");

        await LogoutAsync();
    }

    // TEST 12
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test12_VerifyPrintOrderInformation()
    {
        await LoginAsync();

        await AddBookToCartAsync();
        await StartCheckoutFromCartAsync();

        await Page.GetByText(
            "Click here for order details.").ClickAsync();

        await Page.GetByText("Print").ClickAsync();

        Directory.CreateDirectory(@"C:\Test\reports");

        await Page.PdfAsync(new()
        {
            Path = @"C:\Test\reports\DemoWebShopOrderprint.pdf",
            Format = "A4",
            PrintBackground = true
        });
    }

    // TEST 13
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test13_VerifyReOrder()
    {
        await Page.WaitForLoadStateAsync(
            LoadState.DOMContentLoaded);

        await LoginAsync();

        await AddBookToCartAsync();
        await StartCheckoutFromCartAsync();

        await Page.GetByText(
            "Click here for order details.").ClickAsync();

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Re-order" }).ClickAsync();

        await Page.Locator("#termsofservice").CheckAsync();

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "checkout" }).ClickAsync();

        await CompleteCheckoutAsync();

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Continue" }).ClickAsync();

        await LogoutAsync();
    }

    // TEST 14
    [Test]
    [Category("BVT")]
    [Category("Smoke")]
    [Category("Regression")]
    public async Task Test14_VerifyChangePassword()
    {
        await LoginAsync();

        await Page.Locator(
            ".header-links ul li a.account").ClickAsync();

        await Page.GetByRole(AriaRole.Link,
            new() { Name = "Change password" }).ClickAsync();

        await Page.GetByLabel("Old password:")
            .FillAsync(Password);

        await Page.GetByLabel("New password:")
            .FillAsync(Password);

        await Page.GetByLabel("Confirm password:")
            .FillAsync(Password);

        await Page.GetByRole(AriaRole.Button,
            new() { Name = "Change password" }).ClickAsync();
    }
}
