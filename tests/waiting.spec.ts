import { test, expect } from '@playwright/test';

const practicePage = 'http://localhost:3000/waiting';

test('load orders', async ({ page }) => {
  await page.goto(practicePage);
  await page.getByRole('button', { name: 'Load orders' }).click();
  await expect(page.getByText('Loading orders...')).toBeHidden();
  await expect(page.getByRole('listitem')).toHaveCount(3);
});

test('place an order', async ({ page }) => {
  await page.goto(practicePage);
  const placeOrder = page.getByRole('button', { name: 'Place order' });
  await expect(placeOrder).toBeDisabled();
  await page.getByLabel('I agree to the terms').check();
  await expect(placeOrder).toBeEnabled();
  await placeOrder.click();
  await expect(page.getByTestId('order-status')).toHaveText('Order placed!');
});

test('generate report', async ({ page }) => {
  await page.goto(practicePage);
  await page.getByRole('button', { name: 'Generate report' }).click();
  await expect(page.getByRole('heading', { name: 'Report ready' })).toBeVisible({ timeout: 10000 });
});