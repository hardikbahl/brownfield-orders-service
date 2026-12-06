const fs = require("node:fs");
const path = require("node:path");

const srcDir = path.join(__dirname, "..", "src");
const files = fs.readdirSync(srcDir).filter((f) => f.endsWith(".ts"));
let issues = 0;

for (const file of files) {
  const fullPath = path.join(srcDir, file);
  const content = fs.readFileSync(fullPath, "utf8");
  const lines = content.split("\n");
  lines.forEach((line, idx) => {
    if (line.includes("\t")) {
      console.error(`${file}:${idx + 1}: Tab character found; use 2 spaces.`);
      issues += 1;
    }
    if (line.includes("console.log(")) {
      console.error(`${file}:${idx + 1}: Unexpected console.log in source.`);
      issues += 1;
    }
  });
}

if (issues > 0) {
  process.exit(1);
}
console.log(`Lint passed across ${files.length} TypeScript file(s).`);
