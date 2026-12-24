

import { expect } from "@playwright/test";
import { faker } from '@faker-js/faker';
import {test} from '../fixture'

test.describe("test suite", () => {

  test.describe.configure({retries:1});

  test.skip("Launch Home Page", async ({ page }, testInfo) => {

    if (testInfo.retry) {
      console.log("Retrying the test as custom...!")
    }

    const customUserName = faker.person.firstName();
    const customEmail = faker.internet.email({ provider: 'test.com' });
    const userNameENV  = process.env.USERNAMEENV;
    const passwordENV = process.env.PASSWORDENV
    console.log(customEmail);
    console.log(userNameENV);
    console.log(passwordENV);

    await page.goto("/");
   // await page.getByTitle("Forms").screenshot()
    await page.getByTitle("Forms").click();
    await page.getByTitle("Form Layouts").click();
    await page.getByLabel("Email").first().fill(customEmail);


    const retrievedText = await page.getByLabel('Email').first().inputValue()
    expect(retrievedText).toEqual(customEmail)
    await page.waitForTimeout(300);

  });

  test("test the fixtures", async ({page,WorkerCustomFixture})=>{

      console.log(WorkerCustomFixture);

  })

})

