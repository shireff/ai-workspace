const path = require("path");

const { BRAIN_DIR, OUTPUT, ORDER } = require("./config.cjs");
const {
  getBrainFiles,
  read,
  write,
} = require("./utils.cjs");

let output = "";

const files = getBrainFiles(BRAIN_DIR, ORDER);

for (const file of files) {
  const relative = path
    .relative(BRAIN_DIR, file)
    .replace(/\\/g, "/");

  output += `# FILE : ${relative}\n\n`;
  output += read(file);
  output += "\n\n";
}

write(OUTPUT.brain, output);

console.log("");
console.log("============================");
console.log(" Brain Generated");
console.log("============================");
console.log("");
console.log(OUTPUT.brain);
console.log("");