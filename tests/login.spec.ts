import { test, expect } from "@playwright/test";

test.describe('Testes de Login - Swag Labs', () => {
  test.beforeEach(async ({ page }) => { 
  await page.goto('/');
});
  const users:string[] = [
    "standard_user",
    "problem_user",
    "performance_glitch_user",
    "error_user",
  ];

  const sharedPassword:string = "secret_sauce";

// 1. Successful login with multiple valid users(Login com sucesso em multiplos usuarios)
  for (const username of users) {
    test(`Deve realizar login com sucesso usando o usuário: ${username}`, async ({ page }) => {

      await page.locator('[data-test="username"]').fill(username);
      await page.locator('[data-test="password"]').fill(sharedPassword);
      await page.locator('[data-test="login-button"]').click();

      await expect(page).toHaveURL(/inventory\.html/);
    });
  } 

// 2. Error message validation with incorrect password(validaçao de mensagem de erro  com senha incorreta)
  test('Deve exibir mensagem de erro ao inserir senha incorreta', async ({ page }) => {

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('senha_errada');
    await page.locator('[data-test="login-button"]').click();

    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Username and password do not match any user in this service');
  });

// 3. Locked user validation(Validaçao de bloqueamento de usuarios blaqueados)
  test('Deve exibir mensagem de bloqueio para usuário bloqueado', async ({ page }) => {

    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill(sharedPassword);
    await page.locator('[data-test="login-button"]').click();

    const blockMessage = page.locator('[data-test="error"]');
    await expect(blockMessage).toBeVisible();
    await expect(blockMessage).toContainText('Epic sadface: Sorry, this user has been locked out.');
  });

// 4. Empty fields validation(validaçao de tentativa de login com campos obrigatorios vazios)
  test('Deve exibir mensagens de erros ao tentar login com os campos vazios', async({page})=>{

    await page.locator('[data-test="login-button"]').click();
    const emptyFieldsError = page.locator('[data-test="error"]');
    
    await expect(emptyFieldsError).toBeVisible();
    await expect(emptyFieldsError).toContainText('Epic sadface: Username is required');

  });
});
