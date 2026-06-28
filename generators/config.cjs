const path = require("path");

const ROOT = process.cwd();

const BRAIN_DIR = path.join(ROOT, "brain");
const DIST_DIR = path.join(ROOT, "dist");

const ORDER = [
  "core",
  "frontend",
  "backend",
  "json",
  "review",
  "thinking",
];

const OUTPUT = {
  brain: path.join(DIST_DIR, "brain.md"),
  manifest: path.join(DIST_DIR, "manifest.json"),
  readme: path.join(DIST_DIR, "README.md"),
  kiro: path.join(DIST_DIR, "kiro"),
  antigravity: path.join(DIST_DIR, "antigravity"),
  install: path.join(DIST_DIR, "install"),
};

module.exports = {
  ROOT,
  BRAIN_DIR,
  DIST_DIR,
  ORDER,
  OUTPUT,
};