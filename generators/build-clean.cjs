const fs = require("fs");

const { distRoot } = require("./config.cjs");

try {
  if (fs.existsSync(distRoot)) {
    fs.rmSync(distRoot, { recursive: true, force: true });
  }

  console.log("");
  console.log("============================");
  console.log(" Dist Cleaned");
  console.log("============================");
  console.log("");
  console.log(distRoot);
  console.log("");
} catch (err) {
  console.error(`\n[build-clean] Failed: ${err.message}`);
  process.exit(1);
}
