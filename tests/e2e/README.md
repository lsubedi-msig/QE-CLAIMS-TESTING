# End-to-End (E2E) Tests

## What are E2E Tests?

E2E tests simulate **real user scenarios** from start to finish. They test the complete workflow as a user would experience it.

## Characteristics:
- 🎬 **Complete Workflows** - Tests entire user journeys
- ⏰ **Longer Duration** - Can take 1-2 hours
- 🌐 **Multi-System** - May involve multiple pages/systems
- 👤 **User Perspective** - Tests like a real user

## Examples:
- Complete claim lifecycle: Create → Submit → Approve → Close
- User registration to first claim submission
- Admin workflow: Create user → Assign role → Manage claims
- Payment processing from claim to settlement

## How to Run:
```bash
npm run test:e2e
```

## When to Run:
- Before major releases
- Monthly comprehensive testing
- After integration of new modules
- Pre-production validation
