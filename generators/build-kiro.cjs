const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const OUTPUT = path.join(DIST, "kiro");

fs.rmSync(OUTPUT, {
    recursive: true,
    force: true
});

fs.mkdirSync(OUTPUT, {
    recursive: true
});

const folders = [
    "core",
    "frontend",
    "json",
    "review",
    "thinking"
];

for (const folder of folders) {
    const source = path.join(ROOT, "brain", folder);

    if (!fs.existsSync(source)) {
        continue;
    }

    const destination = path.join(OUTPUT, folder);

    fs.mkdirSync(destination, {
        recursive: true
    });

    const files = fs.readdirSync(source);

    for (const file of files) {
        fs.copyFileSync(
            path.join(source, file),
            path.join(destination, file)
        );
    }
}

console.log("");
console.log("============================");
console.log(" Kiro Package Generated");
console.log("============================");
console.log("");
console.log(OUTPUT);
console.log("");