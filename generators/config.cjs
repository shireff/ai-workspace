const path = require("path");

const root = process.cwd();

const brainRoot = path.join(root, "brain");
const distRoot = path.join(root, "dist");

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
  sections,
};