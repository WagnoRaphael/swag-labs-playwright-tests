# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.ts >> BUG-001: carrinho não deve passar para outro usuário
- Location: tests\cart.spec.ts:4:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('[data-test="inventory-item"]')
Expected: 0
Received: 1
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('[data-test="inventory-item"]') with timeout 5000ms
  - waiting for locator('[data-test="inventory-item"]')
    14 × locator resolved to 1 element
       - unexpected value "1"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, 1 items" [ref=e13]:
          - generic [ref=e14]: "1"
      - generic [ref=e15]: Your Cart
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e19]:
          - generic [ref=e20]: QTY
          - generic [ref=e21]: Description
          - generic [ref=e22]:
            - generic [ref=e23]: "1"
            - generic [ref=e24]:
              - button "View details for Sauce Labs Backpack" [ref=e25] [cursor=pointer]:
                - generic [ref=e26]: Sauce Labs Backpack
              - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
              - generic [ref=e28]:
                - generic [ref=e29]: $29.99
                - button "Remove" [ref=e30] [cursor=pointer]
        - generic [ref=e31]:
          - button "Continue Shopping" [ref=e32] [cursor=pointer]
          - button "Checkout" [ref=e33] [cursor=pointer]
  - contentinfo [ref=e34]:
    - list [ref=e35]:
      - listitem [ref=e36]:
        - link "X" [ref=e37] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e38]:
        - link "Facebook" [ref=e39] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e40]:
        - link "LinkedIn" [ref=e41] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e42]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | 
  4  | test('BUG-001: carrinho não deve passar para outro usuário', async ({ page }) => {
  5  |   test.fail(); // bug conhecido: remova quando for corrigido
  6  | 
  7  |   const login = async (user: string) => {
  8  |     await page.locator('[data-test="username"]').fill(user);
  9  |     await page.locator('[data-test="password"]').fill('secret_sauce');
  10 |     await page.locator('[data-test="login-button"]').click();
  11 |     await expect(page).toHaveURL(/inventory\.html/);
  12 |   };
  13 | 
  14 |   await page.goto('https://www.saucedemo.com/');
  15 |   await login('standard_user');
  16 |   await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  17 |   await page.locator('#react-burger-menu-btn').click();
  18 |   await page.locator('[data-test="logout-sidebar-link"]').click();
  19 | 
  20 |   await login('problem_user');
  21 |   await page.locator('[data-test="shopping-cart-link"]').click();
  22 |   await expect(page).toHaveURL(/cart\.html/);
> 23 |   await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
     |                                                              ^ Error: expect(locator).toHaveCount(expected) failed
  24 | });
```