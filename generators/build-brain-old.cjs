const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

const brainDir = path.join(root, "brain");

const outputDir = path.join(root, "dist");

const outputFile = path.join(outputDir, "brain.md");

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

const sections = [
    "core",
    "frontend",
    "json",
    "review",
    "thinking"
];

let result = "";

for (const section of sections) {

    const dir = path.join(brainDir, section);

    const files = fs
        .readdirSync(dir)
        .filter(f => f.endsWith(".md"))
        .sort();

    for (const file of files) {

        const full = path.join(dir, file);

        result += "\n";
        result += "# FILE : " + section + "/" + file + "\n\n";

        result += fs.readFileSync(full, "utf8");

        result += "\n\n";
    }

}

fs.writeFileSync(outputFile, result);

console.log("");

console.log("============================");

console.log(" Brain Generated");

console.log("============================");

console.log("");

console.log(outputFile);