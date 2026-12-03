const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");
const files = [
  ["code.html", "index.html"],
  ["code.html", "code.html"],
  ["privacy.html", "privacy.html"],
  ["terms.html", "terms.html"],
  ["security.html", "security.html"],
  ["favicon.png", "favicon.png"],
  ["logo.png", "logo.png"],
  ["assets/styles.css", "assets/styles.css"],
];

for (const [source, target] of files) {
  const destination = path.join(output, target);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(root, source), destination);
}
