import { Locator, Page } from '@playwright/test'
import { HelperBase } from '../page_objects/helper_Base'

import { step } from '../helpers/test_Step_Decorators'

export class FormLayoutsPage extends HelperBase {

  //  readonly page: Page;
    emailInputBox: Locator

    constructor(page: Page) {

        super(page)

      //  this.page = page;
        this.emailInputBox = this.page.getByLabel('Email');
    }

    @step
    async enter_FormDetails(emailInput: string) {

        await this.page.getByLabel("Email").first().fill(emailInput);
        let retrievedText = await this.emailInputBox.first().inputValue()
        return retrievedText;

    }
}