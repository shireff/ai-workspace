const { execSync } = require("child_process");

// Ordered build steps — must match `npm run all` exactly
const commands = [
  "npm run clean",
  "npm run brain",
  "npm run manifest",
  "npm run kiro",
  "npm run antigravity",
  "npm run copilot",
  "npm run installers",
  "npm run readme",
];

let failed = false;

for (const cmd of commands) {
  console.log("");
  console.log(`>> ${cmd}`);
  console.log("");

  try {
    execSync(cmd, { stdio: "inherit" });
  } catch (err) {
    console.error(`\n[build-release] Step failed: ${cmd}`);
    console.error(err.message);
    failed = true;
    break;
  }
}

if (failed) {
  console.error("\n[build-release] Release aborted due to build failure.");
  process.exit(1);
}

console.log("");
console.log("============================");
console.log(" Release Build Complete");
console.log("============================");
console.log("");
