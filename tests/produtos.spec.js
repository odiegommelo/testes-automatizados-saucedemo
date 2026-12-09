// Testes da página de produtos e do carrinho.
const { test, expect } = require('@playwright/test');
const { fazerLogin } = require('./helpers');

// Antes de cada teste deste arquivo, faz login
test.beforeEach(async ({ page }) => {
  await fazerLogin(page);
});

// Lê os preços da tela e transforma "$29.99" em 29.99
async function lerPrecos(page) {
  const textos = await page.getByTestId('inventory-item-price').allTextContents();
  return textos.map((texto) => Number(texto.replace('$', '')));
}

test.describe('Produtos', () => {
  test('lista os 6 produtos da loja', async ({ page }) => {
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('ordena por preço, do menor para o maior', async ({ page }) => {
    await page.getByTestId('product-sort-container').selectOption('lohi');

    const precos = await lerPrecos(page);
    const ordenados = [...precos].sort((a, b) => a - b);
    expect(precos).toEqual(ordenados);
  });

  test('ordena por nome, de Z para A', async ({ page }) => {
    await page.getByTestId('product-sort-container').selectOption('za');

    const nomes = await page.getByTestId('inventory-item-name').allTextContents();
    const ordenados = [...nomes].sort().reverse();
    expect(nomes).toEqual(ordenados);
  });

  test('abre a página de detalhes de um produto', async ({ page }) => {
    await page.getByText('Sauce Labs Backpack').click();

    // Espera a página de detalhes carregar antes de conferir o nome
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.getByTestId('back-to-products')).toBeVisible();
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  });
});

test.describe('Carrinho', () => {
  test('adiciona produtos e mostra a quantidade no ícone', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  });

  test('remove um produto do carrinho', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('remove-sauce-labs-backpack').click();

    // Sem itens, o número some do ícone
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });

  test('mostra no carrinho o produto adicionado', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();

    // Espera a página do carrinho carregar e procura o item só dentro da lista do carrinho
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByTestId('title')).toHaveText('Your Cart');
    const carrinho = page.getByTestId('cart-list');
    await expect(carrinho.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  });
});
