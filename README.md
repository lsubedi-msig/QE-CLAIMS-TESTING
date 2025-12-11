# 🚀 Digital Claims Automation Framework - Complete Guide


## 📚 What is Page Object Model (POM)?

### In Testing Terms:

**POM = Organizing Your Test Code Like a Library**

Instead of writing the same code everywhere, we:
1. Create a **"Page Object"** file for each page of the website (like Login Page, Home Page)
2. Store all **elements** (buttons, text fields) and **actions** (click, type) in that file
3. Use those page objects in our **test files** to perform testing

---

## 🎨 Why We Use POM - Real Examples

### ❌ Without POM (Bad Way)

Let's say you have 10 tests that all need to login:

```javascript
// Test 1
test('test 1', async ({ page }) => {
  await page.goto('https://claims.example.com');
  await page.locator('#username').fill('testuser');
  await page.locator('#password').fill('password123');
  await page.locator('#loginBtn').click();
  // rest of test...
});

// Test 2
test('test 2', async ({ page }) => {
  await page.goto('https://claims.example.com');
  await page.locator('#username').fill('testuser');
  await page.locator('#password').fill('password123');
  await page.locator('#loginBtn').click();
  // rest of test...
});

// Test 3, 4, 5... same thing repeated 10 times!
```

**Problems:**
1. 😫 Login code is repeated 10 times
2. 😫 If the login button ID changes, you have to update 10 places
3. 😫 Hard to read and understand
4. 😫 Takes more time to write tests

### ✅ With POM (Good Way)

**Step 1:** Create a Login Page Object (write once)

```javascript
// File: pages/login.page.js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameField = page.locator('#username');
    this.passwordField = page.locator('#password');
    this.loginButton = page.locator('#loginBtn');
  }

  async login(url, username, password) {
    await this.page.goto(url);
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }
}
```

**Step 2:** Create a Test Data File (separate data from code)

```javascript
// File: test-data/env.json
{
  "env": {
    "devta": {
      "url": "https://claims.example.com",
      "validUser": {
        "username": "testuser",
        "password": "password123"
      }
    }
  }
}
```

**Step 3:** Use it in all tests (simple and clean)

```javascript
// Import test data
const testData = require('../test-data/env.json');

// Test 1
test('test 1', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(
    testData.env.devta.url, 
    testData.env.devta.validUser.username, 
    testData.env.devta.validUser.password
  );
  // rest of test...
});

// Test 2
test('test 2', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(
    testData.env.devta.url, 
    testData.env.devta.validUser.username, 
    testData.env.devta.validUser.password
  );
  // rest of test...
});
```

**Benefits:**
1. ✅ Login code written **once**, used everywhere
2. ✅ If button ID changes, update **one place** (login.page.js)
3. ✅ Tests are **easy to read** - like plain English
4. ✅ **Faster** to write new tests
5. ✅ **Test data separated** - No hardcoded values in tests
6. ✅ **Easy to update data** - Change username/password in one JSON file
7. ✅ **Different environments** - Switch between DEV, QA, PROD easily
8. ✅ **Better maintenance** - Update test data without touching test code

---

## 📁 Project Structure Explained

Think of this project like organizing files in a filing cabinet:

```
QE-Claims-Testing/
│
├── 📂 pages/                          # DRAWER 1: Page Recipes
│   ├── login.page.js                 # Login page recipe
│   ├── home.page.js                  # Home page recipe
│   └── README.md                     # Instructions about pages
│
├── 📂 tests/                          # DRAWER 2: Test Scripts
│   ├── smoke/                        # ⚡ Quick smoke tests 
│   │   └── README.md
│   ├── regression/                   # 🔄 Comprehensive regression tests 
│   │   └── README.md
│   ├── e2e/                          # 🎬 End-to-end user journeys 
│   │   └── README.md
│   └── login.spec.js                 # Example test file
│
├── 📂 test-data/                      # DRAWER 3: Test Information
│   ├── env.json                      # URLs, usernames, passwords
│   └── README.md
│
├── 📂 utils/                          # DRAWER 4: Helper Tools
│   ├── excel.helper.js               # Tools to read Excel files
│   └── README.md
│
├── 📂 reports/                        # DRAWER 5: Test Reports (Auto-generated)
├── 📂 screenshots/                    # Pictures taken during tests
├── 📂 videos/                         # Videos of test runs
├── 📂 test-results/                   # Detailed results
│
├── 📄 playwright.config.js           # Settings file
├── 📄 package.json                   # List of tools needed
├── 📄 azure-pipelines.yml            # CI/CD automation settings
└── 📄 README.md                      # This guide!
```

