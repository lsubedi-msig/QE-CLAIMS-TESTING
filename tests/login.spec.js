// @ts-check
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const HomePage = require('../pages/home.page');
const testData = require('../test-data/env.json');

test.describe('Login Tests - POM Example', () => {
  
  test('should login successfully with valid credentials', async ({ page }) => {
    // Create page object instances
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    
    // Navigate to login page
    await loginPage.navigate(testData.env.devta.url);
    await page.screenshot({ path: 'screenshots/01-login-page.png', fullPage: true });
    
    // Fill username
    await loginPage.fillUsername(testData.env.devta.validUser.username);
    await page.screenshot({ path: 'screenshots/02-username-filled.png', fullPage: true });
    
    // Fill password
    await loginPage.fillPassword(testData.env.devta.validUser.password);
    await page.screenshot({ path: 'screenshots/03-password-filled.png', fullPage: true });
    
    // Click login button
    await loginPage.clickLogin();
    await page.screenshot({ path: 'screenshots/04-after-login-click.png', fullPage: true });
    
    // Verify login success
    await expect(homePage.homePageHeading).toBeVisible();
    await page.screenshot({ path: 'screenshots/05-home-page-success.png', fullPage: true });
  });

});
  


/*
test.describe('Home Page Tests - POM Example', () => {
  
  test('should perform search', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigate();
    await homePage.search('playwright');

    // Add assertions based on your application
    await expect(page).toHaveURL(/search/);
  });
}); */
