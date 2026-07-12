---
name: snack-build-games
description: Create, run, and publish a multiplayer web game on Snack.Game. Use when the user wants to build a multiplayer or web game, mentions Snack.Game, or asks to publish a game.
---

# Build multiplayer games with Snack

Snack.Game hosts vibe-coded multiplayer web games. Creators write a normal web
project — `src/client.ts` owns presentation (any browser stack: Three.js,
PixiJS, Phaser, Canvas, plain TypeScript), `src/server.ts` owns game authority
and runs in a restricted server runtime — and Snack owns networking, player
lifecycle, message delivery, hosting, and publishing.

## Create a project

```sh
npx -y @snack-game/cli new my-game --name "My Game"
cd my-game
<package manager> install
```

The generated project includes `AGENTS.md`/`CLAUDE.md` with the full runtime
contract, bundled skills for multiplayer patterns, and MCP configs
(`.mcp.json`, `opencode.json`) that expose Snack tools automatically.

## Snack MCP tools

If the `snack` MCP server is connected (this plugin provides it), prefer its
tools: `scaffold`, `validate` (checks the server bundle builds — use it as
the fast feedback loop while editing), `dev` (start/status/stop the local dev
session), `push` (upload an immutable version), `publish` (make a version
public), `versions`, and `auth_status`.

Auth is automatic: the first tool that needs it opens the user's browser to
approve the CLI, then completes on its own. If the browser cannot be opened,
give the user the verification URL from the tool result.

## Run and test locally

Run the project's `dev` script (or the `dev` MCP tool). Test gameplay through
the Snack host shell at `http://127.0.0.1:3030/` — never through the bare
Vite port, which lacks the Snack launch envelope.

## Publish

`push` uploads a new version; `publish` makes it public at its snack.game
page. Both work from the MCP tools or the CLI (`npx snack push`,
`npx snack publish`).

## Without this plugin's MCP server

Register it directly:

- Claude Code: `claude mcp add snack -- npx -y @snack-game/cli mcp`
- Codex: `codex mcp add snack -- npx -y @snack-game/cli mcp`
- OpenCode: add to `opencode.json`:
  `{ "mcp": { "snack": { "type": "local", "command": ["npx", "snack", "mcp"] } } }`
