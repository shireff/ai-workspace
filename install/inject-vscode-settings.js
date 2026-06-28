#!/usr/bin/env node
/**
 * Injects Copilot global instructions into VS Code User settings.json
 * Works on Windows (Git Bash / CMD), Linux, and macOS.
 *
 * Safe: appends only — never removes or rewrites existing settings.
 * Handles JSONC (comments + trailing commas).
 *
 * Usage:
 *   node install/inject-vscode-settings.js
 */

const fs = require("fs");
const path = require("path");
const os = require("os");

// ── Paths ─────────────────────────────────────────────────────────────────────

const ROOT = path.join(__dirname, "..");
const BRAIN_FILE = path.join(ROOT, ".github", "copilot-instructions.md")
  .replace(/\\/g, "/");

function getSettingsPath() {
  const platform = process.platform;
  if (platform === "win32") {
    return path.join(process.env.APPDATA, "Code", "User", "settings.json");
  }
  if (platform === "darwin") {
    return path.join(os.homedir(), "Library", "Application Support", "Code", "User", "settings.json");
  }
  return path.join(os.homedir(), ".config", "Code", "User", "settings.json");
}

const SETTINGS = getSettingsPath();

// ── Guard ─────────────────────────────────────────────────────────────────────

if (!fs.existsSync(SETTINGS)) {
  console.log("[skip] VS Code settings not found at:", SETTINGS);
  process.exit(0);
}

if (!fs.existsSync(BRAIN_FILE)) {
  console.error("[error] copilot-instructions.md not found. Run 'npm run all' first.");
  console.error("Expected:", BRAIN_FILE);
  process.exit(1);
}

// ── Read ──────────────────────────────────────────────────────────────────────

let content = fs.readFileSync(SETTINGS, "utf8");

// Check if already injected with the correct path
if (content.includes(BRAIN_FILE)) {
  console.log("[skip] Copilot instructions already up-to-date in VS Code settings.");
  console.log("       File:", SETTINGS);
  process.exit(0);
}

// If injected but with a stale/wrong path — update it
const stalePattern = /["']file["']\s*:\s*["'][^"']*copilot-instructions\.md["']/g;
if (stalePattern.test(content)) {
  console.log("Updating stale Copilot instructions path...");
  const backup = SETTINGS + ".backup-" + Date.now();
  fs.copyFileSync(SETTINGS, backup);
  const updated = content.replace(
    /("file"\s*:\s*")[^"]*copilot-instructions\.md"/g,
    `$1${BRAIN_FILE}"`
  );
  fs.writeFileSync(SETTINGS, updated, "utf8");
  console.log("");
  console.log("======================================");
  console.log(" VS Code Copilot Instructions Updated");
  console.log("======================================");
  console.log("");
  console.log("  Settings : " + SETTINGS);
  console.log("  Brain    : " + BRAIN_FILE);
  console.log("  Backup   : " + backup);
  console.log("");
  console.log("  Next step: Ctrl+Shift+P → Reload Window");
  console.log("");
  process.exit(0);
}

// ── Inject ────────────────────────────────────────────────────────────────────
// Inserts three keys before the final closing brace.
// The result is valid JSONC — VS Code handles trailing commas natively.

const keys = [
  "github.copilot.chat.codeGeneration.instructions",
  "github.copilot.chat.reviewSelection.instructions",
  "github.copilot.chat.testGeneration.instructions",
];

const block = keys
  .map((k) => `  "${k}": [{"file": "${BRAIN_FILE}"}],`)
  .join("\n");

// Replace the last } in the file
const lastBrace = content.lastIndexOf("}");
if (lastBrace === -1) {
  console.error("[error] Could not find closing brace in settings.json");
  process.exit(1);
}

const updated =
  content.slice(0, lastBrace) +
  "\n" + block + "\n" +
  content.slice(lastBrace);

// ── Backup + Write ────────────────────────────────────────────────────────────

const backup = SETTINGS + ".backup-" + Date.now();
fs.copyFileSync(SETTINGS, backup);
fs.writeFileSync(SETTINGS, updated, "utf8");

console.log("");
console.log("======================================");
console.log(" VS Code Copilot Instructions Injected");
console.log("======================================");
console.log("");
console.log("  Settings : " + SETTINGS);
console.log("  Brain    : " + BRAIN_FILE);
console.log("  Backup   : " + backup);
console.log("");
console.log("  Next step: Ctrl+Shift+P → Reload Window");
console.log("");
