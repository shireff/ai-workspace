const { write } = require("./utils.cjs");
const { OUTPUT } = require("./config.cjs");

const content = `# AI Workspace

Generated Files

- brain.md
- manifest.json
- install/

Packages

- kiro/
- antigravity/

Build

npm run all
`;

write(OUTPUT.readme, content);

console.log("");
console.log("============================");
console.log(" README Generated");
console.log("============================");
console.log("");
console.log(OUTPUT.readme);
console.log("");