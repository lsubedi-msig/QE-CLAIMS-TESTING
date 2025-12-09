# Reporting Guide

## Available Reporters

This project is configured with multiple reporters for comprehensive test reporting:

1. **HTML Report** - Interactive web-based report
2. **Allure Report** - Enterprise-grade reporting with trends
3. **JSON Report** - Machine-readable test results
4. **JUnit Report** - CI/CD integration
5. **List Reporter** - Console output

---

## HTML Report

### Generate and View
```bash
# Run tests (HTML report is auto-generated)
npx playwright test

# View HTML report
npx playwright show-report
```

### Features
✅ Interactive test results  
✅ Screenshots and videos attached  
✅ Trace files for debugging  
✅ Filterable by status, browser, project  
✅ Test execution timeline  

### Location
`reports/html-report/index.html`

---

## Allure Report

### Generate and View
```bash
# Run tests (generates allure-results)
npx playwright test

# Generate Allure report
npx allure generate allure-results --clean -o allure-report

# Open Allure report in browser
npx allure open allure-report
```

### Features
✅ Beautiful visualizations and graphs  
✅ Test history and trends  
✅ Categorization of failures  
✅ Test suites overview  
✅ Step-by-step execution details  
✅ Attachments (screenshots, videos, logs)  

### Location
`allure-report/index.html`

### Add Allure Annotations in Tests
```javascript
const { test } = require('@playwright/test');
const allure = require('allure-playwright');

test('example test', async ({ page }) => {
  await allure.description('This is a test description');
  await allure.severity('critical');
  await allure.epic('Login Feature');
  await allure.feature('User Authentication');
  await allure.story('Login with valid credentials');
  
  // Your test code here
});
```

---

## JSON Report

### Location
`reports/test-results.json`

### Use Cases
- Custom reporting dashboards
- Data analysis
- Integration with third-party tools
- Automated result processing

---

## JUnit Report

### Location
`reports/junit-results.xml`

### Use Cases
- CI/CD integration (Jenkins, GitLab CI, Azure DevOps)
- Test result publishing
- Quality gates

---

## Screenshots & Videos

### Configuration
Already configured in `playwright.config.js`:
```javascript
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
}
```

### Screenshot Options
- `'on'` - Take screenshot for all tests
- `'off'` - No screenshots
- `'only-on-failure'` - Only for failed tests (default)

### Video Options
- `'on'` - Record all tests
- `'off'` - No recording
- `'retain-on-failure'` - Keep videos only for failures (default)
- `'on-first-retry'` - Record when retrying

### Manual Screenshot in Test
```javascript
test('example', async ({ page }) => {
  await page.screenshot({ path: 'screenshots/custom-screenshot.png' });
});
```

---

## Running Tests with Reports

### Run All Tests
```bash
npx playwright test
```

### Run Specific Test File
```bash
npx playwright test tests/login.spec.js
```

### Run in Headed Mode
```bash
npx playwright test --headed
```

### Run with Debug
```bash
npx playwright test --debug
```

### Run Specific Browser
```bash
npx playwright test --project=chromium
```

---

## CI/CD Integration

### GitHub Actions Example
```yaml
- name: Run Playwright tests
  run: npx playwright test

- name: Generate Allure Report
  run: npx allure generate allure-results --clean -o allure-report

- name: Upload HTML Report
  uses: actions/upload-artifact@v3
  with:
    name: playwright-report
    path: reports/html-report/
```

---

## Cleaning Up Reports

```bash
# Clean all reports and results
Remove-Item -Path reports, allure-results, allure-report, test-results, screenshots, videos -Recurse -Force -ErrorAction SilentlyContinue
```

---

## Best Practices

✅ Run `npx playwright show-report` after every test run  
✅ Use Allure for stakeholder reporting  
✅ Keep screenshots/videos only for failures to save space  
✅ Archive reports in CI/CD for historical tracking  
✅ Use JSON reports for custom dashboards  
✅ Share HTML reports with team members  

---

## Troubleshooting

### Allure command not found
```bash
npm install -D allure-commandline
```

### Reports not generating
Check `playwright.config.js` reporter configuration

### Large file sizes
Configure video/screenshot settings to 'only-on-failure'
