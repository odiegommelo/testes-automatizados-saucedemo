// Funções e dados reaproveitados pelos testes.

// Usuários de teste que o próprio site informa na tela de login.
// São públicos e existem só para prática, não são dados sensíveis.
const USUARIOS = {
  padrao: 'standard_user',
  bloqueado: 'locked_out_user',
};
const SENHA = 'secret_sauce';

// Abre a página inicial e faz login com o usuário e a senha informados.
async function fazerLogin(page, usuario = USUARIOS.padrao, senha = SENHA) {
  await page.goto('/');
  await page.getByTestId('username').fill(usuario);
  await page.getByTestId('password').fill(senha);
  await page.getByTestId('login-button').click();
}

module.exports = { USUARIOS, SENHA, fazerLogin };
