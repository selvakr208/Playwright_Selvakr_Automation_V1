
import {test} from '@playwright/test'


test.describe("Test stuite",()=>{


    test.beforeEach("Load Base URL",async({page})=>{

        await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard');

    })

    test.skip("Date picker learn",async({page})=>{

        await page.getByTitle("Forms").click();
        const sideBar_Element = page.locator("nb-sidebar");
        await page.getByTitle("Forms").click();
        await sideBar_Element.getByTitle('Datepicker').click();

        const datePickerTitle =  page.locator('nb-card nb-card-body');
        await datePickerTitle.getByPlaceholder('Form Picker').click();
        


        const calendarMonth =  page.locator('nb-calendar-view-mode');
        
       let SelectedText  =  await calendarMonth.locator('button').textContent()
        console.log("The text is "+(SelectedText))

            let splittedString = SelectedText?.split(' ');

            let selectedYear = Number(splittedString?.[1]);


        if(selectedYear!=2026){

            if(selectedYear<2026){

            }
            else if(selectedYear>2026){

            }
        }

        await page.waitForTimeout(3000)


    })

    test("Learn Sliders",async({page})=>{

        await page.getByTitle('IoT Dashboard').click();
        const circleElement =  page.locator('.content ngx-temperature-dragger circle').first();

      /*   await circleElement.evaluate(element=>{
            element.setAttribute('cx','232.58')
            element.setAttribute('cy','232.58')
        })

        circleElement.click(); */
        const sliderBox = page.locator('.content ngx-temperature-dragger').first();
        await sliderBox.scrollIntoViewIfNeeded();
        const box = await sliderBox.boundingBox();

        const x = box?.x+ box?.width/2
        const y = box?.y+box?.height/2

        await page.mouse.move(x,y);
        await page.mouse.down();
        await page.mouse.move(x+100,y);
        await page.mouse.move(x+100, y+100);
        await page.mouse.up();


    })



})