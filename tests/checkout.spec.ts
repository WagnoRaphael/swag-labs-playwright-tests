import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PASSWORD } from '../data/users';

test.describe('Checkout', () => {
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', PASSWORD);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('deve concluir uma compra', async () => {
    await checkoutPage.fillForm('Maria', 'Silva', '78000-000');
    await checkoutPage.finish();
    await expect(checkoutPage.successMessage).toHaveText('Thank you for your order!');
  });

  const requiredFields = [
    { field: 'nome', first: '', last: 'Silva', zip: '78000-000', error: 'First Name is required' },
    { field: 'sobrenome', first: 'Maria', last: '', zip: '78000-000', error: 'Last Name is required' },
    { field: 'CEP', first: 'Maria', last: 'Silva', zip: '', error: 'Postal Code is required' },
  ];

  for (const data of requiredFields) {
    test(`deve exigir o campo ${data.field}`, async () => {
      await checkoutPage.fillForm(data.first, data.last, data.zip);
      await expect(checkoutPage.errorMessage).toContainText(data.error);
    });
  }
});
