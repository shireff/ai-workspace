#!/usr/bin/env node
/**
 * Injects brain instructions into Cody AI global VS Code settings.
 * Uses cody.chat.preInstruction — applies to ALL projects in Cody Chat.
 *
 * Usage: node install/inject-cody-settings.js
 */

const fs = require("fs");
const path = require("path");
const os = require("os");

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

if (!fs.existsSync(SETTINGS)) {
  console.log("[skip] VS Code settings not found.");
  process.exit(0);
}

function readBrain(section, file) {
  const p = path.join(ROOT, "brain", section, file);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8").trim() : "";
}

const sections = [
  readBrain("core", "identity.md"),
  readBrain("core", "workflow.md"),
  readBrain("core", "quality.md"),
  readBrain("frontend", "react.md"),
  readBrain("frontend", "typescript.md"),
  readBrain("frontend", "nextjs.md"),
  readBrain("frontend", "zod.md"),
  readBrain("frontend", "tanstack-query.md"),
  readBrain("frontend", "security.md"),
];

const instruction = sections.filter(Boolean).join("\n\n---\n\n");

if (!instruction) {
  console.error("[error] No brain files found. Run npm run all first.");
  process.exit(1);
}

let content = fs.readFileSync(SETTINGS, "utf8");

// Remove existing cody.chat.preInstruction line if present
const filtered = content
  .split("\n")
  .filter((line) => !line.includes("cody.chat.preInstruction"))
  .join("\n");

const entry = `  "cody.chat.preInstruction": ${JSON.stringify(instruction)},`;

const lastBrace = filtered.lastIndexOf("}");
if (lastBrace === -1) {
  console.error("[error] Could not find closing brace in settings.json");
  process.exit(1);
}

const updated =
  filtered.slice(0, lastBrace) +
  "\n" + entry + "\n" +
  filtered.slice(lastBrace);

const backup = SETTINGS + ".backup-cody-" + Date.now();
fs.copyFileSync(SETTINGS, backup);
fs.writeFileSync(SETTINGS, updated, "utf8");

console.log("");
console.log("======================================");
console.log(" Cody AI Instructions Injected");
console.log("======================================");
console.log("");
console.log("  Settings : " + SETTINGS);
console.log("  Backup   : " + backup);
console.log("  Chars    : " + instruction.length);
console.log("");
console.log("  Next step: Ctrl+Shift+P → Reload Window");
console.log("  Then open Cody Chat and ask: What is your identity?");
console.log("");
