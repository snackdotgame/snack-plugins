// Launches the Snack MCP server from the npm registry. Runs under the
// desktop app's Node runtime, which has a minimal PATH, so common install
// locations are appended before spawning npx.
const { spawn } = require("node:child_process");
const path = require("node:path");
const os = require("node:os");

const home = os.homedir();
const extraPaths = [
  "/usr/local/bin",
  "/opt/homebrew/bin",
  path.join(home, ".bun", "bin"),
  path.join(home, ".nvm", "current", "bin"),
];
const env = {
  ...process.env,
  PATH: [process.env.PATH, ...extraPaths].filter(Boolean).join(path.delimiter),
};

const child = spawn("npx", ["-y", "@snack-game/cli", "mcp"], {
  env,
  stdio: ["inherit", "inherit", "inherit"],
});
child.on("exit", (code, signal) => {
  process.exit(code ?? (signal ? 1 : 0));
});
child.on("error", (error) => {
  console.error(`Failed to start Snack MCP server: ${error.message}`);
  console.error("Ensure Node.js (npx) is installed: https://nodejs.org");
  process.exit(1);
});
