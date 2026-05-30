import { test, expect } from '@playwright/test';

test('should allow a user to fill out and submit the form', async ({ page }) => {
  // 1. Go to your registration page
  await page.goto('/register');

  // 2. Interact with the form fields (Playwright handles Mantine wrappers beautifully)
  await page.getByLabel('Username').fill('johndoe');
  await page.getByLabel('Email').fill('john@example.com');
  
  // 3. For custom UI elements like Mantine's Select dropdown, click it then choose an option
  await page.getByRole('combobox', { name: 'Your Role' }).click();
  await page.getByRole('option', { name: 'Developer' }).click();

  // 4. Click the submit button
  await page.getByRole('button', { name: 'Register' }).click();

  // 5. Assert the outcome (e.g., checking if a success alert appeared)
  // page.on('dialog') catches native browser alerts!
  page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('Account created successfully!');
    await dialog.accept();
  });
});