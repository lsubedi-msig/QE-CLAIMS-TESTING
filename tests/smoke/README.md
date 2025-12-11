# Smoke Tests

## What are Smoke Tests?

Smoke tests are **quick, basic tests** that verify the most critical functionality of the application. Think of them as a "sanity check" to ensure the application is stable enough for further testing.

## Characteristics:
- ⚡ **Fast** - Should complete in 5-10 minutes
- 🎯 **Critical Path** - Tests core features only
- 🔥 **High Priority** - Must pass before any deployment
- 📋 **Basic Validation** - Happy path scenarios

## Examples:
- Login with valid credentials
- Navigate to main pages
- Create a basic claim
- Verify home page loads

## How to Run:
```bash
npm run test:smoke
```

## When to Run:
- After every deployment
- Before starting detailed testing
- After major code changes
- In CI/CD pipeline (first stage)
