const path = require("path");

const root = process.cwd();

const brainRoot = path.join(root, "brain");
const distRoot = path.join(root, "dist");

// repo root IS the workspace root — no longer a nested package/
const workspaceRoot = root;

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
