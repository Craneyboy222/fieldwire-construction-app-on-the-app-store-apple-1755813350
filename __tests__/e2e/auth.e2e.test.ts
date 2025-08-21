import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('User can register', async ({ page }) => {
    await page.goto('/auth/register');
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can login', async ({ page }) => {
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('Invalid login shows error', async ({ page }) => {
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'wronguser@example.com');
    await page.fill('input[name="password"]', 'WrongPassword!');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toHaveText('Invalid credentials');
  });
});