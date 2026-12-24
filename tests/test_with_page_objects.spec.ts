import { test, expect } from "@playwright/test";
import { NavigationPage } from '../page_objects/navigator_page'
import { FormLayoutsPage } from '../page_objects/formLayouts_page'
import { DatePickerPage } from '../page_objects/datePicker_page'
import { PageManager} from '../page_objects/pageManager'


test.describe("test suite with page Objects", () => {



    test.beforeEach('Load Base URL', async ({ page }) => {

        await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");
    });

    test('Handle Dialog Box in Smart table page', async ({ page }) => {

        const navigationPageObject = new NavigationPage(page);
        navigationPageObject.navigateTo_SmartTable_Page();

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

    })


    test('Navigate to ToolTip', async ({ page }) => {

        const navigationPageObject = new NavigationPage(page)
        navigationPageObject.navigateTo_ToolTip_Page();

        /*  await page.getByTitle("Forms").click();
         const sideBar_Element = page.locator("nb-sidebar");
         await sideBar_Element.getByTitle('Modal & Overlays').click();
         await page.getByTitle('Tooltip').click(); */

        const nb_card = page.locator('div').filter({ has: page.getByText('Tooltip With Icon') });
        await nb_card.getByText('Show Tooltip').first().hover();

        const tooltip_element = page.locator('nb-tooltip', { hasText: 'This is a tooltip' });

        const testis = await tooltip_element.textContent();
        console.log(testis);
        await page.waitForTimeout(2000);

    })


    test('Navigate to Toastr page', async ({ page }) => {

        const navigationPageObject = new NavigationPage(page)
        navigationPageObject.navigateTo_Toastr_Page();

        await page.locator('ngx-toastr').locator('nb-select').getByRole("button").first().click();

        await page.locator('nb-option-list').locator('nb-option', { hasText: 'top-end' }).click();

        const parentElem = page.locator('.form-group', { hasText: 'Toast type:' });
        parentElem.locator('select').selectOption('warning');

        await page.waitForTimeout(2000);

    })

    test('Navigate to Form Layout Page', async ({ page }) => {

        const pom = new PageManager(page);
        

     //   const navigationPageObject = new NavigationPage(page);
        await pom.navigationPageObject.navigateTo_FormLayout_Page();

     //   const formLayoutsObject = new FormLayoutsPage(page);
        let expectedRetrievedText = await pom.formLayoutsPageObject.enter_FormDetails('selvaerr@sdd.com')

        expect(expectedRetrievedText).toEqual('selvaerr@sdd.com')

    })

    test('Navigate to Date Picker Page', async ({ page }) => {

        const pom = new PageManager(page);

      //  const navigationPageObject = new NavigationPage(page);
        await pom.navigationPageObject.NavigateTo_DatePicker_Page();

     //   const datePickerPageObject = new DatePickerPage(page);
        await pom.datePickerPageObject.selectDate_From_DatePicker();

        await page.waitForTimeout(3000)
    })
});