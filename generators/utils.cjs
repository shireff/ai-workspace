const fs = require("fs");
const path = require("path");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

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

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function write(file, content) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, content, "utf8");
}

function getBrainFiles(root, sections) {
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
  getBrainFiles,
};