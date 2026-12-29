import { writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join, extname } from "node:path";
import { execFileSync } from "node:child_process";

const BUCKET = "physiophy-media";
const PUBLIC_URL = "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev";
const TMP_DIR = join(process.cwd(), ".r2-tmp");

const SUPABASE_URLS = [
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/celeb/Dr.%20Tanu%20Jain%20(1).jpg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/celeb/With%20Dr.%20Ali%20Irani%20(1).jpg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/celeb/With%20Dr.%20Velumani%20sir%20(1).jpg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/celeb/With%20Paresh%20Rawal%20(1).jpg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/slider/image-3-3-3-3.jpeg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/slider/sc2.jpeg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/media/slider/sc3.jpeg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//DSC05364.JPG",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//Photos%203.jpg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//Photos%209.jpg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-05-17%20at%203.26.45%20PM%20(1).jpeg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-05-17%20at%204.34.13%20PM%20(1).jpeg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-05-17%20at%204.36.46%20PM.jpeg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-05-17%20at%205.23.50%20PM.jpeg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-06-06%20at%2012.16.48%20AM.jpeg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/docs/cropped_image%20(1).png",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/docs/cropped_image%20(2).png",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/docs/cropped_image%20(3).png",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/docs/cropped_image%20(4).png",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/docs/IMG_2805%20(1).JPG",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/docs/sagar-crop.png",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/Hero/WhatsApp%20Image%202025-02-24%20at%207.37.45%20PM%20(1).jpeg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/thumb/Bhavika%20(Developmental%20Delay).jpg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/thumb/Rakshit%20(GBS).jpg",
  "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/thumb/Siddharth%20(Spinal%20Cord%20Injury).jpg",
];

const UNSPLASH_URLS = [
  { key: "stock/yoga-studio.jpg", url: "https://images.unsplash.com/photo-1485727749690-d091e8284ef3?auto=format&fit=crop&w=1400&q=80" },
  { key: "stock/maternity.jpg", url: "https://images.unsplash.com/photo-1494564930640-264a970b5241?auto=format&fit=crop&w=1400&q=80" },
  { key: "stock/pediatric.jpg", url: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1200&q=80" },
  { key: "stock/active-life.jpg", url: "https://images.unsplash.com/photo-1513351974182-1f36b4d965d8?auto=format&fit=crop&w=1400&q=80" },
  { key: "stock/womens-wellness.jpg", url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80" },
  { key: "stock/strength-gym.jpg", url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80" },
  { key: "stock/spine-yoga.jpg", url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80" },
  { key: "stock/training.jpg", url: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1400&q=80" },
  { key: "stock/geriatric-active.jpg", url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80" },
  { key: "stock/flexibility.jpg", url: "https://images.unsplash.com/photo-1575052814074-c05122e0a17a?auto=format&fit=crop&w=1400&q=80" },
  { key: "stock/ortho-rehab.jpg", url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80" },
  { key: "stock/neuro-rehab.jpg", url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80" },
];

function slugifyPath(rawUrl) {
  const after = rawUrl.split("/storage/v1/object/public/")[1].replace(/\/+/g, "/");
  const decoded = decodeURIComponent(after);
  const parts = decoded.split("/");
  const file = parts.pop();
  const ext = extname(file).toLowerCase() || ".jpg";
  const base = file
    .slice(0, file.length - ext.length)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const folder = parts
    .map((p) => p.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""))
    .join("/");
  return `supabase/${folder}/${base}${ext}`;
}

const MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

rmSync(TMP_DIR, { recursive: true, force: true });
mkdirSync(TMP_DIR, { recursive: true });

const jobs = [
  ...SUPABASE_URLS.map((url) => ({ key: slugifyPath(url), url })),
  ...UNSPLASH_URLS,
];

const manifest = {};
let ok = 0;
let fail = 0;

for (let i = 0; i < jobs.length; i++) {
  const { key, url } = jobs[i];
  const ext = extname(key).toLowerCase() || ".jpg";
  const localFile = join(TMP_DIR, `item-${i}${ext}`);
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync(localFile, buf);
    const contentType = res.headers.get("content-type")?.split(";")[0] || MIME[ext] || "image/jpeg";

    execFileSync(
      process.platform === "win32" ? "npx.cmd" : "npx",
      [
        "--yes",
        "wrangler",
        "r2",
        "object",
        "put",
        `"${BUCKET}/${key}"`,
        `--file="${localFile}"`,
        `--content-type="${contentType}"`,
        "--remote",
      ],
      { stdio: "inherit", shell: process.platform === "win32" }
    );
    manifest[url] = `${PUBLIC_URL}/${key}`;
    ok++;
    console.log(`  [${i + 1}/${jobs.length}] OK -> ${PUBLIC_URL}/${key}`);
  } catch (err) {
    fail++;
    console.error(`  [${i + 1}/${jobs.length}] FAILED ${url}:`, err?.message || err);
  }
}

rmSync(TMP_DIR, { recursive: true, force: true });
writeFileSync(join(process.cwd(), "scripts", "r2-manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`\nMirror complete! Uploaded: ${ok}, Failed: ${fail}`);
console.log(`Manifest saved to scripts/r2-manifest.json`);
