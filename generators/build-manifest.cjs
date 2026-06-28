const path = require("path");

const { BRAIN_DIR, OUTPUT, ORDER } = require("./config.cjs");
const { getBrainFiles, write } = require("./utils.cjs");

const files = getBrainFiles(BRAIN_DIR, ORDER);

const manifest = files.map((file) => ({
  section: path.dirname(path.relative(BRAIN_DIR, file)).replace(/\\/g, "/"),
  file: path.basename(file),
  path: path.relative(BRAIN_DIR, file).replace(/\\/g, "/"),
}));

write(OUTPUT.manifest, JSON.stringify(manifest, null, 2));

console.log("");
console.log("============================");
console.log(" Manifest Generated");
console.log("============================");
console.log("");
console.log(OUTPUT.manifest);
console.log("");