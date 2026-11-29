// Downloads the curaclimate.com assets into public/sites/cura/
// Run: node scripts/download-assets-cura.mjs
//
// Webflow serves AVIF/PNG photos; photos are re-encoded to WebP via sharp.
// SVG marks and the wordmark layers are kept as-is. The hero loop is a Vimeo
// progressive MP4 (the URL carries a signature that expires, so re-run soon
// after capture if it is missing). PP Frama is proprietary and not vendored
// (Geist is loaded from Google Fonts like the live site; the display face
// falls back to Archivo).
import { mkdir, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const OUT = join(process.cwd(), "public", "sites", "cura");
const SITE = "https://cdn.prod.website-files.com/69abbe0146c41c8bc91f489c/";
const CMS = "https://cdn.prod.website-files.com/69b2bca7d2968b45a1e62535/";

// [url, local, convertToWebp]
const assets = [
  // hero / about decor
  [SITE + "69c56974b4d94009bfb0f452_hero%20v2.png", "hero-decor.webp", true],
  [SITE + "69c13c8f360125ce5ed576a5_Frame%201000006467.avif", "hero-decor-mobile.webp", true],
  [SITE + "69abf1f2c4146395b1e21a3f_Frame%202097879319.avif", "about-decor-left.webp", true],
  [SITE + "69abf1f21dc5617799702ff5_Frame%202097879320.avif", "about-decor-right.webp", true],
  // button corner marks (dark + white sets)
  [SITE + "69ad2bca04959af66377a00c_Rectangle%204179%20(Stroke)01.svg", "button/corner-1.svg", false],
  [SITE + "69ad2bca46c41c8bc9397812_Rectangle%204179%20(Stroke)04.svg", "button/corner-4.svg", false],
  [SITE + "69ad2bcadce691913c4cc3a3_Rectangle%204179%20(Stroke)03.svg", "button/corner-3.svg", false],
  [SITE + "69ad2bcae95bc9445b5ca553_Rectangle%204179%20(Stroke)02.svg", "button/corner-2.svg", false],
  [SITE + "69ad2cc0a88d829dc5c0c4e0_Rectangle%204179%20(Stroke)0101.svg", "button/corner-white-1.svg", false],
  [SITE + "69ad2cbf2354e0b2f31e089c_Rectangle%204179%20(Stroke)0404.svg", "button/corner-white-4.svg", false],
  [SITE + "69ad2cc030be062cc167bd95_Rectangle%204179%20(Stroke)0303.svg", "button/corner-white-3.svg", false],
  [SITE + "69ad2cc0ea93e995c903c2d2_Rectangle%204179%20(Stroke)0202.svg", "button/corner-white-2.svg", false],
  [SITE + "69ad235ad9df6e0e0dd5a859_Rectangl1e%2070990.svg", "nav-dot.svg", false],
  [SITE + "69ad22f41dca436edbd9d908_Rectangle%2070990.svg", "nav-dot-current.svg", false],
  // preloader / footer wordmark layers
  [SITE + "69bd3b49dd4d23d4624c485e_Group%2039564.svg", "loader/logo-4.svg", false],
  [SITE + "69bd3b4929f40cbe59dfcd3f_Group%2039561.svg", "loader/logo-1.svg", false],
  [SITE + "69bd3b4981b2430a9dbfcdbc_Group%2039562.svg", "loader/logo-2.svg", false],
  [SITE + "69bd3b499aced749075930f4_Group%2039563.svg", "loader/logo-3.svg", false],
  [SITE + "69bf9df058819121d145a563_Cura01.svg", "footer/cura-1.svg", false],
  [SITE + "69bf9df0c4be786beb8ada30_Cura02.svg", "footer/cura-2.svg", false],
  [SITE + "69bf9df02fe534e587b8b778_Cura03.svg", "footer/cura-3.svg", false],
  [SITE + "69bf9df0ea1a95eb643323fb_Cura04.svg", "footer/cura-4.svg", false],
  [SITE + "69c56677754e1325bbd22c26_51%C2%B0%203%E2%80%B2%2052%E2%80%B3%20N%20114%C2%B0%204%E2%80%B2%200.3%E2%80%B3%20W.svg", "footer/coordinates.svg", false],
  // cta
  [SITE + "69c56aad7c1deab674da18d1_final%20cta.png", "cta-left.webp", true],
  [SITE + "69c11bd92b5c0718bbf9b215_im121212121age%202718.avif", "cta-right.webp", true],
  // features
  [CMS + "69be46b1264ffde520c8dabc_Frame%202097187918101.avif", "features/01.webp", true],
  [CMS + "69b7e065382d7b27e027cff1_Frame%202097879189.svg", "features/icon-01.svg", false],
  [CMS + "69be46035661b389371ce987_Frame%20209787918102.avif", "features/02.webp", true],
  [CMS + "69be45ff5c33ebb1d6a6dcdf_Frame%20209787918902.svg", "features/icon-02.svg", false],
  [CMS + "69be462f1a628ca2cbded7e5_Frame%20209787918103.avif", "features/03.webp", true],
  [CMS + "69be462ce9228e241304f9c5_Frame%20209787918903.svg", "features/icon-03.svg", false],
  // partners (photo, black logo, white logo)
  [CMS + "69c133438558c110717bdb11_Frame%202097879341.avif", "partners/captura.webp", true],
  [CMS + "69c13366db6e6420543cdb7a_Frame%2010100006466.avif", "partners/captura-black.webp", true],
  [CMS + "69c133301d50beb64d0c3a25_Frame%201000006466.avif", "partners/captura-white.webp", true],
  [CMS + "69c13261adf3aeed3adcbae0_Frame%202097879340.avif", "partners/uceed.webp", true],
  [CMS + "69c1329cd81a6c442668c8fe_Frame%2020978179340.avif", "partners/uceed-black.webp", true],
  [CMS + "69c132484f9499f59aadd1e8_Frame%202097879340.avif", "partners/uceed-white.webp", true],
  [CMS + "69be4e2a41d528fd3f74e223_img08.avif", "partners/northx.webp", true],
  [CMS + "69be4f4c40f0199ba1703cec_Frame%20209787905007.avif", "partners/northx-black.webp", true],
  [CMS + "69be4d6be99524e5c52d976c_logos01.avif", "partners/northx-white.webp", true],
  [CMS + "69be4e3705aa419202c529f9_img07.avif", "partners/amplify.webp", true],
  [CMS + "69be4f4174bd4da37afdb192_Frame%20209787905206.avif", "partners/amplify-black.webp", true],
  [CMS + "69be4d65eba1e828c012faaf_logos02.avif", "partners/amplify-white.webp", true],
  [CMS + "69be4e517c649ff37249101f_img06.avif", "partners/zacua.webp", true],
  [CMS + "69be4f3b496fe0451c164c11_Frame%20209787904805.avif", "partners/zacua-black.webp", true],
  [CMS + "69be4d5c4a012df18c6c7c64_logos03.avif", "partners/zacua-white.webp", true],
  [CMS + "69be4e69f542c4037243e83e_img03.avif", "partners/acciona.webp", true],
  [CMS + "69be4f221a628ca2cbdf3e69_Frame%20209787904602.avif", "partners/acciona-black.webp", true],
  [CMS + "69be4d49d73ae9c20b51af34_logos06.avif", "partners/acciona-white.webp", true],
  [CMS + "69be4e7176090dfd1fad528b_img02.avif", "partners/aecon.webp", true],
  [CMS + "69be4f1887bd7ee5ef2f108e_Frame%20209787933501.avif", "partners/aecon-black.webp", true],
  [CMS + "69be4d44fd26991a0d6a445e_logos07.avif", "partners/aecon-white.webp", true],
  [CMS + "69be4e784a012df18c6c8846_img01.avif", "partners/grand-forks.webp", true],
  [CMS + "69be4ee5b7aaa1798480776e_logos081.avif", "partners/grand-forks-black.webp", true],
  [CMS + "69be4d3e9acd4450638e8a75_logos08.avif", "partners/grand-forks-white.webp", true],
  // press
  [CMS + "6af23a690be7c6f07febcfd5_DSC_7215%20(3).jpg", "press/one-year.webp", true],
  [CMS + "6aab5fd25b865c2f8d2127c0_Seed%20Baner%20v4%20crop.png", "press/seed.webp", true],
  [CMS + "6a5d0aab1dbe3179dcb587fd_Mini%20Pilot%20Blog%20Photo.jpg", "press/mini-pilot.webp", true],
  [CMS + "6a303cfeec908c85c2373a7b_BBAxCURA%20Announcement.avif", "press/bba.webp", true],
  // hero loop video (Vimeo progressive rendition)
  ["https://player.vimeo.com/progressive_redirect/playback/1173981902/rendition/1080p/file.mp4%20%281080p%29.mp4?loc=external&signature=5ff5a4e7412bd4ff5983e5ae71bc474b9af82627b1200fcf9a43fd123d8d2351", "loop.mp4", false],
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

let done = 0, skipped = 0, failed = 0;
for (const [url, local, convert] of assets) {
  const out = join(OUT, local);
  if (await exists(out)) { skipped++; continue; }
  await mkdir(join(out, ".."), { recursive: true });
  try {
    const buf = await fetchBuf(url);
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
