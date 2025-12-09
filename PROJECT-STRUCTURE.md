# Project Structure Overview

This Playwright automation project follows the **Page Object Model (POM)** design pattern for better code organization and maintainability.

## Folder Structure

```
Playwright-tutorial/
├── pages/              # Page Object classes
├── tests/              # Test specification files
├── fixtures/           # Custom fixtures and test setup
├── utils/              # Helper functions and utilities
├── test-data/          # Test data (JSON, CSV files)
├── test-results/       # Auto-generated test results
├── playwright.config.js
└── package.json
```

## Quick Start for Team Members

### Understanding the Structure

Each folder contains a `README.md` file that explains:
- What the folder is for
- What files should go there
- Best practices for that folder

**Please read the README in each folder before adding files!**

### Running Tests

```bash
# Run all tests
npx playwright test

# Run a specific test file
npx playwright test tests/login.spec.js

# Run tests in headed mode (see browser)
npx playwright test --headed

# Run tests in debug mode
npx playwright test --debug
```

### Viewing Test Results

```bash
# View HTML report
npx playwright show-report
```

## Page Object Model (POM) Pattern

### What is POM?

Page Object Model is a design pattern where:
- Each web page is represented as a class
- Page elements (locators) are defined as properties
- Page actions are defined as methods
- Tests use these page objects instead of directly interacting with elements

### Benefits of POM

✅ **Better Maintainability**: If a UI element changes, update it in one place (the page object)  
✅ **Code Reusability**: Same page methods can be used across multiple tests  
✅ **Readability**: Tests read like user stories  
✅ **Reduced Duplication**: No repetitive locator definitions  

### Example: Without POM vs With POM

**Without POM (Not Recommended):**
```javascript
test('login test', async ({ page }) => {
  await page.locator('#username').fill('user@example.com');
  await page.locator('#password').fill('pass123');
  await page.locator('button[type="submit"]').click();
});
```

**With POM (Recommended):**
```javascript
test('login test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('user@example.com', 'pass123');
});
```

## Creating a New Test

1. **Create a page object** in `pages/` folder (e.g., `checkout.page.js`)
2. **Add test data** in `test-data/` folder if needed (e.g., `products.json`)
3. **Write your test** in `tests/` folder (e.g., `checkout.spec.js`)
4. **Use helper functions** from `utils/` if needed

## Best Practices

- ✅ Keep tests independent and isolated
- ✅ Use descriptive test names
- ✅ One assertion concept per test
- ✅ Use page objects, don't put locators in tests
- ✅ Don't commit sensitive data (use environment variables)
- ✅ Run tests locally before committing

## Need Help?

- Check the README.md file in each folder
- Review example files: `pages/login.page.js` and `tests/login.spec.js`
- Refer to [Playwright Documentation](https://playwright.dev)

---

**Happy Testing! 🎭**
