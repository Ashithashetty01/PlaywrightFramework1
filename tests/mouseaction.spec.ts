import {test} from '@playwright/test'
test("mouse",async({page})=>
{
    await page.goto("https://www.amazon.com/");
    await page.waitForTimeout(3000)
    await page.mouse.down();
    await page.waitForTimeout(3000)
})