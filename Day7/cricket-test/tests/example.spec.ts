import {test, expect} from "@playwright/test"

test.describe("My first test", ()=>{

    test("it should open cricbuzz", async({page})=>{
        let title:string = "Asia Cup 2025 | Live Cricket Score, Schedule, Latest News, Stats & Videos | Cricbuzz.com"
        await page.goto("https://www.cricbuzz.com/")
        await expect(page).toHaveTitle(/Cricbuzz/)
    });
    
    test("it should open playwright", async({page})=>{
        await page.goto("https://playwright.dev/")
        await expect(page).toHaveTitle(/Playwright/)
    });

});