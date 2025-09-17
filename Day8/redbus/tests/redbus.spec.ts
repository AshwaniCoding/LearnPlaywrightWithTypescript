import {test, expect} from "@playwright/test"

test.describe("Simple RedBus Use Case",()=>{

    test("Get the source and destination",async ({page})=>{

        await page.goto("https://www.redbus.in/")

        const frominput = await page.locator(".label___57eda7").nth(1)
        await expect(frominput).toBeVisible()

    })

})