# Testes automatizados no saucedemo.com

[![Testes](https://github.com/odiegommelo/testes-automatizados-saucedemo/actions/workflows/testes.yml/badge.svg)](https://github.com/odiegommelo/testes-automatizados-saucedemo/actions/workflows/testes.yml)

Testes automatizados com [Playwright](https://playwright.dev) no [Swag Labs](https://www.saucedemo.com), uma loja de demonstração feita para praticar testes.

## O que é testado

- Login (válido, senha errada, usuário bloqueado, campos vazios e logout)
- Produtos (listagem, ordenação e detalhes)
- Carrinho (adicionar e remover)
- Checkout (compra completa e campos obrigatórios)

## Como rodar

Precisa do [Node.js](https://nodejs.org) instalado.

```bash
npm install
npx playwright install chromium
npm test
```

Para ver o navegador enquanto os testes rodam: `npm run test:headed`.

Os testes também rodam sozinhos no GitHub Actions a cada push.
