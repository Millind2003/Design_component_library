// Downloads the leome-and-partners.com assets into public/sites/leome/
// Run: node scripts/download-assets-leome.mjs
//
// The Webflow export serves AVIF; everything is re-encoded to WebP via sharp
// like the other suites. The Brockmann webfont is proprietary and is not
// vendored (see src/app/layout.tsx for the substitute).
import { mkdir, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const OUT = join(process.cwd(), "public", "sites", "leome");
const BASE = "https://leome-and-partners.com/images/";

// [remote file, local name, convert]
const assets = [
  ["lerome-and-partners_hero.avif", "hero.webp", true],
  ["Avision_office_screen_2.avif", "office-screen.webp", true],
  ["lerome-and-partners_phone-team.avif", "phone-team.webp", true],
  ["leome-partners_ai-regulations.avif", "insight-ai-regulations.webp", true],
  ["news-teaser_brand-building.avif", "insight-brand-building.webp", true],
  ["leome-partners_corporate-transaction.avif", "insight-corporate-transaction.webp", true],
  ["footer-bg.avif", "footer-bg.webp", true],
  ["favicon.png", "favicon.png", false],
];

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function exists(p) { try { await stat(p); return true; } catch { return false; } }
async function fetchBuf(url) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, { headers: { "user-agent": UA } });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if (res.status === 429 || res.status >= 500) { await sleep(1500 * (attempt + 1)); continue; }
    throw new Error(`${res.status} ${url}`);
  }
  throw new Error(`gave up ${url}`);
}

await mkdir(OUT, { recursive: true });
let done = 0, skipped = 0, failed = 0;
for (const [remote, local, convert] of assets) {
  const out = join(OUT, local);
  if (await exists(out)) { skipped++; continue; }
  try {
    const buf = await fetchBuf(BASE + remote);
    if (convert) await sharp(buf).webp({ quality: 84 }).toFile(out);
    else await writeFile(out, buf);
    done++;
    console.log("ok", local);
    await sleep(200);
  } catch (e) {
    failed++;
    console.error("FAIL", local, e.message);
  }
}
console.log(`done=${done} skipped=${skipped} failed=${failed}`);
