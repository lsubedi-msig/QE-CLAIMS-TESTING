# Utils Folder

## Purpose
This folder contains **utility/helper functions** that provide common functionality used across tests and page objects.

## What to Store Here
- Helper functions for common operations (date formatting, string manipulation, etc.)
- API helpers for backend testing
- Custom wait functions
- Data generators
- File reading/writing utilities
- Custom assertions or validation functions

## Example Structure
```
utils/
├── date.helper.js         # Date/time utility functions
├── api.helper.js          # API request helpers
├── data.generator.js      # Random data generation
└── file.helper.js         # File operations
```

## Best Practices
- Keep functions pure and reusable
- Document function parameters and return values
- Group related utilities in the same file
- Export functions that can be imported where needed
