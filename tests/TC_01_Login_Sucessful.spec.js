import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url'; 
import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';

// Recreate __dirname in ES module scope
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load credentials JSON data securely
const credentials = JSON.parse(
  fs.readFileSync(
    path.resolve(__dirname, '../data/testData/login.json'),
    'utf-8'
  )
);

test.describe('Hybrid Authentication Test Suite', () => {
  
  // Loop through all scenarios in the JSON file (Data-Driven Testing)
  test('should perform login tests based on external JSON data', async ({ page }) => {
    // Add Allure Metadata
    // allure.epic('User Management');
    // allure.feature('Authentication');
    // allure.story('Data-Driven Login Tests');
    // allure.tag('Regression', 'POM', 'DDT');
    // allure.parameter('Username', credentials.LoginUser1.username);
    // allure.parameter('Expected Result', credentials.LoginUser1.expectedResult);

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await allure.step('Navigate to the login portal', async () => {
      await loginPage.navigateToLogin();
    });

    await allure.step(`Attempt login with credentials: ${credentials.LoginUser1.username}`, async () => {
      await loginPage.login(credentials.LoginUser1.username, credentials.LoginUser1.password);
    });

    await allure.step(`Validate Home Page and login out`, async () => {
      const headerTitle = await homePage.getHeaderTitleText();
      expect(headerTitle).toBe('Swag Labs');
      await homePage.clickHamburgerMenu();
      // const messageText = await loginPage.getFlashMessageText();
      // expect(messageText).toContain(credentials.LoginUser1.expectedMessage);

      // if (credentials.LoginUser1.expectedResult === 'success') {
      //   const isLogoutVisible = await loginPage.isLogoutButtonVisible();
      //   expect(isLogoutVisible).toBe(true);
      // } else {
      //   const isLogoutVisible = await loginPage.isLogoutButtonVisible();
      //   expect(isLogoutVisible).toBe(false);
      // }
    });
  });
});
