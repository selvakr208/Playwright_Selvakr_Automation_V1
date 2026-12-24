

import { test, TestInfoError } from "@playwright/test"

test.beforeAll("Hooks- Before All",  () => {

})

test.describe("Suite 1 for timeout", () => {

    test.beforeEach("Load Base URL", async({page},testInfo)=>{
            await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");
          //  testInfo.setTimeout(testInfo.timeout+3000);
        })

    test("Learn Timeout", async({ page } ) => {

      //  test.setTimeout(7000);
        //test.slow();

        const menu_Sidebar = page.locator('nb-sidebar').locator('.menu-items') 
        await menu_Sidebar.locator("li").filter({has:page.locator('[title="Forms"]')}).click({timeout:3000});
        await page.waitForTimeout(2000);
    });

});