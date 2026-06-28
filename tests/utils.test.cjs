/**
 * Unit tests for generators/utils.cjs
 * Tests each utility function in isolation using a temp directory.
 *
 * Usage: npm test (runs both test files)
 */

const fs = require("fs");
const path = require("path");
const assert = require("assert");
const os = require("os");

const { ensureDir, walk, read, write, copyDir, getBrainFiles } = require("../generators/utils.cjs");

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

/** Creates an isolated temp directory for each test, removed on exit. */
function withTempDir(fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ai-workspace-test-"));
  try {
    fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// ensureDir
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── ensureDir ─────────────────────────────────────────────────");

test("creates a directory that does not exist", () => {
  withTempDir((base) => {
    const target = path.join(base, "a", "b", "c");
    ensureDir(target);
    assert.ok(fs.existsSync(target), "directory was not created");
    assert.ok(fs.statSync(target).isDirectory());
  });
});

test("does not throw if directory already exists", () => {
  withTempDir((base) => {
    ensureDir(base);
    ensureDir(base); // second call must not throw
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// walk
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── walk ──────────────────────────────────────────────────────");

test("returns empty array for non-existent directory", () => {
  const result = walk("/non/existent/path/xyz");
  assert.deepStrictEqual(result, []);
});

test("returns empty array for empty directory", () => {
  withTempDir((base) => {
    const result = walk(base);
    assert.deepStrictEqual(result, []);
  });
});

test("returns all files recursively", () => {
  withTempDir((base) => {
    fs.mkdirSync(path.join(base, "sub"), { recursive: true });
    fs.writeFileSync(path.join(base, "a.txt"), "a");
    fs.writeFileSync(path.join(base, "sub", "b.txt"), "b");
    fs.writeFileSync(path.join(base, "sub", "c.txt"), "c");

    const result = walk(base);
    assert.strictEqual(result.length, 3);
    assert.ok(result.every((f) => fs.statSync(f).isFile()));
  });
});

test("does not include directories in results", () => {
  withTempDir((base) => {
    fs.mkdirSync(path.join(base, "emptyDir"), { recursive: true });
    fs.writeFileSync(path.join(base, "file.txt"), "x");

    const result = walk(base);
    assert.strictEqual(result.length, 1);
    assert.ok(result[0].endsWith("file.txt"));
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// read / write
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── read / write ──────────────────────────────────────────────");

test("write creates file with content", () => {
  withTempDir((base) => {
    const file = path.join(base, "output.txt");
    write(file, "hello world");
    assert.ok(fs.existsSync(file));
    assert.strictEqual(fs.readFileSync(file, "utf8"), "hello world");
  });
});

test("write creates parent directories automatically", () => {
  withTempDir((base) => {
    const file = path.join(base, "deep", "nested", "file.txt");
    write(file, "content");
    assert.ok(fs.existsSync(file));
  });
});

test("read returns file content as string", () => {
  withTempDir((base) => {
    const file = path.join(base, "test.md");
    fs.writeFileSync(file, "# Title\n\nBody.");
    const content = read(file);
    assert.strictEqual(content, "# Title\n\nBody.");
  });
});

test("write then read roundtrip preserves content", () => {
  withTempDir((base) => {
    const file = path.join(base, "roundtrip.txt");
    const original = "line1\nline2\nline3";
    write(file, original);
    assert.strictEqual(read(file), original);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// copyDir
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── copyDir ───────────────────────────────────────────────────");

test("copies all files preserving structure", () => {
  withTempDir((base) => {
    const src = path.join(base, "src");
    const dest = path.join(base, "dest");

    fs.mkdirSync(path.join(src, "sub"), { recursive: true });
    fs.writeFileSync(path.join(src, "a.md"), "# A");
    fs.writeFileSync(path.join(src, "sub", "b.md"), "# B");

    copyDir(src, dest);

    assert.ok(fs.existsSync(path.join(dest, "a.md")));
    assert.ok(fs.existsSync(path.join(dest, "sub", "b.md")));
    assert.strictEqual(fs.readFileSync(path.join(dest, "a.md"), "utf8"), "# A");
    assert.strictEqual(fs.readFileSync(path.join(dest, "sub", "b.md"), "utf8"), "# B");
  });
});

test("creates destination directories automatically", () => {
  withTempDir((base) => {
    const src = path.join(base, "src");
    const dest = path.join(base, "new", "deep", "dest");

    fs.mkdirSync(src, { recursive: true });
    fs.writeFileSync(path.join(src, "file.txt"), "data");

    copyDir(src, dest);

    assert.ok(fs.existsSync(path.join(dest, "file.txt")));
  });
});

test("copy produces identical file count", () => {
  withTempDir((base) => {
    const src = path.join(base, "src");
    const dest = path.join(base, "dest");

    fs.mkdirSync(path.join(src, "core"), { recursive: true });
    fs.mkdirSync(path.join(src, "frontend"), { recursive: true });
    fs.writeFileSync(path.join(src, "core", "brain.md"), "brain");
    fs.writeFileSync(path.join(src, "core", "identity.md"), "identity");
    fs.writeFileSync(path.join(src, "frontend", "react.md"), "react");

    copyDir(src, dest);

    const srcFiles = walk(src);
    const destFiles = walk(dest);
    assert.strictEqual(destFiles.length, srcFiles.length);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// getBrainFiles
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n── getBrainFiles ─────────────────────────────────────────────");

test("returns files in section order", () => {
  withTempDir((base) => {
    const sections = ["core", "frontend"];

    fs.mkdirSync(path.join(base, "core"), { recursive: true });
    fs.mkdirSync(path.join(base, "frontend"), { recursive: true });
    fs.writeFileSync(path.join(base, "core", "identity.md"), "identity");
    fs.writeFileSync(path.join(base, "frontend", "react.md"), "react");

    const files = getBrainFiles(base, sections);
    assert.strictEqual(files.length, 2);
    assert.ok(files[0].includes("core"));
    assert.ok(files[1].includes("frontend"));
  });
});

test("skips sections whose directories do not exist", () => {
  withTempDir((base) => {
    const sections = ["core", "missing-section"];

    fs.mkdirSync(path.join(base, "core"), { recursive: true });
    fs.writeFileSync(path.join(base, "core", "brain.md"), "brain");

    const files = getBrainFiles(base, sections);
    assert.strictEqual(files.length, 1);
  });
});

test("returns empty array when root has no matching sections", () => {
  withTempDir((base) => {
    const files = getBrainFiles(base, ["nonexistent"]);
    assert.deepStrictEqual(files, []);
  });
});

test("files within a section are sorted alphabetically", () => {
  withTempDir((base) => {
    fs.mkdirSync(path.join(base, "core"), { recursive: true });
    fs.writeFileSync(path.join(base, "core", "zod.md"), "zod");
    fs.writeFileSync(path.join(base, "core", "access.md"), "access");
    fs.writeFileSync(path.join(base, "core", "brain.md"), "brain");

    const files = getBrainFiles(base, ["core"]);
    const names = files.map((f) => path.basename(f));
    assert.deepStrictEqual(names, ["access.md", "brain.md", "zod.md"]);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Summary
// ─────────────────────────────────────────────────────────────────────────────

console.log("\n─────────────────────────────────────────────────────────────");
console.log(`\n  ${passed} passed  |  ${failed} failed\n`);

if (failed > 0) {
  console.error("[utils.test] Tests failed.");
  process.exit(1);
}
