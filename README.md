> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# 1Password CLI

Production-ready CLI for 1Password Secrets/Connect API.

## Installation

```bash
npm install -g @ktmcp-cli/1password
```

## Configuration

```bash
1password config set --token YOUR_CONNECT_TOKEN
1password config set --base-url https://your-connect-server.example.com
```

## Usage

### Vaults

```bash
# List all vaults
1password vaults list

# Get vault details
1password vaults get <vault-id>
```

### Items

```bash
# List items in a vault
1password items list <vault-id>

# Filter items by title
1password items list <vault-id> --filter "database"

# Get a specific item
1password items get <vault-id> <item-id>

# Create a new item
1password items create <vault-id> --title "My Login" --category LOGIN \
  --fields '[{"label":"username","value":"myuser","type":"STRING"},{"label":"password","value":"secret","type":"CONCEALED"}]'

# Update an item
1password items update <vault-id> <item-id> --title "Updated Title"

# Delete an item
1password items delete <vault-id> <item-id>
```

### Files

```bash
# List files attached to an item
1password files list <vault-id> <item-id>

# Get file metadata
1password files get <vault-id> <item-id> <file-id>
```

### Configuration

```bash
# Set a config value
1password config set --token YOUR_TOKEN

# Get a config value
1password config get token

# List all config
1password config list
```

## JSON Output

All commands support `--json` flag for machine-readable output:

```bash
1password vaults list --json
1password items get <vault-id> <item-id> --json
```

## License

MIT
