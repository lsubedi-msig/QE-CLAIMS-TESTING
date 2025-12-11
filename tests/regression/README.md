# Regression Tests

## What are Regression Tests?

Regression tests are **comprehensive tests** that verify existing functionality still works after code changes. They ensure new features didn't break old features.

## Characteristics:
- 🔄 **Comprehensive** - Tests all major features
- ⏱️ **Moderate Duration** - Can take 30-60 minutes
- 🎯 **Feature Coverage** - Tests both happy and unhappy paths
- 📊 **Detailed Validation** - Includes edge cases

## Examples:
- Login with valid and invalid credentials
- Create, edit, delete claims
- Verify validation messages
- Test all navigation flows
- Check permissions and access control

## How to Run:
```bash
npm run test:regression
```

## When to Run:
- Before major releases
- Weekly test runs
- After bug fixes
- Before production deployment
