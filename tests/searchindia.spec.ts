import {test} from '@playwright/test'
test('Suggestion',async({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.getByPlaceholder('Search Amazon.in').fill('Shoes')
    await page.waitForTimeout(3000)
    const search= await page.locator('.s-suggestion-container').all()
    await page.waitForTimeout(3000)
     for(let data of search){
        await data.click();
        await page.waitForTimeout(3000)
        await page.goBack()
        await page.getByPlaceholder('Search Amazon.in').fill('Shoes')
     }
      
    
})