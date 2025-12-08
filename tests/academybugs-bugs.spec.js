const { test, expect } = require('@playwright/test');

test.describe('Known bugs on AcademyBugs.com', () => {

    // BUG: Зміна валюти не оновлює ціну товару (Use Case 03)
    test('Currency change should update product price (Use Case 03)', async ({ page }) => {
        // Помечаем тест как ожидаемо падающий, пока баг не исправлен
        test.fail();


        await page.goto('https://academybugs.com/store/blue-tshirt/');


        const priceBefore = await page.locator('body').innerText();


        await page.getByText('EUR').click();


        await page.waitForTimeout(1000);


        const priceAfter = await page.locator('body').innerText();


        await expect(priceAfter).not.toBe(priceBefore);
    });

    // BUG: Кнопка Twitter відкриває сторінку з помилкою (Use Case 04)
    test('Twitter share should open Twitter compose page (Use Case 04)', async ({ page }) => {
        // Ожидаемо падающий тест до исправления бага
        test.fail();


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