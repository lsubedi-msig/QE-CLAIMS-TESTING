import { test, expect } from '@playwright/test';
import { BasicInfoPage } from '../pages/basicInfo.page.js';
import testData from '../test-data/policyData.json' assert { type: 'json' };
import LoginPage from '../pages/login.page.js';
import HomePage from '../pages/home.page.js';
import SearchCreatePolicyPage from '../pages/searchCreatePolicy.page.js';
import PolicyVehiclePage from '../pages/policyVehicle.page.js';

test.describe('Basic Info Page Tests', () => {
  test('should complete Basic Info step after Policy Vehicle', async ({ page }) => {
    // Step 1: Login
    const loginPage = new LoginPage(page);
    await loginPage.navigate(testData.env.sit.url);
    await page.screenshot({ path: 'screenshots/01-login-page-basicinfo.png', fullPage: true });

    await loginPage.fillUsername(testData.env.sit.validUser.username);
    await page.screenshot({ path: 'screenshots/02-username-filled-basicinfo.png', fullPage: true });

    await loginPage.fillPassword(testData.env.sit.validUser.password);
    await page.screenshot({ path: 'screenshots/03-password-filled-basicinfo.png', fullPage: true });

    await loginPage.clickLogin();
    await page.screenshot({ path: 'screenshots/04-after-login-click-basicinfo.png', fullPage: true });

    // Step 2: Home navigation
    const homePage = new HomePage(page);
    await expect(homePage.homePageHeading).toBeVisible();
    await page.screenshot({ path: 'screenshots/05-home-page-success-basicinfo.png', fullPage: true });

    await homePage.clickNewClaim();
    await page.screenshot({ path: 'screenshots/06-new-claim-button-clicked-basicinfo.png', fullPage: true });

    await homePage.selectNewClaimOption();
    await page.screenshot({ path: 'screenshots/07-new-claim-option-selected-basicinfo.png', fullPage: true });

    // Step 3: Policy Search
    const searchCreatePolicyPage = new SearchCreatePolicyPage(page);
    await searchCreatePolicyPage.enterPolicyNumber(testData.policyNumber);
    await page.screenshot({ path: 'screenshots/08-policy-number-entered-basicinfo.png', fullPage: true });

    await searchCreatePolicyPage.selectPolicyType(testData.policyType);
    await page.screenshot({ path: 'screenshots/09-policy-type-selected-basicinfo.png', fullPage: true });

    await searchCreatePolicyPage.enterLossDate(testData.lossDate);
    await page.screenshot({ path: 'screenshots/10-loss-date-entered-basicinfo.png', fullPage: true });

    await searchCreatePolicyPage.clickSearch();
    await page.screenshot({ path: 'screenshots/11-search-button-clicked-basicinfo.png', fullPage: true });

    await searchCreatePolicyPage.clickNext();
    await page.screenshot({ path: 'screenshots/12-next-button-clicked-basicinfo.png', fullPage: true });

    // Step 4: Policy Vehicle
    const policyVehiclePage = new PolicyVehiclePage(page);
    await policyVehiclePage.clickSortByAscendingButton();
    await page.screenshot({ path: 'screenshots/13-sorted-by-ascending-basicinfo.png', fullPage: true });

    await policyVehiclePage.selectVehicleCheckbox();
    await policyVehiclePage.clickNext();
    await page.screenshot({ path: 'screenshots/14-policy-vehicle-next-clicked-basicinfo.png', fullPage: true });

    // Step 5: Basic Info
    const basicInfoPage = new BasicInfoPage(page);
    await basicInfoPage.selectHowReported(testData.basicInfo.howReported);
    await page.screenshot({ path: 'screenshots/15-how-reported-filled-basicinfo.png', fullPage: true });

    await basicInfoPage.fillReportedByName(testData.basicInfo.reportedByName);
    await page.screenshot({ path: 'screenshots/16-reported-by-name-filled-basicinfo.png', fullPage: true });

    await basicInfoPage.selectRelationToInsured(testData.basicInfo.relation);
    await page.screenshot({ path: 'screenshots/17-relation-to-insured-filled-basicinfo.png', fullPage: true });

    await basicInfoPage.fillDate(testData.basicInfo.date);
    await page.screenshot({ path: 'screenshots/18-date-filled-basicinfo.png', fullPage: true });

    await basicInfoPage.fillWorkPhone(testData.basicInfo.workPhone);
    await page.screenshot({ path: 'screenshots/19-work-phone-filled-basicinfo.png', fullPage: true });

    await basicInfoPage.fillMobile(testData.basicInfo.mobile);
    await page.screenshot({ path: 'screenshots/20-mobile-filled-basicinfo.png', fullPage: true });

    await basicInfoPage.fillPrimaryPhone(testData.basicInfo.primaryPhone);
    await page.screenshot({ path: 'screenshots/21-primary-phone-filled-basicinfo.png', fullPage: true });


    await basicInfoPage.fillEmail(testData.basicInfo.email);
    await page.screenshot({ path: 'screenshots/22-email-filled-basicinfo.png', fullPage: true });

    // Click Next to proceed
    await basicInfoPage.nextButton.click();
    await page.screenshot({ path: 'screenshots/23-next-clicked-basicinfo.png', fullPage: true });

    // Optionally, add an assertion for the next step (e.g., heading visible)
    // await expect(page.getByRole('heading', { name: 'Categorization' })).toBeVisible();
  });
});
