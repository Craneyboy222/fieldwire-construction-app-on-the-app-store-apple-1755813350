import { test, expect } from '@playwright/test';

test.describe('User Management End-to-End Tests', () => {
  test('User can view their projects', async ({ page }) => {
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await page.goto('/projects');
    await expect(page.locator('.project-list')).toBeVisible();
  });

  test('User can create a new project', async ({ page }) => {
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await page.goto('/projects/create');
    await page.fill('input[name="projectName"]', 'New Project');
    await page.fill('textarea[name="description"]', 'Project Description');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/projects');
    await expect(page.locator('.project-list')).toContainText('New Project');
  });
});