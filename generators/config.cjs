const path = require("path");

const root = process.cwd();

const brainRoot = path.join(root, "brain");
const distRoot = path.join(root, "dist");

// Workspace root is one level above the package/ directory.
// Used to write copilot-instructions.md to .github/ at the repo root
// so VS Code Copilot discovers it automatically.
const workspaceRoot = path.join(root, "..");

const sections = [
  "core",
  "frontend",
  "backend",
  "json",
  "review",
  "thinking",
];

module.exports = {
  root,
  brainRoot,
  distRoot,
  workspaceRoot,
  sections,
};