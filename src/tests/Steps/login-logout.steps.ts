import { expect } from '@playwright/test';
import {  Given, When, Then } from '@cucumber/cucumber'; 

Given('the user navigates to the login page', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
});

When('the user tries to login', async ({ page }) => {
  await page.waitForLoadState('domcontentloaded');
  await expect(page.getByRole('heading', { name: 'Test login' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123'); 
  await page.getByRole('button', { name: 'Submit' }).click();
});

Then('the user should be logged in succesfully and land on inner page', async ({ page }) => {
  await page.waitForLoadState('domcontentloaded');
  await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();
  await expect(page.getByText('Congratulations student. You')).toBeVisible();
});

Then('the user logs out', async ({ page }) => {
  await page.getByRole('link', { name: 'Log out' }).click();
});

Then('the user should be logged out successfully and land on login page', async ({ page }) => {
  await page.waitForLoadState('domcontentloaded');
  await expect(page.getByRole('heading', { name: 'Test login' })).toBeVisible();
});