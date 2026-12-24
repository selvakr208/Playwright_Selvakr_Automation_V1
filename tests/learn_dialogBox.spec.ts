
import { test, expect } from "@playwright/test"

test.describe("test suite for dialogBox", () => {

    test.beforeEach("Load Base URL", async ({ page }) => {
        await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard")
    })

    test.skip("handle dialog box", ({ page }) => {

    })

    test.skip("Input fields", async ({ page }) => {
        await page.getByTitle("Forms").click();
        await page.getByTitle("Form Layouts").click();
        const nb_cardLocator = page.locator("nb-card", { hasText: "Using the Grid" });
        await nb_cardLocator.getByRole('textbox', { name: "Email" }).fill('test123@sdgg.com');
        await nb_cardLocator.getByLabel("Password").pressSequentially("Password123", { delay: 100 });
        const retrievedValues = await nb_cardLocator.getByRole('textbox', { name: "Email" }).inputValue();
        console.log(retrievedValues);

        expect(await nb_cardLocator.getByRole('textbox', { name: "Email" }).inputValue()).toEqual("test123@sdgg.com")
    });

    test.skip("CheckBox and RadioButton", async ({ page }) => {

        await page.getByTitle("Forms").click();
        await page.getByTitle("Form Layouts").click();
        const nb_cardLocator = page.locator("nb-card", { hasText: "Using the Grid" });
        await nb_cardLocator.getByRole('textbox', { name: "Email" }).fill('test123@sdgg.com');
        await nb_cardLocator.getByLabel("Password").pressSequentially("Password123", { delay: 100 });
        const nb_radioGroup = page.getByText("Using the Grid").locator('..')
            .filter({ has: page.locator('nb-radio-group') });
        await nb_radioGroup.locator(":text-is('Option 2')").check();
        await page.getByText("Using the Grid").locator('..')
            .filter({ has: page.locator('nb-radio-group') })
            .locator(':text-is("Option 1")').check({ force: true });


    });

    test.skip("Handling dialog box", async ({ page }) => {

        //  test.setTimeout(10000)

        await page.getByTitle("Forms").click();
        const sideBar_Element = page.locator("nb-sidebar");
        await sideBar_Element.getByTitle("Tables & Data").click();
        await sideBar_Element.getByText('Smart Table').click();
        await page.waitForLoadState();


        const ngx_tables = page.locator("ngx-tables").locator('ngx-smart-table');
        await ngx_tables.click();

        page.on('dialog', dialog => {

            const dialogMessage = dialog.message();
            console.log(dialogMessage);
            console.log(dialog.defaultValue());
            dialog.accept();
        })
        const deleteRow = ngx_tables.locator('tr', { hasText: 'mdo@gmail.com' });
        await deleteRow.locator('.nb-trash').click();


        //   await deleteBtn.click()
        await page.waitForTimeout(1000);

    });


    test.skip("toolTip", async ({ page }) => {

        await page.getByTitle("Forms").click();
        const sideBar_Element = page.locator("nb-sidebar");
        await sideBar_Element.getByTitle('Modal & Overlays').click();
        await page.getByTitle('Tooltip').click();

        const nb_card =  page.locator('div').filter({has:page.getByText('Tooltip With Icon')});
         await nb_card.getByText('Show Tooltip').first().hover();

         const tooltip_element = page.locator('nb-tooltip',{hasText:'This is a tooltip'});

        const testis =  await tooltip_element.textContent();
        console.log(testis);
        await page.waitForTimeout(2000);


    });

    test("DropDown Learn",async({page})=>{

        await page.getByTitle("Forms").click();
        const sideBar_Element = page.locator("nb-sidebar");
        await sideBar_Element.getByTitle('Modal & Overlays').click();
        await page.getByTitle('Toastr').click();


        await page.locator('ngx-toastr').locator('nb-select').getByRole("button").first().click();
        
        await page.locator('nb-option-list').locator('nb-option', {hasText:'top-end'}).click();




        const parentElem =  page.locator('.form-group',{hasText:'Toast type:'});
        parentElem.locator('select').selectOption('warning');
        
        await page.waitForTimeout(2000);

    });







});