### What Each Folder Does:

| Folder | Purpose | When to Use |
|--------|---------|-------------|
| **pages/** | Contains page objects (buttons, fields, actions) | When creating/updating page elements |
| **tests/smoke/** | Quick critical tests | For fast sanity checks |
| **tests/regression/** | Comprehensive feature tests | For thorough testing |
| **tests/e2e/** | Complete user journey tests | For full workflow validation |
| **test-data/** | Contains test data (users, URLs) | When adding test data |
| **utils/** | Contains helper functions | When you need reusable utilities |
| **reports/** | Stores HTML reports | View after test runs |
| **screenshots/** | Stores test screenshots | View after test runs |

---

## 🛠️ Prerequisites & Setup

### What You Need (One-Time Setup)

#### 1. Install Node.js (Required)

Node.js is like the engine that runs our tests.

**Steps:**
1. Go to: https://nodejs.org/
2. Download **LTS version** (recommended for most users)
3. Run the installer
4. Click "Next" until installation completes

**Verify Installation:**
```powershell
node --version
# Should show: v18.x.x or higher
```

#### 2. Install Visual Studio Code (Recommended)

VS Code is the editor where you'll write and view code.

**Steps:**
1. Go to: https://code.visualstudio.com/
2. Download and install
3. Open VS Code
4. Install **Playwright Test** extension (optional but helpful)

#### 3. Clone/Download the Project

Ask your team lead for access to the project repository.

#### 4. Install Project Dependencies

**Steps:**
1. Open **PowerShell** or **Command Prompt**
2. Navigate to project folder:
   ```powershell
   cd C:\path\to\QE-Claims-Testing
   ```
3. Install dependencies:
   ```powershell
   npm install
   ```
   *(This downloads all required tools - takes 2-3 minutes)*

4. Install Playwright browsers:
   ```powershell
   npx playwright install
   ```
   *(This downloads browser engines - takes 5-10 minutes)*

**Verify Setup:**
```powershell
npx playwright --version
# Should show: Version 1.x.x
```

✅ **You're all set!**

---

## 📖 Understanding the Code - Step by Step

Let's break down the code so you understand what everything means:

### 1. Understanding a Page Object

**File:** `pages/login.page.js`

```javascript
// This line creates a "class" - think of it as a template or blueprint
class LoginPage {

  // Constructor - runs when you create a new LoginPage
  // "page" is the browser page object that Playwright gives us
  constructor(page) {
    this.page = page;
    
    // These are "locators" - ways to find elements on the page
    // Think of them as addresses for buttons and text fields
    this.usernameInput = page.locator("[name='username']");
    this.passwordInput = page.locator("[name='password']");
    this.loginButton = page.locator("div[role='button']");
  }

  // This is a "method" - a function that performs an action
  // "async" means it takes time to complete
  async navigate(url) {
    // "await" means "wait for this to finish before continuing"
    await this.page.goto(url);
  }

  async fillUsername(username) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  // Combo method - does all login steps
  async login(url, username, password) {
    await this.navigate(url);
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }
}

// This makes the class available to other files
module.exports = LoginPage;
```

### 2. Understanding a Test File

**File:** `tests/login.spec.js`

```javascript
// Import tools we need
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const HomePage = require('../pages/home.page');
const testData = require('../test-data/env.json');

// Group related tests together
test.describe('Login Tests - POM Example', () => {
  
  // Individual test case
  test('should login successfully with valid credentials', async ({ page }) => {
    
    // Step 1: Create page object instances
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    
    // Step 2: Navigate to login page
    await loginPage.navigate(testData.env.devta.url);
    await page.screenshot({ path: 'screenshots/01-login-page.png' });
    
    // Step 3: Fill username
    await loginPage.fillUsername(testData.env.devta.validUser.username);
    await page.screenshot({ path: 'screenshots/02-username-filled.png' });
    
    // Step 4: Fill password
    await loginPage.fillPassword(testData.env.devta.validUser.password);
    await page.screenshot({ path: 'screenshots/03-password-filled.png' });
    
    // Step 5: Click login
    await loginPage.clickLogin();
    await page.screenshot({ path: 'screenshots/04-after-login.png' });
    
    // Step 6: Verify we're on home page
    await expect(homePage.homePageHeading).toBeVisible();
    await page.screenshot({ path: 'screenshots/05-home-page.png' });
  });
  
});
```

### Key Terms Explained:

| Term | Simple Explanation | Example |
|------|-------------------|---------|
| `class` | A template/blueprint for creating objects | `class LoginPage` |
| `constructor` | Setup that runs when creating an object | Like preparing ingredients before cooking |
| `async` | Function that takes time to complete | Like "please wait" |
| `await` | Wait for something to finish | Wait for page to load |
| `const` | A variable that won't change | `const username = "test"` |
| `require` | Import code from another file | Like opening a recipe book |
| `module.exports` | Share code with other files | Like sharing a recipe |
| `locator` | Way to find elements on page | Like GPS coordinates |
| `test.describe` | Group tests together | Like a folder for related files |
| `test` | Individual test scenario | One specific test case |
| `expect` | Check if something is true | "I expect the button to be visible" |

---

## 🎨 How to Create Your First Test

Let's create a test step-by-step from scratch!

### Scenario Example: Test Creating a New Claim

#### Step 1: Understand What You're Testing

Let's say the Claims page has:
- A "New Claim" button
- A form with fields: Claim Type, Amount, Description
- A "Submit" button

#### Step 2: Create the Page Object

**Create file:** `pages/claim.page.js`

```javascript
class ClaimPage {
  constructor(page) {
    this.page = page;
    
    // Define all elements
    this.newClaimButton = page.locator('#newClaimBtn');
    this.claimTypeDropdown = page.locator('#claimType');
    this.amountField = page.locator('#amount');
    this.descriptionField = page.locator('#description');
    this.submitButton = page.locator('button[type="submit"]');
    this.successMessage = page.locator('.success-message');
  }

  // Define actions
  async clickNewClaim() {
    await this.newClaimButton.click();
  }

  async selectClaimType(type) {
    await this.claimTypeDropdown.selectOption(type);
  }

  async enterAmount(amount) {
    await this.amountField.fill(amount);
  }

  async enterDescription(description) {
    await this.descriptionField.fill(description);
  }

  async clickSubmit() {
    await this.submitButton.click();
  }

  // Combo method
  async createClaim(type, amount, description) {
    await this.clickNewClaim();
    await this.selectClaimType(type);
    await this.enterAmount(amount);
    await this.enterDescription(description);
    await this.clickSubmit();
  }
}

module.exports = ClaimPage;
```

#### Step 3: Add Test Data

**Edit file:** `test-data/env.json`

```json
{
  "env": {
    "devta": {
      "url": "https://dev-claims.example.com",
      "validUser": {
        "username": "testuser",
        "password": "password123"
      },
      "testClaim": {
        "type": "Medical",
        "amount": "1000",
        "description": "Test medical claim"
      }
    }
  }
}
```

#### Step 4: Create the Test

**Create file:** `tests/claim.spec.js`

```javascript
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const ClaimPage = require('../pages/claim.page');
const testData = require('../test-data/env.json');

test.describe('Claim Creation Tests', () => {
  
  test('should create a new claim successfully', async ({ page }) => {
    // Login first
    const loginPage = new LoginPage(page);
    await loginPage.login(
      testData.env.devta.url,
      testData.env.devta.validUser.username,
      testData.env.devta.validUser.password
    );
    
    // Take screenshot after login
    await page.screenshot({ path: 'screenshots/claim-01-logged-in.png' });
    
    // Create claim
    const claimPage = new ClaimPage(page);
    await claimPage.createClaim(
      testData.env.devta.testClaim.type,
      testData.env.devta.testClaim.amount,
      testData.env.devta.testClaim.description
    );
    
    // Take screenshot after creating claim
    await page.screenshot({ path: 'screenshots/claim-02-submitted.png' });
    
    // Verify success
    await expect(claimPage.successMessage).toBeVisible();
    await page.screenshot({ path: 'screenshots/claim-03-success.png' });
  });
  
});
```

#### Step 5: Run Your Test

```powershell
npx playwright test tests/claim.spec.js
```

✅ **Done! You created your first test!**

---

## 🏃 How to Run Tests

### Using NPM Scripts (Recommended)

#### Run Smoke Tests
```powershell
npm run test:smoke
```
*Runs only tests marked with @smoke tag*

#### Run Regression Tests 
```powershell
npm run test:regression
```
*Runs all tests in regression folder*

#### Run End-to-End Tests (Complete - 1-2 hours)
```powershell
npm run test:e2e
```
*Runs complete user journey tests*

#### Run All Tests
```powershell
npm run test
```
*Runs all tests in the project*

#### View HTML Report
```powershell
npm run report
```
*Opens the interactive HTML report*

### Basic Playwright Commands

#### Run All Tests
```powershell
npx playwright test
```

#### Run Tests from Specific Folder
```powershell
npx playwright test tests/smoke
npx playwright test tests/regression
npx playwright test tests/e2e
```

#### Run a Specific Test File
```powershell
npx playwright test tests/smoke/login.spec.js
```

#### Run Tests with Browser Visible (Headed Mode)
```powershell
npm run test:headed
```
*Useful for seeing what's happening*

#### Run Tests in Debug Mode
```powershell
npx playwright test --debug
```
*Pauses at each step - great for learning*

#### Run Tests for Specific Browser
```powershell
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

#### Run a Specific Test by Name
```powershell
npx playwright test -g "should login successfully"
```

---

## 🏷️ Test Categorization & Tags

### Understanding Test Categories

We organize tests into three categories based on their purpose:

| Category | Purpose | When to Run |
|----------|---------|-------------|
| **Smoke** | Critical path validation | After every deployment |
| **Regression** | Comprehensive feature testing | Before releases, weekly |
| **E2E** | Complete user journeys | Before major releases, monthly |

### How to Tag Tests

Tests can be tagged using the test title. Add tags in the test name:

#### Example 1: Smoke Test Only
```javascript
// File: tests/smoke/login-smoke.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/login.page');

test.describe('Login Smoke Tests @smoke', () => {
  test('should login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(url, username, password);
    // assertions...
  });
});
```

#### Example 2: Both Smoke and Regression
```javascript
// File: tests/regression/login-full.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/login.page');

test.describe('Login Tests @smoke @regression', () => {
  
  test('should login successfully @smoke', async ({ page }) => {
    // Critical login test - runs in both smoke and regression
    const loginPage = new LoginPage(page);
    await loginPage.login(url, username, password);
    // assertions...
  });
  
  test('should show error for invalid credentials @regression', async ({ page }) => {
    // Only runs in regression
    const loginPage = new LoginPage(page);
    await loginPage.login(url, 'invalid', 'wrong');
    // assertions...
  });
});
```

#### Example 3: E2E Test
```javascript
// File: tests/e2e/claim-lifecycle.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Complete Claim Lifecycle @e2e', () => {
  test('should complete full claim workflow', async ({ page }) => {
    // Login → Create → Submit → Approve → Close
    // Complete user journey...
  });
});
```

### Tagging Best Practices

#### ✅ DO:
1. **Place smoke tests in `tests/smoke/` folder** and tag with `@smoke`
2. **Place regression tests in `tests/regression/` folder** and tag with `@regression`
3. **Place e2e tests in `tests/e2e/` folder** and tag with `@e2e`
4. **Use multiple tags** for tests that fit multiple categories
5. **Keep smoke tests fast** - under 30 seconds each
6. **Name files clearly** - `login-smoke.spec.js`, `claim-regression.spec.js`

#### ❌ DON'T:
1. Don't put slow tests in smoke suite
2. Don't mix unrelated tests in same file
3. Don't forget to tag tests
4. Don't create duplicate tests in multiple folders




#### Run Tests with Multiple Tags
```powershell
# Run tests tagged with either @smoke OR @regression
npx playwright test --grep "@smoke|@regression"
```

#### Exclude Certain Tags
```powershell
# Run all tests EXCEPT e2e
npx playwright test --grep-invert @e2e
```


## 💼 Daily Work Guide

### Morning Routine

1. **Update Code from Repository**
   ```powershell
   git pull
   ```

2. **Check for Updates**
   ```powershell
   npm install
   ```

3. **Run Tests to Ensure Everything Works**
   ```powershell
   npx playwright test
   ```
4. **When Asked to Create a New Test**

1. ✅ **Understand the requirement** - What needs to be tested?
2. ✅ **Check if page object exists** - Is there a page object for this page?
3. ✅ **Create/Update page object** - Add new elements and actions
4. ✅ **Create test file** - Write the test scenario
5. ✅ **Run the test** - Make sure it works
6. ✅ **Review screenshots** - Verify test executed correctly
7. ✅ **Commit your changes** - Save to repository


## 🎯 Common Scenarios with Solutions

### Scenario 1: How to Find Element Locators

**Problem:** You need to add a new button but don't know its locator.

**Solution 1: Using Chrome DevTools (Manual Method)**
1. Open the application in **Chrome browser**
2. Right-click on the element → **Inspect**
3. In DevTools, you'll see the HTML highlighted
4. Right-click on the HTML → **Copy** → **Copy selector**
5. Use it in your page object:
   ```javascript
   this.myButton = page.locator('copied-selector-here');
   ```

**Solution 2: Using Playwright Codegen Tool**

Playwright Codegen is a powerful tool that automatically generates locators as you interact with your application!

**How to Use Codegen:**

1. **Start Codegen:**
   ```powershell
   npx playwright codegen https://your-app-url.com
   ```
   *This opens your application in a browser with an inspector window*

2. **Interact with Your Application:**
   - Click on elements you want to test
   - Fill in forms
   - Navigate through pages
   - Codegen records everything and generates code!

3. **Copy Generated Locators:**
   - The inspector window shows the generated code
   - You'll see locators like:
   ```javascript
   page.getByRole('button', { name: 'Submit' })
   page.locator('#username')
   page.getByPlaceholder('Enter username')
   ```

4. **Use in Your Page Object:**
   ```javascript
   // Copy the locator from Codegen
   class LoginPage {
     constructor(page) {
       this.page = page;
       // Use the locator from Codegen
       this.usernameField = page.getByPlaceholder('Enter username');
       this.submitButton = page.getByRole('button', { name: 'Submit' });
     }
   }
   ```

**Codegen Advanced Tips:**

- **Record specific actions:**
  ```powershell
  npx playwright codegen --target javascript https://your-app-url.com
  ```

- **Generate with specific browser:**
  ```powershell
  npx playwright codegen --browser=chromium https://your-app-url.com
  npx playwright codegen --browser=firefox https://your-app-url.com
  ```

- **Save generated code directly:**
  Click the "Copy" button in the inspector window and paste into your page object file

**Benefits of Using Codegen:**
- ✅ Automatically finds best locators
- ✅ No need to inspect HTML manually
- ✅ Shows you multiple locator options
- ✅ Great for learning Playwright syntax
- ✅ Reduces errors in locator selection

**Better Locators (Priority Order):**
1. By Role: `page.getByRole('button', { name: 'Submit' })` (Best - most stable)
2. By ID: `#elementId` (Good if available)
3. By Placeholder: `page.getByPlaceholder('Enter text')` (Good for inputs)
4. By Text: `page.getByText('Login')` (Good for unique text)
5. By Name: `[name="username"]` (Okay)
6. By CSS class: `.className` (Least preferred - can change)

### Scenario 2: How to Add Waits

**Problem:** Test fails because element not loaded yet.

**Solution:**

```javascript
// Wait for element to be visible
await page.waitForSelector('#elementId', { state: 'visible' });

// Wait for page to fully load
await page.waitForLoadState('networkidle');

// Wait for specific time (use sparingly)
await page.waitForTimeout(3000); // 3 seconds
```

### Scenario 3: How to Work with Dropdowns

```javascript
// Select by value
await page.locator('#dropdown').selectOption('option-value');

// Select by label
await page.locator('#dropdown').selectOption({ label: 'Option Text' });

// Select by index
await page.locator('#dropdown').selectOption({ index: 2 });
```

### Scenario 4: How to Handle Checkboxes

```javascript
// Check a checkbox
await page.locator('#agreeCheckbox').check();

// Uncheck a checkbox
await page.locator('#agreeCheckbox').uncheck();

// Toggle (check if unchecked, uncheck if checked)
await page.locator('#agreeCheckbox').click();
```

### Scenario 5: How to Upload Files

```javascript
// Upload a file
await page.locator('#fileUpload').setInputFiles('path/to/file.pdf');

// Upload multiple files
await page.locator('#fileUpload').setInputFiles([
  'path/to/file1.pdf',
  'path/to/file2.pdf'
]);
```

### Scenario 6: How to Work with Multiple Pages

```javascript
// Click a link that opens new tab
const [newPage] = await Promise.all([
  page.waitForEvent('popup'),
  page.locator('#openNewTab').click()
]);

// Work with the new page
await newPage.locator('#someElement').click();

// Close new page
await newPage.close();
```

### Scenario 7: How to Add Assertions (Checks)

```javascript
// Check if element is visible
await expect(page.locator('#element')).toBeVisible();

// Check if element contains text
await expect(page.locator('#message')).toHaveText('Success');

// Check if element is enabled
await expect(page.locator('#button')).toBeEnabled();

// Check if element is checked
await expect(page.locator('#checkbox')).toBeChecked();

// Check if page has URL
await expect(page).toHaveURL('https://example.com/home');
```

---


## ❓ FAQs for Non-Programmers

### Q1: I don't understand what `async` and `await` mean?

**A:** Think of it like cooking:
- `async` = "This recipe takes time"
- `await` = "Wait for this step to finish before moving to next step"

```javascript
// Without await (WRONG)
page.goto('https://example.com');
page.click('#button'); // Might fail - page not loaded yet!

// With await (CORRECT)
await page.goto('https://example.com'); // Wait for page to load
await page.click('#button'); // Now click the button
```

### Q2: What does `const` mean?

**A:** `const` creates a variable that won't change:

```javascript
const username = "testuser"; // This value won't change
```

### Q3: What is `require`?

**A:** It imports code from other files - like opening a recipe book:

```javascript
// Get the LoginPage recipe from login.page.js file
const LoginPage = require('../pages/login.page');
```

### Q4: What does `module.exports` do?

**A:** It shares your code with other files - like sharing a recipe:

```javascript
// At the end of login.page.js
module.exports = LoginPage; // Now other files can use LoginPage
```

### Q5: What is a "locator"?

**A:** A locator is like an address for finding elements on a webpage:

```javascript
// Find element by ID (like house number)
page.locator('#username')

// Find element by name (like person's name)
page.locator('[name="username"]')

// Find button by text (like sign on a shop)
page.getByText('Login')
```

## 📝 Quick Reference Cheat Sheet

### Creating a Page Object

```javascript
class PageName {
  constructor(page) {
    this.page = page;
    // Add elements
    this.element = page.locator('selector');
  }

  // Add actions
  async actionName() {
    await this.element.click();
  }
}

module.exports = PageName;
```

### Creating a Test

```javascript
const { test, expect } = require('@playwright/test');
const PageName = require('../pages/page.page');

test.describe('Test Group Name', () => {
  test('test description', async ({ page }) => {
    const pageName = new PageName(page);
    await pageName.actionName();
    await expect(pageName.element).toBeVisible();
  });
});
```


### Common Actions

```javascript
// Click
await element.click();

// Fill text
await element.fill('text');

// Select dropdown
await element.selectOption('value');

// Check checkbox
await element.check();

// Uncheck checkbox
await element.uncheck();

// Upload file
await element.setInputFiles('path/to/file');

// Take screenshot
await page.screenshot({ path: 'screenshots/name.png' });
```

### Common Assertions

```javascript
// Element visible
await expect(element).toBeVisible();

// Element has text
await expect(element).toHaveText('Expected text');

// Element enabled
await expect(element).toBeEnabled();

// Element checked
await expect(element).toBeChecked();

// Page URL
await expect(page).toHaveURL('expected-url');
```

### Git Commands (For Saving Work)

```bash

#Create and switch to new branch 
git checkout -b <name>

# Check status
git status

# Add files
git add .

# Commit changes
git commit -m "Description of changes"

# Push to repository
git push

#Push new branch to remote
git push -u origin <branch>

# Pull latest changes
git pull

# Undo changes to a file
git restore filename.js
```


*Last Updated: December 11, 2025*