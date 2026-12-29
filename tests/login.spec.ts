import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PASSWORD, VALID_USERS } from '../data/users';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  for (const username of VALID_USERS) {
    test(`deve fazer login com o usuário ${username}`, async ({ page }) => {
      await loginPage.login(username, PASSWORD);
      await expect(page).toHaveURL(/inventory\.html/);
    });
  }

  test('deve mostrar erro com senha incorreta', async () => {
    await loginPage.login('standard_user', 'senha_errada');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('deve bloquear o usuário locked_out_user', async () => {
    await loginPage.login('locked_out_user', PASSWORD);
    await expect(loginPage.errorMessage).toContainText('this user has been locked out');
  });

  test('deve exigir o usuário quando os campos estão vazios', async () => {
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });
});
