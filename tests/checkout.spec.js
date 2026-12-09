// Testes da finalização da compra (checkout).
const { test, expect } = require('@playwright/test');
const { fazerLogin } = require('./helpers');

// Antes de cada teste: login, um produto no carrinho e início do checkout
test.beforeEach(async ({ page }) => {
  await fazerLogin(page);
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
});

test.describe('Checkout', () => {
  test('finaliza uma compra do começo ao fim', async ({ page }) => {
    // Passo 1: dados de entrega (fictícios)
    await page.getByTestId('firstName').fill('Maria');
    await page.getByTestId('lastName').fill('Silva');
    await page.getByTestId('postalCode').fill('88000-000');
    await page.getByTestId('continue').click();

    // Passo 2: resumo do pedido
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
    await expect(page.getByTestId('subtotal-label')).toContainText('$29.99');

    // Passo 3: confirmação
    await page.getByTestId('finish').click();
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  });

  test('exige o primeiro nome', async ({ page }) => {
    await page.getByTestId('continue').click();

    await expect(page.getByTestId('error')).toContainText('First Name is required');
  });

  test('exige o CEP', async ({ page }) => {
    await page.getByTestId('firstName').fill('Maria');
    await page.getByTestId('lastName').fill('Silva');
    await page.getByTestId('continue').click();

    await expect(page.getByTestId('error')).toContainText('Postal Code is required');
  });

  test('cancela e volta para o carrinho', async ({ page }) => {
    await page.getByTestId('cancel').click();

    await expect(page).toHaveURL(/cart\.html/);
  });
});
