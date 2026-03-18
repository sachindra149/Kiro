# Project Structure

## Current Organization
```
.
├── .kiro/                    # Kiro AI assistant configuration
│   └── steering/            # AI guidance and project conventions
│       ├── product.md       # Product overview and purpose
│       ├── tech.md          # Technology stack and commands
│       └── structure.md     # This file - project organization
```

## Kiro Configuration Structure
- `.kiro/steering/` - Contains markdown files that guide AI behavior
- `.kiro/settings/` - Configuration files (mcp.json for MCP servers)
- `.kiro/hooks/` - Automated workflow triggers

## Recommended Project Structure
As this workspace grows, consider organizing projects with these patterns:

### For Web Applications
```
src/                         # Source code
├── components/              # Reusable UI components
├── pages/                   # Application pages/routes
├── utils/                   # Utility functions
├── styles/                  # CSS/styling files
└── assets/                  # Static assets

tests/                       # Test files
docs/                        # Documentation
config/                      # Configuration files
```

### For Backend Services
```
src/
├── controllers/             # Request handlers
├── models/                  # Data models
├── services/                # Business logic
├── middleware/              # Request middleware
├── routes/                  # API routes
└── utils/                   # Utility functions

tests/                       # Test files
config/                      # Configuration files
```

## File Naming Conventions
- Use kebab-case for file names: `user-service.js`
- Use PascalCase for component files: `UserProfile.jsx`
- Use lowercase for configuration files: `package.json`, `readme.md`
- Prefix test files with the component name: `user-service.test.js`

## Directory Guidelines
- Keep related files together
- Separate concerns into different directories
- Use descriptive directory names
- Avoid deeply nested structures (max 3-4 levels)
- Place shared utilities in a common location