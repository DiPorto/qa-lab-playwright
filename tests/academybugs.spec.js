const { test, expect } = require('@playwright/test');

test.describe('Фінальний набір тестів для AcademyBugs.com', () => {

    //УСПІШНИЙ ПЕРЕХІД НА СТОРІНКУ ТОВАРУ
    test('Перевірка успішного переходу на сторінку товару', async ({ page }) => {
        await page.goto('https://academybugs.com/find-bugs/');

        await page.getByRole('link', { name: 'DNK Yellow Shoes' }).first().click();

        const pageTitle = page.locator('h1').first();
        await expect(pageTitle).toHaveText('DNK Yellow Shoes');
    });

    //ДОДАВАННЯ ТОВАРУ В КОШИК
    test('Перевірка додавання товару в кошик', async ({ page }) => {

        await page.goto('https://academybugs.com/store/blue-tshirt/');

        await page.getByRole('button', { name: 'ADD TO CART' }).click();


        await expect(page).toHaveURL(/.*my-cart/);

        await expect(page.locator('body')).toContainText('Blue Tshirt');
    });


});
