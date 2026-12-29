import { writeFileSync, readFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const BUCKET = "physiophy-media";
const R2_BASE = "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev";
const ROOT = process.cwd();
const TMP_DIR = join(ROOT, ".r2-opt-tmp");

// Collect every R2 key referenced in r2-manifest.json + local public/ + app/
const manifest = JSON.parse(
  readFileSync(join(ROOT, "scripts", "r2-manifest.json"), "utf8")
);

const keys = new Set();
for (const url of Object.values(manifest)) {
  if (url.startsWith(R2_BASE + "/")) {
    keys.add(url.slice(R2_BASE.length + 1));
  }
}

// Local keys uploaded earlier by upload-to-r2.mjs
const localKeys = [
  "background/bg7.jpg",
  "background/mobile-bg.png",
  "care-modes/home-visit.jpg",
  "care-modes/in-clinic.jpg",
  "care-modes/tele-rehab.jpg",
  "doctors/dr-apurva-teltumbade.png",
  "doctors/dr-harshada-bawanthade.png",
  "doctors/dr-swejal-wankhade.png",
  "doctors/dr-tejas-rathod.png",
  "DrAnkit.png",
  "her-health/adolescent-young-womens-health.jpg",
  "her-health/lifestyle-nutrition-preventive-health.jpg",
  "her-health/menopause-perimenopause-care.jpg",
  "her-health/personalised-womens-health-programs.jpg",
  "her-health/post-pregnancy-postpartum-recovery.jpg",
  "her-health/pre-pregnancy-antenatal-care.jpg",
  "her-health/weight-management-body-transformation.jpg",
  "her-health/womens-bone-joint-health.jpg",
  "her-health/womens-fitness-active-ageing.jpg",
  "her-health/womens-mental-emotional-wellness.jpg",
  "her-health/womens-neurological-rehabilitation.jpg",
  "her-health/womens-pain-management.jpg",
  "logo-final.jpeg",
  "physiophy-app-qr.png",
  "app/assets/7.jpg",
  "app/assets/about-img.jpg",
  "app/assets/hero.webp",
  "app/assets/image-3-3-3-3.jpeg",
  "app/assets/sc2.jpeg",
  "app/assets/sc3.jpeg",
  "app/components/HomeSections/physiophy_app_dashboard.png",
  "app/components/HomeSections/physiophy_app_home_visit.jpg",
  "app/components/HomeSections/physiophy_app_teleconsult.png",
  "app/components/Navbar/Logo.png",
];
for (const k of localKeys) keys.add(k);

const targetKeys = [...keys].filter((k) => !k.endsWith(".svg"));

function maxWidthForKey(key) {
  if (key.includes("thumb/")) return 600;
  if (key.includes("doctors/") || key.includes("/docs/")) return 720;
  if (key.includes("background/")) return 1600;
  if (key.includes("app-qr") || key.includes("Logo") || key.includes("logo")) return 512;
  return 1200;
}

rmSync(TMP_DIR, { recursive: true, force: true });
mkdirSync(TMP_DIR, { recursive: true });

let beforeTotal = 0;
let afterTotal = 0;
let uploaded = 0;
let skipped = 0;

console.log(`Optimizing ${targetKeys.length} images with sharp & updating R2...\n`);

for (let i = 0; i < targetKeys.length; i++) {
  const key = targetKeys[i];
  const ext = extname(key).toLowerCase();
  const maxW = maxWidthForKey(key);
  const localSrc = key.startsWith("app/")
    ? join(ROOT, key)
    : join(ROOT, key);
  const publicSrc = join(ROOT, "public", key);

  try {
    let inputBuf;
    if (existsSync(publicSrc)) {
      inputBuf = readFileSync(publicSrc);
    } else if (existsSync(localSrc)) {
      inputBuf = readFileSync(localSrc);
    } else {
      const res = await fetch(`${R2_BASE}/${key}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      inputBuf = Buffer.from(await res.arrayBuffer());
    }

    beforeTotal += inputBuf.length;

    let pipe = sharp(inputBuf).rotate().resize({
      width: maxW,
      withoutEnlargement: true,
    });

    let outBuf;
    let contentType;
    if (ext === ".png") {
      outBuf = await pipe
        .png({ quality: 75, compressionLevel: 9, palette: true, effort: 8 })
        .toBuffer();
      contentType = "image/png";
    } else if (ext === ".webp") {
      outBuf = await pipe.webp({ quality: 78, effort: 5 }).toBuffer();
      contentType = "image/webp";
    } else {
      outBuf = await pipe
        .jpeg({ quality: 76, mozjpeg: true, progressive: true })
        .toBuffer();
      contentType = "image/jpeg";
    }

    // Keep original if somehow already smaller
    if (outBuf.length >= inputBuf.length * 0.96) {
      afterTotal += inputBuf.length;
      skipped++;
      console.log(
        `[${i + 1}/${targetKeys.length}] SKIP (already optimal): ${key} (${Math.round(inputBuf.length / 1024)} KB)`
      );
      continue;
    }

    afterTotal += outBuf.length;
    const outFile = join(TMP_DIR, `opt-${i}${ext}`);
    writeFileSync(outFile, outBuf);

    execFileSync(
      process.platform === "win32" ? "npx.cmd" : "npx",
      [
        "--yes",
        "wrangler",
        "r2",
        "object",
        "put",
        `"${BUCKET}/${key}"`,
        `--file="${outFile}"`,
        `--content-type="${contentType}"`,
        `--cache-control="public, max-age=31536000, immutable"`,
        "--remote",
      ],
      { stdio: "pipe", shell: process.platform === "win32" }
    );

    uploaded++;
    const pct = Math.round((1 - outBuf.length / inputBuf.length) * 100);
    console.log(
      `[${i + 1}/${targetKeys.length}] OK ${key}: ${Math.round(inputBuf.length / 1024)} KB -> ${Math.round(outBuf.length / 1024)} KB (-${pct}%)`
    );
  } catch (err) {
    console.error(`[${i + 1}/${targetKeys.length}] ERR ${key}:`, err?.message || err);
  }
}

rmSync(TMP_DIR, { recursive: true, force: true });

const savedMB = ((beforeTotal - afterTotal) / (1024 * 1024)).toFixed(2);
const totalPct = beforeTotal > 0 ? Math.round((1 - afterTotal / beforeTotal) * 100) : 0;
console.log(
  `\nDone! Optimized & uploaded: ${uploaded}, Skipped: ${skipped}` +
    `\nTotal size: ${(beforeTotal / (1024 * 1024)).toFixed(2)} MB -> ${(afterTotal / (1024 * 1024)).toFixed(2)} MB (saved ${savedMB} MB / -${totalPct}%)`
);
