import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { PASSWORD } from '../data/users';

test.describe('Lista de produtos', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', PASSWORD);
  });

  test('deve ordenar por nome de A a Z', async () => {
    await inventoryPage.sortBy('az');
    const names = await inventoryPage.getNames();
    expect(names).toEqual([...names].sort());
  });

  test('deve ordenar por nome de Z a A', async () => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.getNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('deve ordenar do menor para o maior preço', async () => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('deve ordenar do maior para o menor preço', async () => {
    await inventoryPage.sortBy('hilo');
    const prices = await inventoryPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('não deve acessar os produtos depois do logout', async ({ page }) => {
    await inventoryPage.logout();
    await page.goto('/inventory.html');
    await expect(loginPage.errorMessage).toContainText('when you are logged in');
  });
});
