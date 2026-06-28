const fs = require("fs");
const path = require("path");

const config = require("./config.cjs");
const { copyDir } = require("./utils.cjs");

try {
  const output = path.join(config.distRoot, "antigravity");

  // Remove stale output before rebuilding
  fs.rmSync(output, { recursive: true, force: true });
  fs.mkdirSync(output, { recursive: true });

  // Antigravity receives a full mirror of brain/
  copyDir(config.brainRoot, output);

  console.log("");
  console.log("============================");
  console.log(" Antigravity Package Generated");
  console.log("============================");
  console.log("");
  console.log(`  Source : ${config.brainRoot}`);
  console.log(`  Output : ${output}`);
  console.log("");
} catch (err) {
  console.error(`\n[build-antigravity] Failed: ${err.message}`);
  process.exit(1);
}
