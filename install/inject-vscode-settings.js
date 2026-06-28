#!/usr/bin/env node
/**
 * Injects Copilot global instructions into VS Code User settings.json
 * Uses inline `text` (not `file`) so instructions apply to ALL projects.
 *
 * Safe: backs up before writing. Idempotent: updates stale entries.
 *
 * Usage:
 *   node install/inject-vscode-settings.js
 *   npm run inject-vscode
 */

const fs = require("fs");
const path = require("path");
const os = require("os");

// ── Paths ─────────────────────────────────────────────────────────────────────

const ROOT = path.join(__dirname, "..");

function getSettingsPath() {
  if (process.platform === "win32") {
    return path.join(process.env.APPDATA, "Code", "User", "settings.json");
  }
  if (process.platform === "darwin") {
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

// ── Build inline instruction text from brain core files ───────────────────────
// We use a compact summary instead of the full 1200-line file
// so it fits cleanly in the settings JSON without hitting any size limits.

const brainCore = path.join(ROOT, "brain");

function readBrainSection(section, file) {
  const p = path.join(brainCore, section, file);
  if (!fs.existsSync(p)) return "";
  return fs.readFileSync(p, "utf8").trim();
}

// Pull the most important sections for identity + behavior
const identityText = readBrainSection("core", "identity.md");
const workflowText = readBrainSection("core", "workflow.md");
const qualityText  = readBrainSection("core", "quality.md");
const reactText    = readBrainSection("frontend", "react.md");
const tsText       = readBrainSection("frontend", "typescript.md");
const nextjsText   = readBrainSection("frontend", "nextjs.md");

const INSTRUCTIONS = [
  identityText,
  workflowText,
  qualityText,
  reactText,
  tsText,
  nextjsText,
]
  .filter(Boolean)
  .join("\n\n---\n\n");

if (!INSTRUCTIONS) {
  console.error("[error] Could not read brain files. Run 'npm run all' first.");
  process.exit(1);
}

// ── Read and update settings ──────────────────────────────────────────────────

let content = fs.readFileSync(SETTINGS, "utf8");

const SENTINEL = "AI-Workspace brain instructions";
const alreadyInjected = content.includes(SENTINEL);

const instructionEntry = JSON.stringify([{ text: `${SENTINEL}\n\n${INSTRUCTIONS}` }]);

const keys = [
  "github.copilot.chat.codeGeneration.instructions",
  "github.copilot.chat.reviewSelection.instructions",
  "github.copilot.chat.testGeneration.instructions",
];

// ── Backup ────────────────────────────────────────────────────────────────────

const backup = SETTINGS + ".backup-" + Date.now();
fs.copyFileSync(SETTINGS, backup);

// ── Remove any existing copilot instruction keys (file or text) ───────────────
// Strip lines containing these keys so we can rewrite cleanly
const lines = content.split("\n");
const filtered = [];
let skipNext = false;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const isKey = keys.some((k) => line.includes(k));

  if (isKey) {
    // Skip this key line — it ends with ],
    skipNext = false;
    continue;
  }
  filtered.push(line);
}

content = filtered.join("\n");

// ── Inject before final closing brace ────────────────────────────────────────

const lastBrace = content.lastIndexOf("}");
if (lastBrace === -1) {
  console.error("[error] Could not find closing brace in settings.json");
  process.exit(1);
}

const block = keys.map((k) => `  "${k}": ${instructionEntry},`).join("\n");

const updated =
  content.slice(0, lastBrace) +
  "\n" + block + "\n" +
  content.slice(lastBrace);

fs.writeFileSync(SETTINGS, updated, "utf8");

// ── Report ────────────────────────────────────────────────────────────────────

console.log("");
console.log("======================================");
console.log(" VS Code Copilot Instructions Injected");
console.log("======================================");
console.log("");
console.log("  Mode     : inline text (applies to ALL projects)");
console.log("  Settings : " + SETTINGS);
console.log("  Backup   : " + backup);
console.log("  Sections : identity, workflow, quality, react, typescript, nextjs");
console.log("");
console.log("  Next step: Ctrl+Shift+P → Reload Window");
console.log("");
