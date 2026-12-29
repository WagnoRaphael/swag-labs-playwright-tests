import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { PASSWORD } from '../data/users';

test.describe('Carrinho', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', PASSWORD);
  });

  test('deve adicionar um produto ao carrinho', async () => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.items).toContainText('Sauce Labs Backpack');
  });

  test('deve remover um produto do carrinho', async () => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.removeFromCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toBeHidden();

    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(0);
  });

  test('BUG-001: carrinho não deve passar para outro usuário', async () => {
    test.fail(); // bug conhecido: remover quando for corrigido

    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.logout();

    await loginPage.login('problem_user', PASSWORD);
    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(0);
  });
});
