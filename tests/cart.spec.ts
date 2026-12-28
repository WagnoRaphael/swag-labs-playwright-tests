import { test, expect } from "@playwright/test";

// Teste de itens no carrinho sendo compartilhado entre usuarios
test('BUG-001: carrinho não deve passar para outro usuário', async ({ page }) => {
  test.fail(); // remover quando for corrigido

  const login = async (user: string) => {
    await page.locator('[data-test="username"]').fill(user);
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  };

  await page.goto('https://www.saucedemo.com/');
  await login('standard_user');
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('[data-test="logout-sidebar-link"]').click();

  await login('problem_user');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart\.html/);
  //O ERRO DEVE ACONTECER AQUI SE O CORRINHO DO NOVO USUARIO ESTIVER COM ITENS E NAO VAZIO
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
});