const { test, expect } = require('@playwright/test');

test.describe('Фінальний набір тестів для AcademyBugs.com', () => {

    // ТЕСТ #1: УСПІШНИЙ ПЕРЕХІД НА СТОРІНКУ ТОВАРУ
    test('Перевірка успішного переходу на сторінку товару', async ({ page }) => {
        // Крок 1: Відкриваємо сторінку зі списком усіх товарів
        await page.goto('https://academybugs.com/find-bugs/');

        // Крок 2: Знаходимо посилання на товар "DNK Yellow Shoes" і клікаємо на ПЕРШЕ з них
        await page.getByRole('link', { name: 'DNK Yellow Shoes' }).first().click();

        // Крок 3: Перевіряємо, що ми опинилися на правильній сторінці.
        const pageTitle = page.locator('h1').first();
        await expect(pageTitle).toHaveText('DNK Yellow Shoes');
    });

    // ТЕСТ #2: ДОДАВАННЯ ТОВАРУ В КОШИК
    test('Перевірка додавання товару в кошик', async ({ page }) => {
        // Крок 1: Відкриваємо сторінку товару "Blue Tshirt"
        await page.goto('https://academybugs.com/store/blue-tshirt/');

        // Крок 2: Натискаємо на кнопку "ADD TO CART".
        await page.getByRole('button', { name: 'ADD TO CART' }).click();

        // Крок 3: Перевіряємо, що нас перекинуло на сторінку кошика.
        await expect(page).toHaveURL(/.*my-cart/);

        // Крок 4: Перевіряємо, що на сторінці кошика є назва товару "Blue Tshirt".
        await expect(page.locator('body')).toContainText('Blue Tshirt');
    });


});
