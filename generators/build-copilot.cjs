const path = require("path");

const config = require("./config.cjs");
const { getBrainFiles, read, write } = require("./utils.cjs");

try {
  const files = getBrainFiles(config.brainRoot, config.sections);

  if (files.length === 0) {
    throw new Error(`No brain files found under: ${config.brainRoot}`);
  }

  let output = `# GitHub Copilot Instructions

These instructions apply to the entire workspace.

`;

  for (const file of files) {
    // Use section/filename as the header (e.g. "frontend/react") to preserve context
    const relative = path
      .relative(config.brainRoot, file)
      .replace(/\\/g, "/")
      .replace(/\.md$/, "");

    output += "\n---\n\n";
    output += `## ${relative}\n\n`;
    output += read(file).trim();
    output += "\n";
  }

  const dest = path.join(
    config.distRoot,
    "copilot",
    ".github",
    "copilot-instructions.md"
  );

  write(dest, output);

  console.log("");
  console.log("============================");
  console.log(" Copilot Package Generated");
  console.log("============================");
  console.log("");
  console.log(`  Files  : ${files.length}`);
  console.log(`  Output : ${dest}`);
  console.log("");
} catch (err) {
  console.error(`\n[build-copilot] Failed: ${err.message}`);
  process.exit(1);
}
