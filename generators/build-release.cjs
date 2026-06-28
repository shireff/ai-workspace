const { execSync } = require("child_process");

const commands = [
  "npm run clean",
  "npm run brain",
  "npm run manifest",
  "npm run kiro",
  "npm run antigravity",
  "npm run installers",
  "npm run readme",
];

for (const cmd of commands) {
  console.log("");
  console.log(">> " + cmd);
  console.log("");

  execSync(cmd, {
    stdio: "inherit",
  });
}

console.log("");
console.log("============================");
console.log(" Release Build Complete");
console.log("============================");
console.log("");