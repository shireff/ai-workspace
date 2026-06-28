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
    // section/filename headers preserve context (e.g. "frontend/react")
    const relative = path
      .relative(config.brainRoot, file)
      .replace(/\\/g, "/")
      .replace(/\.md$/, "");

    output += "\n---\n\n";
    output += `## ${relative}\n\n`;
    output += read(file).trim();
    output += "\n";
  }

  // 1. Write to dist/ (for install scripts and release artifacts)
  const distDest = path.join(
    config.distRoot,
    "copilot",
    ".github",
    "copilot-instructions.md"
  );
  write(distDest, output);

  // 2. Write to package/.github/ so it is tracked in git and VS Code
  //    Copilot discovers it automatically when the repo is opened.
  const repoDest = path.join(
    config.root,
    ".github",
    "copilot-instructions.md"
  );
  write(repoDest, output);

  // 3. Write to workspace root .github/ for the AI-Workspace folder layout
  const workspaceDest = path.join(
    config.workspaceRoot,
    ".github",
    "copilot-instructions.md"
  );
  write(workspaceDest, output);

  console.log("");
  console.log("============================");
  console.log(" Copilot Package Generated");
  console.log("============================");
  console.log("");
  console.log(`  Files      : ${files.length}`);
  console.log(`  dist       : ${distDest}`);
  console.log(`  repo       : ${repoDest}`);
  console.log(`  workspace  : ${workspaceDest}`);
  console.log("");
} catch (err) {
  console.error(`\n[build-copilot] Failed: ${err.message}`);
  process.exit(1);
}
