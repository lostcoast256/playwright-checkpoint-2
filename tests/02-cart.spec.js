import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await this.page.getByText('Cart').click();
  const oneItem = page.getByText('Red Lipstick');
  expect(oneItem).toBeVisible();
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();
  expect(page).toHaveURL(/\/cart/)
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await model.addProduct('Apple');
  await model.open();
  await model.removeProduct('Red Lipstick');
  const itemList = page.getByRole('listbox');
  expect(itemList).not.toHaveText('Red Lipstick');
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.clear();
  // END
});

