import { test, expect } from '@playwright/test';

test.describe('End-to-End Tests', () => {
  test('User should be able to view projects', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'user@example.com');
    await page.fill('#password', 'password');
    await page.click('button[type="submit"]');
    await page.waitForNavigation();
    await page.goto('/projects');
    const projectList = await page.locator('.project-list');
    await expect(projectList).toBeVisible();
  });

  test('User should be able to create a task', async ({ page }) => {
    await page.goto('/tasks');
    await page.click('.create-task-btn');
    await page.fill('#task-title', 'New Task');
    await page.fill('#task-desc', 'Task description');
    await page.click('.save-task-btn');
    const taskItem = await page.locator('.task-item:has-text("New Task")');
    await expect(taskItem).toBeVisible();
  });
});