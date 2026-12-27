import { test, expect } from "@playwright/test";

test.describe('Testes de Login - Swag Labs', () => {
  const users:string[] = [
    "standard_user",
    "problem_user",
    "performance_glitch_user",
    "error_user",
  ];

  const sharedPassword:string = "secret_sauce";

// 1. Successful login with multiple valid users
  for (const username of users) {
    test(`Deve realizar login com sucesso usando o usuário: ${username}`, async ({ page }) => {
      await page.goto("https://www.saucedemo.com/");

      await page.locator('[data-test="username"]').fill(username);
      await page.locator('[data-test="password"]').fill(sharedPassword);
      await page.locator('[data-test="login-button"]').click();

      await expect(page).toHaveURL(/inventory\.html/);
    });
  } 

// 2. Error message validation with incorrect password
  test('Deve exibir mensagem de erro ao inserir senha incorreta', async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('senha_errada');
    await page.locator('[data-test="login-button"]').click();

    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Username and password do not match any user in this service');
  });

// 3. Locked user validation
  test('Deve exibir mensagem de bloqueio para usuário bloqueado', async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill(sharedPassword);
    await page.locator('[data-test="login-button"]').click();

    const blockMessage = page.locator('[data-test="error"]');
    await expect(blockMessage).toBeVisible();
    await expect(blockMessage).toContainText('Epic sadface: Sorry, this user has been locked out.');
  });

// 4. Empty fields validation
  test('Deve exibir mensagens de erros ao tentar login com os campos vazios', async({page})=>{
    await page.goto("https://www.saucedemo.com/");

    await page.locator('[data-test="login-button"]').click();
    const voidMenssage = page.locator('[data-test="error"]');
    
    await expect(voidMenssage).toBeVisible();
    await expect(voidMenssage).toContainText('Epic sadface: Username is required');

  });
});
