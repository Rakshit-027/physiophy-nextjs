import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const R2 = "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev";
const ROOT = process.cwd();
const manifest = JSON.parse(
  readFileSync(join(ROOT, "scripts", "r2-manifest.json"), "utf8")
);

// Include ?w=1200 variants for Unsplash URLs mirrored at ?w=1400
for (const [oldUrl, newUrl] of Object.entries({ ...manifest })) {
  if (oldUrl.includes("images.unsplash.com") && oldUrl.includes("w=1400")) {
    manifest[oldUrl.replace("w=1400", "w=1200")] = newUrl;
  }
}

const localPrefixes = [
  ["/her-health/", `${R2}/her-health/`],
  ["/care-modes/", `${R2}/care-modes/`],
  ["/doctors/", `${R2}/doctors/`],
  ["/background/", `${R2}/background/`],
];

function walk(dir) {
  const out = [];
  for (const e of readdirSync(dir)) {
    const f = join(dir, e);
    if (statSync(f).isDirectory()) out.push(...walk(f));
    else if (/\.(tsx|ts|css|jsx|js)$/.test(e)) out.push(f);
  }
  return out;
}

const files = walk(join(ROOT, "app"));
let changedFiles = 0;
let totalReplacements = 0;

for (const file of files) {
  let text = readFileSync(file, "utf8");
  const orig = text;
  let count = 0;

  for (const [oldUrl, newUrl] of Object.entries(manifest)) {
    if (text.includes(oldUrl)) {
      const parts = text.split(oldUrl);
      count += parts.length - 1;
      text = parts.join(newUrl);
    }
  }

  for (const [prefix, r2Prefix] of localPrefixes) {
    // Match string-literal paths starting after ", ', or ( (skip already-replaced URLs)
    const escaped = prefix.replace(/\//g, "\\/");
    const re = new RegExp(`(["'\\(])${escaped}`, "g");
    text = text.replace(re, (_, p1) => {
      count++;
      return p1 + r2Prefix;
    });
  }

  if (text !== orig) {
    writeFileSync(file, text, "utf8");
    changedFiles++;
    totalReplacements += count;
    console.log(`UPDATED: ${file} (${count} replacements)`);
  }
}

console.log(`\nDone! Files updated: ${changedFiles}, Total replacements: ${totalReplacements}`);
