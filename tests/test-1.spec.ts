import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


test('test', async ({ page }) => {

  
  const customUserName =  faker.person.firstName();
  const customEmail = faker.internet.email({provider:'test.com'}) ;
  console.log(customEmail)

  await page.getByRole('button', { name: 'Accept all' }).click();
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright tutorial');
  await page.locator('iframe[name="a-uet31vhrjr98"]').contentFrame().locator('.rc-anchor-center-item').first().click();
});