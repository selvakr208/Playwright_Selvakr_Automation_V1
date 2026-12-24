
import { Page } from '@playwright/test'
import { NavigationPage } from '../page_objects/navigator_page'
import { FormLayoutsPage } from '../page_objects/formLayouts_page'
import { DatePickerPage } from '../page_objects/datePicker_page'

export class PageManager {

 //   private readonly page: Page;
    readonly datePickerPageObject: DatePickerPage;
    readonly navigationPageObject: NavigationPage;
    readonly formLayoutsPageObject: FormLayoutsPage;

    constructor(page: Page) {
     //   this.page = page;
        this.navigationPageObject = new NavigationPage(page);
        this.formLayoutsPageObject = new FormLayoutsPage(page);
        this.datePickerPageObject = new DatePickerPage(page)
    }


}