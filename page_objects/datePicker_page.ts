import { Locator, Page } from '@playwright/test'
import {HelperBase} from '../page_objects/helper_Base'

export class DatePickerPage extends HelperBase {

    //readonly page: Page
    datePickerTitle:Locator;
    formPicker: Locator;

    constructor(page: Page) {
        super(page)
      //  this.page = page;
        this.datePickerTitle = this.page.locator('nb-card nb-card-body');
        this.formPicker = this.datePickerTitle.getByPlaceholder('Form Picker');

    }

    async selectDate_From_DatePicker() {


       // const datePickerTitle = this.page.locator('nb-card nb-card-body');
        await this.formPicker.click();

        const calendarMonth = this.page.locator('nb-calendar-view-mode');

        let SelectedText = await calendarMonth.locator('button').textContent()
        console.log("The text is " + (SelectedText))

        let splittedString = SelectedText?.split(' ');

        let selectedYear = Number(splittedString?.[1]);


        if (selectedYear != 2026) {

            if (selectedYear < 2026) {

            }
            else if (selectedYear > 2026) {

            }
        }
    }



}