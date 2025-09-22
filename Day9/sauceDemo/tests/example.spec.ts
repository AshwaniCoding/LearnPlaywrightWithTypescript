import {test, expect} from "@playwright/test"

test.describe("Sauce demo",()=>{

    test("End to end scenario", async ({page})=>{

        const product:string = "Sauce Labs Backpack";
        await page.setViewportSize({ width: 1920, height: 1080 })

        await page.goto("https://www.saucedemo.com/");
        await expect(page).toHaveTitle("Swag Labs");
        await expect(page).toHaveURL(/saucedemo.com/);
        
        
        await page.getByPlaceholder("Username").fill("standard_user");
        await page.getByPlaceholder("Password").fill("secret_sauce");
        
        await page.locator("#login-button").click();
        
        await expect(page).toHaveURL(/inventory/);

        // await page.pause()

        const items = await page.locator(".inventory_item").all();
        
        for(let item of items){
            const productName = await item.locator(".inventory_item_name").textContent();
            if(productName === product){
                await item.locator("button.btn_inventory").click();
                break;
            }
        }
        
        // await page.locator("#add-to-cart-sauce-labs-backpack").click();
        await page.locator(".shopping_cart_link").click();

        await expect(page).toHaveURL(/cart/);
        
        await page.locator("#checkout").click();
        
        await expect(page).toHaveURL(/checkout-step-one/);
        await page.getByPlaceholder("First Name").fill("Diwakar");
        await page.getByPlaceholder("Last Name").fill("Baskar");
        await page.getByPlaceholder("Zip/Postal Code").fill("695583");
        
        await page.locator("#continue").click();
        await expect(page).toHaveURL(/checkout-step-two/);

        const price = await page.locator(".summary_total_label").textContent();
        console.log(price)
        
        await page.locator("#finish").click();
        
        await expect(page).toHaveURL(/checkout-complete/);
        // const res = await page.locator("h2.complete-header").textContent();
        const res = await page.locator("h2.complete-header").textContent();
        console.log(res);

        await page.screenshot({path: 'screenshots/fail.png'})



    })

    test("Change the tab",async ({page, context})=>{

        await page.goto("");

        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            page.locator("#newTab").click()
        ])

        await newPage.waitForLoadState()



    })

    test('Isolated test case',async ({browser})=>{

        const context1 = await browser.newContext();
        const page1 = await context1.newPage();
        
        await page1.goto("")
        
        const context2 = await browser.newContext();
        const page2 = await context2.newPage();
        
        await page2.goto("")

    })

})