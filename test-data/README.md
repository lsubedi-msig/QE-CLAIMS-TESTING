# Test Data Folder

## Purpose
This folder contains **test data files** used by your automated tests - configurations, user credentials, mock data, etc.

## What to Store Here
- JSON files with test data
- CSV files for data-driven testing
- Environment-specific configurations
- Mock API responses
- User credentials (non-sensitive, use environment variables for sensitive data)
- Test datasets

## Example Structure
```
test-data/
├── users.json             # User test data
├── products.json          # Product information
├── test-config.json       # Test configurations
└── mock-responses/        # Mock API responses
    └── orders.json
```

## Best Practices
- Use JSON format for structured data
- Don't commit sensitive credentials (use .env files instead)
- Keep data organized by feature or module
- Use descriptive file names
- Consider data-driven testing for scenarios with multiple input variations

## Security Note
⚠️ **Never commit sensitive data like real passwords or API keys!** Use environment variables or secure vaults for sensitive information.
