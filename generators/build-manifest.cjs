const path = require("path");

const config = require("./config.cjs");
const { getBrainFiles, write } = require("./utils.cjs");

try {
  const files = getBrainFiles(config.brainRoot, config.sections);

  if (files.length === 0) {
    throw new Error(`No brain files found under: ${config.brainRoot}`);
  }

  const manifest = files.map((file) => ({
    section: path
      .dirname(path.relative(config.brainRoot, file))
      .replace(/\\/g, "/"),
    file: path.basename(file),
    path: path.relative(config.brainRoot, file).replace(/\\/g, "/"),
  }));

  const dest = path.join(config.distRoot, "manifest.json");
  write(dest, JSON.stringify(manifest, null, 2));

  console.log("");
  console.log("============================");
  console.log(" Manifest Generated");
  console.log("============================");
  console.log("");
  console.log(`  Entries : ${manifest.length}`);
  console.log(`  Output  : ${dest}`);
  console.log("");
} catch (err) {
  console.error(`\n[build-manifest] Failed: ${err.message}`);
  process.exit(1);
}
