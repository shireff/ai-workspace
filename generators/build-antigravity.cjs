const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const OUTPUT = path.join(DIST, "antigravity");

fs.rmSync(OUTPUT, {
    recursive: true,
    force: true
});

fs.mkdirSync(OUTPUT, {
    recursive: true
});

const source = path.join(ROOT, "brain");

function copyRecursive(src, dest) {
    const stat = fs.statSync(src);

    if (stat.isDirectory()) {
        fs.mkdirSync(dest, { recursive: true });

        for (const file of fs.readdirSync(src)) {
            copyRecursive(
                path.join(src, file),
                path.join(dest, file)
            );
        }

        return;
    }

    fs.copyFileSync(src, dest);
}

copyRecursive(source, OUTPUT);

console.log("");
console.log("============================");
console.log(" Antigravity Package Generated");
console.log("============================");
console.log("");
console.log(OUTPUT);
console.log("");