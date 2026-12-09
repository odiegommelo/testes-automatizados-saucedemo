// Testes da tela de login.
const { test, expect } = require('@playwright/test');
const { USUARIOS, SENHA, fazerLogin } = require('./helpers');

test.describe('Login', () => {
  test('entra com usuário e senha válidos', async ({ page }) => {
    await fazerLogin(page);

    // Depois do login, o site leva para a página de produtos
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  test('mostra erro com senha errada', async ({ page }) => {
    await fazerLogin(page, USUARIOS.padrao, 'senha_errada');

    await expect(page.getByTestId('error')).toContainText(
      'Username and password do not match any user in this service'
    );
    // Continua na tela de login
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('bloqueia o usuário travado', async ({ page }) => {
    await fazerLogin(page, USUARIOS.bloqueado, SENHA);

    await expect(page.getByTestId('error')).toContainText(
      'Sorry, this user has been locked out'
    );
  });

  test('pede o usuário quando os campos estão vazios', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toContainText('Username is required');
  });

  test('pede a senha quando só o usuário é preenchido', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill(USUARIOS.padrao);
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toContainText('Password is required');
  });

  test('sai da conta pelo menu (logout)', async ({ page }) => {
    await fazerLogin(page);

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByTestId('logout-sidebar-link').click();

    // Volta para a tela de login
    await expect(page.getByTestId('login-button')).toBeVisible();
  });
});
