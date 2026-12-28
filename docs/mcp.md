---
sidebar_position: 2
title: 🤖 MCP Server
description: Connect AI coding agents to the Koval UI documentation via Model Context Protocol (MCP).
---

# 🤖 MCP Server

Koval UI documentation is available as a remote [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server. Connecting your AI coding assistant lets it search and read up-to-date Koval UI guides, component APIs, theming docs, and examples directly while you work.

:::info[Endpoint details]

- **URL:** `https://koval.support/mcp`
- **Server name:** `koval-ui`
- **Transport:** Streamable HTTP (no authentication required)

:::

:::tip[Quick install]

Use the **Install MCP** button in the top navigation bar to pick your AI tool and copy a ready-to-use command or configuration snippet.

:::

## Connect your AI agent

### Google Antigravity

Add the server to `~/.gemini/config/mcp_config.json` (or open **Additional Options (`...`) → MCP Servers** in Antigravity):

```json title="~/.gemini/config/mcp_config.json"
{
  "mcpServers": {
    "koval-ui": {
      "url": "https://koval.support/mcp"
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport http koval-ui https://koval.support/mcp
```

Add `--scope user` to enable it across all projects, or `--scope project` to save it to `.mcp.json` in your repository.

### Cursor

Add the server to `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (project):

```json title=".cursor/mcp.json"
{
  "mcpServers": {
    "koval-ui": {
      "url": "https://koval.support/mcp"
    }
  }
}
```

### VS Code

Add it via the CLI:

```bash
code --add-mcp '{"name":"koval-ui","type":"http","url":"https://koval.support/mcp"}'
```

Or add it to `.vscode/mcp.json` in your workspace (note that VS Code uses `servers` instead of `mcpServers`):

```json title=".vscode/mcp.json"
{
  "servers": {
    "koval-ui": {
      "type": "http",
      "url": "https://koval.support/mcp"
    }
  }
}
```

### Codex

```bash
codex mcp add --url https://koval.support/mcp koval-ui
```

Or configure it in `~/.codex/config.toml`:

```toml title="~/.codex/config.toml"
[mcp_servers.koval-ui]
url = "https://koval.support/mcp"
```

### Gemini CLI

```bash
gemini mcp add --transport http koval-ui https://koval.support/mcp
```

### Windsurf

Add the server to `~/.codeium/windsurf/mcp_config.json`:

```json title="~/.codeium/windsurf/mcp_config.json"
{
  "mcpServers": {
    "koval-ui": {
      "serverUrl": "https://koval.support/mcp"
    }
  }
}
```

### Claude Desktop and claude.ai

Add `https://koval.support/mcp` as a custom connector in **Settings → Connectors**.

If you prefer a config file setup in Claude Desktop, connect through `mcp-remote`:

```json title="claude_desktop_config.json"
{
  "mcpServers": {
    "koval-ui": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://koval.support/mcp"]
    }
  }
}
```

### Other MCP clients

Any MCP client supporting the Streamable HTTP transport can connect directly to `https://koval.support/mcp` without authentication or extra headers.

## Available tools and skills

Once connected, your AI agent can use:

- **`docs_search`** — Searches all Koval UI documentation pages and returns ranked matches with snippets and links.
- **`docs_fetch`** — Retrieves the full Markdown content of a specific documentation page by URL or route.
- **`docs-research` skill** (`skill://docs-research/SKILL.md`) — Provides built-in research instructions so compatible agents search, fetch full pages, and cite Koval UI docs accurately.

## Example prompts

After connecting the server, try asking your agent questions like:

- _"How do I set up Koval UI `Provider` with `themePodil` and the Rubik font?"_
- _"Show me how to use Koval UI inputs with `react-hook-form` validation."_
- _"How do I configure column pinning and custom cells in Koval UI `DataTable`?"_
- _"How can I create a custom theme for Koval UI?"_

## Verify the endpoint

You can check that the MCP server is online and see how many documentation pages are indexed:

```bash
curl https://koval.support/mcp
```

A healthy response returns JSON with `"initialized": true` and the current `docCount`.
