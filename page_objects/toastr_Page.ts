import {Page} from '@playwright/test'


export class Toastr{

    private readonly page:Page;

    constructor(page:Page){
        this.page=page;
    }

}