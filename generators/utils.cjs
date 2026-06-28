const fs = require("fs");
const path = require("path");
const config = require("./config.cjs");

/**
 * Creates a directory (and any missing parents) if it does not already exist.
 * @param {string} dir
 */
function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

/**
 * Recursively collects all file paths under `dir`.
 * Returns an empty array if `dir` does not exist.
 * @param {string} dir
 * @returns {string[]}
 */
function walk(dir) {
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = [];

  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);

    if (fs.statSync(full).isDirectory()) {
      files.push(...walk(full));
    } else {
      files.push(full);
    }
  }

  return files;
}

/**
 * Reads a file as UTF-8 text.
 * @param {string} file
 * @returns {string}
 */
function read(file) {
  return fs.readFileSync(file, "utf8");
}

/**
 * Writes content to a file, creating parent directories as needed.
 * @param {string} file
 * @param {string} content
 */
function write(file, content) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, content, "utf8");
}

/**
 * Recursively copies all files from `src` to `dest`,
 * preserving the directory structure.
 * @param {string} src
 * @param {string} dest
 */
function copyDir(src, dest) {
  for (const file of walk(src)) {
    const target = path.join(dest, path.relative(src, file));
    ensureDir(path.dirname(target));
    fs.copyFileSync(file, target);
  }
}

/**
 * Returns all brain file paths in section order, sorted alphabetically
 * within each section. Skips sections whose folders do not exist.
 * @param {string} [root]
 * @param {string[]} [sections]
 * @returns {string[]}
 */
function getBrainFiles(root = config.brainRoot, sections = config.sections) {
  const files = [];

  for (const section of sections) {
    const folder = path.join(root, section);

    if (!fs.existsSync(folder)) {
      continue;
    }

    files.push(...walk(folder).sort());
  }

  return files;
}

module.exports = {
  ensureDir,
  walk,
  read,
  write,
  copyDir,
  getBrainFiles,
};
