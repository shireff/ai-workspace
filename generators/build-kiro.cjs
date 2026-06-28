const fs = require("fs");
const path = require("path");

const config = require("./config.cjs");
const { copyDir } = require("./utils.cjs");

try {
  const output = path.join(config.distRoot, "kiro");

  // Remove stale output before rebuilding
  fs.rmSync(output, { recursive: true, force: true });
  fs.mkdirSync(output, { recursive: true });

  let copiedSections = 0;

  for (const section of config.sections) {
    const source = path.join(config.brainRoot, section);

    if (!fs.existsSync(source)) {
      continue;
    }

    copyDir(source, path.join(output, section));
    copiedSections++;
  }

  console.log("");
  console.log("============================");
  console.log(" Kiro Package Generated");
  console.log("============================");
  console.log("");
  console.log(`  Sections : ${copiedSections}`);
  console.log(`  Output   : ${output}`);
  console.log("");
} catch (err) {
  console.error(`\n[build-kiro] Failed: ${err.message}`);
  process.exit(1);
}
