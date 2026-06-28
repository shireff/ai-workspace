const path = require("path");

const config = require("./config.cjs");
const { getBrainFiles, read, write } = require("./utils.cjs");

try {
  const files = getBrainFiles(config.brainRoot, config.sections);

  if (files.length === 0) {
    throw new Error(`No brain files found under: ${config.brainRoot}`);
  }

  let output = "";

  for (const file of files) {
    const relative = path.relative(config.brainRoot, file).replace(/\\/g, "/");

    output += `# FILE : ${relative}\n\n`;
    output += read(file).trim();
    output += "\n\n";
  }

  const dest = path.join(config.distRoot, "brain.md");
  write(dest, output);

  console.log("");
  console.log("============================");
  console.log(" Brain Generated");
  console.log("============================");
  console.log("");
  console.log(`  Files   : ${files.length}`);
  console.log(`  Output  : ${dest}`);
  console.log("");
} catch (err) {
  console.error(`\n[build-brain] Failed: ${err.message}`);
  process.exit(1);
}
