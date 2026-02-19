# 1Password CLI - AI Agent Guide

This CLI provides programmatic access to the 1Password Secrets/Connect API.

## Quick Start for AI Agents

```bash
1password config set --token YOUR_CONNECT_TOKEN
1password config set --base-url https://your-connect-server.example.com
1password vaults list
```

## Available Commands

### config
- `1password config set --token <token>` - Set Connect API token
- `1password config set --base-url <url>` - Set Connect server URL
- `1password config get <key>` - Get a config value
- `1password config list` - List all config values

### vaults
- `1password vaults list` - List all vaults
- `1password vaults get <vault-id>` - Get vault details

### items
- `1password items list <vault-id>` - List items in a vault
- `1password items list <vault-id> --filter <query>` - Filter items by title
- `1password items get <vault-id> <item-id>` - Get item details
- `1password items create <vault-id> --title <title> --category <category>` - Create item
- `1password items update <vault-id> <item-id> --title <title>` - Update item
- `1password items delete <vault-id> <item-id>` - Delete item

### files
- `1password files list <vault-id> <item-id>` - List files on an item
- `1password files get <vault-id> <item-id> <file-id>` - Get file metadata

## Output Format

All commands output formatted tables by default. Use `--json` flag for machine-readable JSON output.

```bash
1password vaults list --json
1password items get <vault-id> <item-id> --json
```

## Authentication

This CLI uses 1Password Connect API tokens. You need a 1Password Connect server running and a token configured.
