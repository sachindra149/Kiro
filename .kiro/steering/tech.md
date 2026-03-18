# Technology Stack

## Platform
- **Operating System**: Windows (win32)
- **Shell**: PowerShell/CMD
- **AI Assistant**: Kiro IDE integration

## Development Environment
- Kiro AI-powered development environment
- Autonomous and supervised coding modes available
- Integrated chat context with file/folder references

## Common Commands
Since this is a new workspace, specific build/test commands will depend on the technology stack chosen for individual projects.

### General Development Commands (Windows)
```powershell
# List files and directories
Get-ChildItem

# Create new directory
New-Item -ItemType Directory -Path <dirname>

# Copy files
Copy-Item <source> <destination>

# View file content
Get-Content <filename>

# Search in files
Select-String -Path *.* -Pattern "<search_term>"
```

## Project Setup Guidelines
- Use Kiro's autonomous modes for rapid scaffolding
- Leverage steering files for project-specific conventions
- Utilize MCP (Model Context Protocol) for external tool integration
- Configure hooks for automated workflows (testing, linting, etc.)

## Best Practices
- Keep steering rules updated as project evolves
- Use #File and #Folder context in Kiro chat
- Implement appropriate hooks for repetitive tasks
- Follow security best practices in all recommendations