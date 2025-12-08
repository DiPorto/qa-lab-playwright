const { test, expect } = require('@playwright/test');

test.describe('Known bugs on AcademyBugs.com (expected to fail)', () => {

    // BUG: Зміна валюти не оновлює ціну товару (Use Case 03)
    test('UC03 – Currency change should update product price', async ({ page }) => {
        test.fail('Known bug: currency change does not update product price');

        await page.goto('https://academybugs.com/store/blue-tshirt/');


        const beforeText = await page.locator('body').innerText();


        const currencySelect = page.locator('select#ec_currency_conversion');
        await currencySelect.selectOption({ label: 'EUR' }); // или 'EUR', если value="EUR"


        await page.waitForTimeout(1000);


        const afterText = await page.locator('body').innerText();

        await expect(afterText).not.toBe(beforeText);
    });




    // BUG: Кнопка Twitter відкриває сторінку з помилкою (Use Case 04)
    test('UC04 – Twitter share should open Twitter compose page', async ({ page }) => {

        test.fail('Known bug: Twitter share opens error page instead of compose');


        await page.goto('https://academybugs.com/find-bugs/');


        await page.getByRole('link', { name: 'DNK Yellow Shoes' }).first().click();


        const [twitterPage] = await Promise.all([
            page.waitForEvent('popup'),
            page.getByRole('link', { name: /twitter/i }).click(),
        ]);

        await twitterPage.waitForLoadState('load');

        await expect(twitterPage).toHaveURL(/twitter\.com/);
        await expect(twitterPage.locator('body')).toContainText(/Tweet/i);
    });

});
