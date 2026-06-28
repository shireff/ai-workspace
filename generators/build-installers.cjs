const fs = require("fs");
const path = require("path");

const config = require("./config.cjs");

const installers = [
  "install-kiro.bat",
  "install-antigravity.bat",
  "install.bat",
  "setup.bat",
  "sync.bat",
  "update.bat",
  "backup.bat",
  "inject-vscode-settings.js",
  "install-kiro.sh",
  "install-antigravity.sh",
  "install.sh",
  "setup.sh",
  "sync.sh",
  "update.sh",
  "backup.sh",
];

try {
  const outDir = path.join(config.distRoot, "install");
  fs.mkdirSync(outDir, { recursive: true });

  let copied = 0;

  for (const file of installers) {
    const src = path.join(config.root, "install", file);

    if (!fs.existsSync(src)) {
      console.warn(`  [skip] Not found: ${file}`);
      continue;
    }

    const stat = fs.statSync(src);
    if (stat.size === 0) {
      console.warn(`  [skip] Empty file: ${file}`);
      continue;
    }

    fs.copyFileSync(src, path.join(outDir, file));
    copied++;
  }

  console.log("");
  console.log("============================");
  console.log(" Installers Generated");
  console.log("============================");
  console.log("");
  console.log(`  Copied : ${copied}`);
  console.log(`  Output : ${outDir}`);
  console.log("");
} catch (err) {
  console.error(`\n[build-installers] Failed: ${err.message}`);
  process.exit(1);
}
