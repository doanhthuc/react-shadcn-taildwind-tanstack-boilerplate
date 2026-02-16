import { expect, test } from '@playwright/test';

test.describe('auth pages', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('i18nextLng', 'en');
    });
  });

  test('sign in with password navigates to dashboard', async ({ page }) => {
    await page.goto('/login');

    await page.locator('input[name="identifier"]').fill('demo@company.com');
    await page.locator('input[name="password"]').fill('Secret1');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('sign up submits and redirects to login', async ({ page }) => {
    await page.goto('/signup');

    await page.locator('input[name="fullName"]').fill('Jane Doe');
    await page.locator('input[name="email"]').fill('jane.doe@company.com');
    await page.locator('input[name="password"]').fill('Password1');
    await page.locator('input[name="confirmPassword"]').fill('Password1');
    await page.locator('[data-slot="checkbox"]').click();

    await page.getByRole('button', { name: 'Create account' }).click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  });
});
