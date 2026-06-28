const fs = require("fs");
const os = require("os");
const path = require("path");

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

const KEYS_TO_REMOVE = [
  "github.copilot.chat.codeGeneration.instructions",
  "github.copilot.chat.reviewSelection.instructions",
  "github.copilot.chat.testGeneration.instructions",
  "cody.chat.preInstruction",
];

const content = fs.readFileSync(SETTINGS, "utf8");
const lines = content.split("\n");

const cleaned = lines.filter(function(line) {
  for (var i = 0; i < KEYS_TO_REMOVE.length; i++) {
    if (line.indexOf(KEYS_TO_REMOVE[i]) !== -1) return false;
  }
  return true;
}).join("\n");

const backup = SETTINGS + ".backup-remove-" + Date.now();
fs.copyFileSync(SETTINGS, backup);
fs.writeFileSync(SETTINGS, cleaned, "utf8");

console.log("");
console.log("======================================");
console.log(" VS Code injections removed");
console.log("======================================");
console.log("");
console.log("  Removed: " + KEYS_TO_REMOVE.length + " keys");
console.log("  Backup : " + backup);
console.log("");
console.log("  Next step: Ctrl+Shift+P -> Reload Window");
console.log("");
