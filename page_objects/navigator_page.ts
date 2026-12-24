
import { Page } from '@playwright/test'

export class NavigationPage {

    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;

    }

    async navigateTo_SmartTable_Page() {

        await this.page.getByTitle("Forms").click();
        const sideBar_Element = this.page.locator("nb-sidebar");
        await sideBar_Element.getByTitle("Tables & Data").click();
        await sideBar_Element.getByText('Smart Table').click();

    }

    async navigateTo_ToolTip_Page() {

        await this.page.getByTitle("Forms").click();
        const sideBar_Element = this.page.locator("nb-sidebar");
        await sideBar_Element.getByTitle('Modal & Overlays').click();
        await this.page.getByTitle('Tooltip').click();

    }

    async navigateTo_Toastr_Page() {

        await this.page.getByTitle("Forms").click();
        const sideBar_Element = this.page.locator("nb-sidebar");
        await sideBar_Element.getByTitle('Modal & Overlays').click();
        await this.page.getByTitle('Toastr').click();
    }

    async navigateTo_FormLayout_Page() {

        await this.page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");
        await this.page.getByTitle("Forms").click();
        await this.page.getByTitle("Form Layouts").click();
        await this.page.getByLabel("Email").first().fill('selvaerr@sdd.com')

    }

    async NavigateTo_DatePicker_Page(){

        await this.page.getByTitle("Forms").click();
        const sideBar_Element = this.page.locator("nb-sidebar");
        await this.page.getByTitle("Forms").click();
        await sideBar_Element.getByTitle('Datepicker').click();
    }
}