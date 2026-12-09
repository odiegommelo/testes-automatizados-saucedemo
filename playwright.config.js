// Configuração do Playwright.
// Documentação: https://playwright.dev/docs/test-configuration
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Pasta onde ficam os testes
  testDir: './tests',

  // Tempo máximo de cada teste (30 segundos)
  timeout: 30_000,

  // No CI, tenta de novo uma vez se um teste falhar (instabilidade de rede)
  retries: process.env.CI ? 1 : 0,

  // Relatório em HTML (abra com: npm run report)
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // Endereço do site testado. Assim os testes usam só page.goto('/')
    baseURL: 'https://www.saucedemo.com',

    // O site usa o atributo data-test nos elementos.
    // Com isto, page.getByTestId('username') encontra [data-test="username"]
    testIdAttribute: 'data-test',

    // Guarda print e rastro (trace) só quando um teste falha
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },

  // Navegador usado nos testes
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
