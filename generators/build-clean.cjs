const fs = require("fs");
const path = require("path");

const dist = path.resolve("dist");

if (fs.existsSync(dist)) {
  fs.rmSync(dist, {
    recursive: true,
    force: true,
  });
}

console.log("");
console.log("============================");
console.log(" Dist Cleaned");
console.log("============================");
console.log("");
console.log(dist);
console.log("");