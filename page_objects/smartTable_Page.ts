import {Page } from '@playwright/test'


export class SmartTable{

    private readonly page: Page;

    constructor(page:Page){
        this.page = page;
    }

}