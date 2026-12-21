import { test } from '@playwright/test';

test('Suggestion', async ({ page }) => {

    await page.goto('https://www.amazon.com/');

    const search = page.locator('//input[@placeholder="Search Amazon"]');

    await search.fill('Shoes');

    await page.waitForTimeout(3000);

    const search1 = page.locator('.s-suggestion-container');
    const count = await search1.count();

    await Promise.all([
        (async () => {
            for (let i = 0; i < count; i++) {
                await Promise.all([
                    page.waitForEvent('load'),
                    search1.nth(i).click()
                ]);
                await page.goBack();
                await search.fill('Shoes')
                await search1.first().waitFor();
            }
        })()
    ]);

});


// import { test } from '@playwright/test';

// test('Suggestion', async ({ page }) => {

//     await page.goto('https://www.amazon.com/');

//     const search = page.locator('//input[@placeholder="Search Amazon"]');

//     await search.fill('Shoes');

//     await page.waitForTimeout(3000);

//     const suggestions = page.locator('.s-suggestion-container');

//     const count = await suggestions.count();

//     for (let i = 0; i < count; i++) {

//         await suggestions.nth(i).click();

//         await page.goBack();

//         await search.fill('Shoes');

//         await page.waitForTimeout(2000);
//     }

// });


































































































// import { test} from '@playwright/test';

// test('Suggestion', async ({ page }) => {

//     await page.goto('https://www.amazon.com/');

//     const searchBox = page.locator('//input[@placeholder="Search Amazon"]');

//     await searchBox.fill('Shoes');

//     const suggestions = page.locator('.s-suggestion-container');

//     await suggestions.first().waitFor();

//     const count = await suggestions.count();

//     console.log("Total Suggestions:", count);

//     for (let i = 0; i < count; i++) {

//         await searchBox.fill('Shoes');

//         await suggestions.nth(i).click();

//         await page.goBack();
//     }
// });

