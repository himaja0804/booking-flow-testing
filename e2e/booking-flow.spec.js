import { test, expect } from '@playwright/test';

test('complete search to checkout booking journey', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Find your next stay' })).toBeVisible();
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.getByRole('heading', { name: 'Your cart' })).toBeVisible();
  await expect(page.getByText(/Cart total: ₹3,200/)).toBeVisible();
  await page.getByRole('button', { name: 'Proceed to checkout' }).click();
  await expect(page.getByRole('heading', { name: 'Login to continue' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue as demo traveller' }).click();
  await page.getByLabel('Full name').fill('Asha Rao');
  await page.getByLabel('Email address').fill('asha@example.com');
  await page.getByRole('button', { name: 'Continue to payment' }).click();
  await expect(page.getByRole('heading', { name: 'Mock payment' })).toBeVisible();
  await page.getByRole('button', { name: 'Pay successfully (mock)' }).click();
  await expect(page.getByRole('heading', { name: 'Booking confirmed!' })).toBeVisible();
  await expect(page.getByRole('status')).toContainText('Asha Rao');
});

test('logged-out user is returned to login before checkout', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('button', { name: 'Proceed to checkout' }).click();
  await expect(page.getByRole('heading', { name: 'Login to continue' })).toBeVisible();
});

test('failed payment displays retry guidance and can recover', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('button', { name: 'Proceed to checkout' }).click();
  await page.getByRole('button', { name: 'Continue as demo traveller' }).click();
  await page.getByLabel('Full name').fill('Asha Rao');
  await page.getByLabel('Email address').fill('asha@example.com');
  await page.getByRole('button', { name: 'Continue to payment' }).click();
  await page.getByRole('button', { name: 'Simulate payment failure' }).click();
  await expect(page.getByRole('alert')).toHaveText(/payment failed/i);
  await page.getByRole('button', { name: 'Pay successfully (mock)' }).click();
  await expect(page.getByRole('heading', { name: 'Booking confirmed!' })).toBeVisible();
});
