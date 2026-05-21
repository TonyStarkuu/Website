const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const source = path.join(root, "PortfolioV2.html");
const output = path.join(root, "index.html");

if (!fs.existsSync(source)) {
  console.error("PortfolioV2.html not found — cannot build.");
  process.exit(1);
}

fs.copyFileSync(source, output);
console.log("Built index.html from PortfolioV2.html");
