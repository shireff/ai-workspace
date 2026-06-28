/**
 * Build pipeline validation tests.
 * Run after `npm run all` to verify output integrity.
 *
 * Usage: npm test
 */

const fs = require("fs");
const path = require("path");
const assert = require("assert");

const config = require("../generators/config.cjs");
const { getBrainFiles } = require("../generators/utils.cjs");

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓  ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗  ${name}`);
    console.error(`     ${err.message}`);
    failed++;
  }
}

function fileExists(p) {
  return fs.existsSync(p) && fs.statSync(p).isFile();
}

function dirExists(p) {
  return fs.existsSync(p) && fs.statSync(p).isDirectory();
}

function fileNonEmpty(p) {
  return fileExists(p) && fs.statSync(p).size > 0;
}

// ─────────────────────────────────────────────────────────────────────────────
// Source integrity
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── Source ───────────────────────────────────────────────────");

const sourceFiles = getBrainFiles(config.brainRoot, config.sections);

test("brain/ has at least one source file", () => {
  assert.ok(sourceFiles.length > 0, "No source files found in brain/");
});

test("every source file is non-empty", () => {
  for (const f of sourceFiles) {
    assert.ok(
      fs.statSync(f).size > 0,
      `Source file is empty: ${path.relative(config.brainRoot, f)}`
    );
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// brain.md
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── brain.md ─────────────────────────────────────────────────");

const brainMd = path.join(config.distRoot, "brain.md");
const brainContent = fileNonEmpty(brainMd) ? fs.readFileSync(brainMd, "utf8") : "";

test("dist/brain.md exists and is non-empty", () => {
  assert.ok(fileNonEmpty(brainMd), `Missing or empty: ${brainMd}`);
});

test("dist/brain.md contains all source files", () => {
  for (const f of sourceFiles) {
    const rel = path.relative(config.brainRoot, f).replace(/\\/g, "/");
    assert.ok(
      brainContent.includes(`# FILE : ${rel}`),
      `brain.md missing section: ${rel}`
    );
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// manifest.json
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── manifest.json ────────────────────────────────────────────");

const manifestPath = path.join(config.distRoot, "manifest.json");

test("dist/manifest.json exists and is non-empty", () => {
  assert.ok(fileNonEmpty(manifestPath), `Missing or empty: ${manifestPath}`);
});

test("dist/manifest.json is valid JSON", () => {
  const raw = fs.readFileSync(manifestPath, "utf8");
  assert.doesNotThrow(() => JSON.parse(raw), "manifest.json is not valid JSON");
});

test("dist/manifest.json entry count matches source file count", () => {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.strictEqual(
    manifest.length,
    sourceFiles.length,
    `Expected ${sourceFiles.length} entries, got ${manifest.length}`
  );
});

test("every manifest entry has section, file, and path fields", () => {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  for (const entry of manifest) {
    assert.ok(entry.section, `Entry missing 'section': ${JSON.stringify(entry)}`);
    assert.ok(entry.file, `Entry missing 'file': ${JSON.stringify(entry)}`);
    assert.ok(entry.path, `Entry missing 'path': ${JSON.stringify(entry)}`);
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// Kiro package
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── Kiro package ─────────────────────────────────────────────");

const kiroRoot = path.join(config.distRoot, "kiro");

test("dist/kiro/ directory exists", () => {
  assert.ok(dirExists(kiroRoot), `Missing: ${kiroRoot}`);
});

test("dist/kiro/ contains all source files", () => {
  for (const f of sourceFiles) {
    const rel = path.relative(config.brainRoot, f);
    const dest = path.join(kiroRoot, rel);
    assert.ok(
      fileNonEmpty(dest),
      `Kiro missing file: ${rel}`
    );
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// Antigravity package
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── Antigravity package ──────────────────────────────────────");

const agRoot = path.join(config.distRoot, "antigravity");

test("dist/antigravity/ directory exists", () => {
  assert.ok(dirExists(agRoot), `Missing: ${agRoot}`);
});

test("dist/antigravity/ contains all source files", () => {
  for (const f of sourceFiles) {
    const rel = path.relative(config.brainRoot, f);
    const dest = path.join(agRoot, rel);
    assert.ok(
      fileNonEmpty(dest),
      `Antigravity missing file: ${rel}`
    );
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// Copilot package
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── Copilot package ──────────────────────────────────────────");

const copilotInstructions = path.join(
  config.distRoot,
  "copilot",
  ".github",
  "copilot-instructions.md"
);
const copilotContent = fileNonEmpty(copilotInstructions)
  ? fs.readFileSync(copilotInstructions, "utf8")
  : "";

test("dist/copilot/.github/copilot-instructions.md exists and is non-empty", () => {
  assert.ok(
    fileNonEmpty(copilotInstructions),
    `Missing or empty: ${copilotInstructions}`
  );
});

test("copilot-instructions.md contains all source sections", () => {
  for (const f of sourceFiles) {
    const rel = path
      .relative(config.brainRoot, f)
      .replace(/\\/g, "/")
      .replace(/\.md$/, "");
    assert.ok(
      copilotContent.includes(`## ${rel}`),
      `copilot-instructions.md missing section header: ## ${rel}`
    );
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// Summary
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n─────────────────────────────────────────────────────────────");
console.log(`\n  ${passed} passed  |  ${failed} failed\n`);

if (failed > 0) {
  console.error("[build.test] Tests failed. Run `npm run all` before testing.");
  process.exit(1);
}
