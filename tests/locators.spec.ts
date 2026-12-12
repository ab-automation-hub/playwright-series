import { test, expect } from '@playwright/test';
import path from 'path';

const practicePage = 'file://' + path.join(__dirname, 'practice.html');

test('find elements like a user', async ({ page }) => {
  await page.goto(practicePage);

  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Password').fill('secret123');
  await page.getByRole('checkbox', { name: 'Remember me' }).check();
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByTestId('status')).toHaveText('Not logged in');
});

test('placeholder and text', async ({ page }) => {
  await page.goto(practicePage);

  await page.getByPlaceholder('name@example.com').fill('hello@example.com');
  await expect(page.getByText('Remember me')).toBeVisible();
});

test('two Delete buttons', async ({ page }) => {
  await page.goto(practicePage);

  await page.getByRole('button', { name: 'Delete' }).click();
});

test('pick the right Delete button', async ({ page }) => {
  await page.goto(practicePage);

  await page
    .getByRole('listitem')
    .filter({ hasText: 'Report B' })
    .getByRole('button', { name: 'Delete' })
    .click();
});
