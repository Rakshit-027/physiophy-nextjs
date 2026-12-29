import { readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { execFileSync } from "node:child_process";

const BUCKET = "physiophy-media";
const PUBLIC_URL = "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev";
const ROOT = process.cwd();
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".svg", ".webp", ".avif"]);

const MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

function walk(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walk(full));
    else if (ALLOWED_EXT.has(extname(entry).toLowerCase())) out.push(full);
  }
  return out;
}

const targets = [
  { dir: join(ROOT, "public"), prefix: "" },
  { dir: join(ROOT, "app"), prefix: "app/" },
];

const entries = targets.flatMap(({ dir, prefix }) =>
  walk(dir).map((file) => ({
    file,
    key: (prefix + relative(dir, file)).replace(/\\/g, "/"),
  }))
);

console.log(`Uploading ${entries.length} website images to R2 bucket "${BUCKET}"...\n`);

let uploaded = 0;
let failed = 0;

for (const { file, key } of entries) {
  const contentType = MIME[extname(file).toLowerCase()] || "application/octet-stream";
  try {
    execFileSync(
      process.platform === "win32" ? "npx.cmd" : "npx",
      [
        "--yes",
        "wrangler",
        "r2",
        "object",
        "put",
        `"${BUCKET}/${key}"`,
        `--file="${file}"`,
        `--content-type="${contentType}"`,
        "--remote",
      ],
      { stdio: "inherit", shell: process.platform === "win32" }
    );
    uploaded++;
    console.log(`  OK: ${PUBLIC_URL}/${key}`);
  } catch (err) {
    failed++;
    console.error(`  FAILED: ${key}`, err?.message || err);
  }
}

console.log(`\nDone! Uploaded: ${uploaded}, Failed: ${failed}`);
