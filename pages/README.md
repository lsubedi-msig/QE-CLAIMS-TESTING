# Pages Folder

## Purpose
This folder contains **Page Object Model (POM)** classes. Each file represents a page or component of the application under test.

## What to Store Here
- Page object classes that encapsulate page elements (locators) and page actions (methods)
- Each page class should represent a single page or logical component of your application
- Common page methods like navigation, form filling, button clicks, etc.

## Example Structure
```
pages/
├── login.page.js          # Login page object
├── home.page.js           # Home page object
├── product.page.js        # Product page object
└── checkout.page.js       # Checkout page object
```

## Best Practices
- One class per page or component
- Use descriptive method names (e.g., `clickLoginButton()`, `fillUsername()`)
- Keep locators within the page class
- Return page objects for method chaining when appropriate
- Avoid test assertions in page objects (assertions belong in tests)
