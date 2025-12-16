// @ts-check
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const HomePage = require('../pages/home.page');
const PolicyVehiclePage = require('../pages/policyVehicle.page');

const SearchCreatePolicyPage = require('../pages/searchCreatePolicy.page');
const testData = require('../test-data/policyData.json');


test.describe('Auto Verified Claim Tests', () => {
  

  test('should complete basic info step after policy vehicle', async ({ page }) => {
    // Create page object instances
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const policyVehiclePage = new PolicyVehiclePage(page);
    const searchCreatePolicyPage = new SearchCreatePolicyPage(page);
    
    // Navigate to login page
    await loginPage.navigate(testData.env.sit.url);
    await page.screenshot({ path: 'screenshots/01-login-page-newclaim.png', fullPage: true });

    // Fill username
    await loginPage.fillUsername(testData.env.sit.validUser.username);
    await page.screenshot({ path: 'screenshots/02-username-filled-newclaim.png', fullPage: true });

    // Fill password
    await loginPage.fillPassword(testData.env.sit.validUser.password);
    await page.screenshot({ path: 'screenshots/03-password-filled-newclaim.png', fullPage: true });
    
    // Click login button
    await loginPage.clickLogin();
    await page.screenshot({ path: 'screenshots/04-after-login-click-newclaim.png', fullPage: true });
    
    // Verify login success
    await expect(homePage.homePageHeading).toBeVisible();
    await page.screenshot({ path: 'screenshots/05-home-page-success-newclaim.png', fullPage: true });
    
    // Verify New Claim Creation Flow
    await homePage.clickNewClaim();
    await page.screenshot({ path: 'screenshots/06-new-claim-button-clicked.png', fullPage: true });
    
    await homePage.selectNewClaimOption();
    await page.screenshot({ path: 'screenshots/07-new-claim-option-selected.png', fullPage: true });

    // Verify Policy Search Step 1 - Enter Policy Number
    await searchCreatePolicyPage.enterPolicyNumber(testData.policyNumber);
    await page.screenshot({ path: 'screenshots/08-policy-number-entered.png', fullPage: true });

    // Verify Policy Search Step 1 - Select Policy Type
    await searchCreatePolicyPage.selectPolicyType(testData.policyType);
    await page.screenshot({ path: 'screenshots/09-policy-type-selected.png', fullPage: true });

    // Verify Policy Search Step 1 - Enter Loss Date
    await searchCreatePolicyPage.enterLossDate(testData.lossDate);
    await page.screenshot({ path: 'screenshots/10-loss-date-entered.png', fullPage: true });

    // Click Search Button
    await searchCreatePolicyPage.clickSearch();
    await page.screenshot({ path: 'screenshots/11-search-button-clicked.png', fullPage: true });

    // Click Next Button
    await searchCreatePolicyPage.clickNext();
    await page.screenshot({ path: 'screenshots/12-next-button-clicked.png', fullPage: true });

    // Step 2 - Select Policy Vehicle
    await policyVehiclePage.clickSortByAscendingButton();
    await page.screenshot({ path: 'screenshots/13-sorted-by-ascending.png', fullPage: true });


    await policyVehiclePage.selectVehicleCheckbox();
    await policyVehiclePage.clickNext();
    await page.screenshot({ path: 'screenshots/14-policy-vehicle-next-clicked.png', fullPage: true });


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
