---
sidebar_position: 2
title: 🤖 MCP Server
description: Connect AI coding assistants to Koval UI documentation via Model Context Protocol (MCP).
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 🤖 MCP Server

Koval UI hosts a public [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server so AI coding assistants can look up current `koval-ui` component props, form validation patterns, `DataTable` options, and theme tokens directly from the official docs instead of guessing APIs.

| Property        | Value                                        |
| --------------- | -------------------------------------------- |
| **Endpoint**    | `https://koval.support/mcp`                  |
| **Server name** | `koval-ui`                                   |
| **Transport**   | Streamable HTTP (no authentication required) |

## Setup

<ForHumans>

Pick your AI tool below, or use the **Install MCP** menu in the top navigation bar to copy a ready-to-use snippet for 15+ supported clients.

</ForHumans>

<Tabs groupId="mcp-client">
<TabItem value="antigravity" label="Antigravity">

Open **Additional Options (`...`) → MCP Servers** in Google Antigravity, or add the server to `~/.gemini/config/mcp_config.json`:

```json title="~/.gemini/config/mcp_config.json"
{
  "mcpServers": {
    "koval-ui": {
      "url": "https://koval.support/mcp"
    }
  }
}
```

</TabItem>
<TabItem value="claude-code" label="Claude Code">

```bash
claude mcp add --transport http koval-ui https://koval.support/mcp
```

Add `--scope user` to enable it across all projects, or `--scope project` to save it to `.mcp.json` in your repository.

</TabItem>
<TabItem value="cursor" label="Cursor">

Add the server to `.cursor/mcp.json` in your project (or `~/.cursor/mcp.json` globally):

```json title=".cursor/mcp.json"
{
  "mcpServers": {
    "koval-ui": {
      "type": "http",
      "url": "https://koval.support/mcp"
    }
  }
}
```

</TabItem>
<TabItem value="vscode" label="VS Code">

Add via the VS Code CLI:

```bash
code --add-mcp '{"name":"koval-ui","type":"http","url":"https://koval.support/mcp"}'
```

Or save it to `.vscode/mcp.json` in your workspace (VS Code uses `servers` as the root key):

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

</TabItem>
<TabItem value="codex" label="Codex">

```bash
codex mcp add --url https://koval.support/mcp koval-ui
```

Or add it to `~/.codex/config.toml`:

```toml title="~/.codex/config.toml"
[mcp_servers.koval-ui]
url = "https://koval.support/mcp"
```

</TabItem>
<TabItem value="gemini-cli" label="Gemini CLI">

```bash
gemini mcp add --transport http koval-ui https://koval.support/mcp
```

</TabItem>
<TabItem value="other" label="Other">

- **Windsurf** — Add `"koval-ui": {"serverUrl": "https://koval.support/mcp"}` under `"mcpServers"` in `~/.codeium/windsurf/mcp_config.json`.
- **Claude Desktop & claude.ai** — Add `https://koval.support/mcp` in **Settings → Connectors**.
- **Other MCP clients** — Connect any Streamable HTTP client directly to `https://koval.support/mcp` without authentication or custom headers.

</TabItem>
</Tabs>

## What it provides

Once connected, your assistant automatically discovers Koval UI's documentation tools:

- **`docs_search`** — Full-text search across Koval UI component guides, form integrations (`react-hook-form`, `Formik`, native HTML validation), `DataTable` documentation, and theming guides.
- **`docs_fetch`** — Fetches the clean Markdown and code examples for any documentation page or `#section` on demand.
- **`docs-research` skill** — Built-in guidance for compatible agents to search and read relevant Koval UI docs before generating code, keeping suggested props and imports accurate.

## Example prompts

After connecting the server, try asking your agent questions like:

- _"How do I set up Koval UI `Provider` with `themePodil` and the Rubik font?"_
- _"Show me how to use Koval UI inputs with `react-hook-form` validation."_
- _"How do I configure column pinning and custom cells in Koval UI `DataTable`?"_
- _"How can I create a custom theme for Koval UI?"_
