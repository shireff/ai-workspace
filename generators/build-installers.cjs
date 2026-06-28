const fs = require("fs");
const path = require("path");

const installers = [
  "install-kiro.bat",
  "install-antigravity.bat",
  "sync.bat",
];

const outDir = path.join("dist", "install");

fs.mkdirSync(outDir, { recursive: true });

for (const file of installers) {
  const src = path.join("install", file);

  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(outDir, file));
  }
}

console.log("");
console.log("============================");
console.log(" Installers Generated");
console.log("============================");
console.log("");
console.log(path.resolve(outDir));
console.log("");