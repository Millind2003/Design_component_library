// Downloads the crosswalk.cl assets into public/sites/crosswalk/
// Run: node scripts/download-assets-crosswalk.mjs
//
// Webflow serves AVIF photos; those are re-encoded to WebP via sharp. The
// line-drawing SVGs (hero machine parts, value graphics, machine-2 layers)
// and the two paper textures are kept as-is. PP Neue Montreal is proprietary
// and not vendored (Inter stands in, see src/app/layout.tsx).
import { mkdir, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const OUT = join(process.cwd(), "public", "sites", "crosswalk");
const CDN = "https://cdn.prod.website-files.com/69fb9da05de59ddbc2788434/";

// [remote, local, convertToWebp]
const assets = [
  ["6a0f0cb8e86c2acb37287e8a_Back%20Texture.png", "texture-green.png", false],
  ["6a0f79328818427df2751829_Back%20Texture%20dark.png", "texture-dark.png", false],
  ["6a0f405d3bad80224a2d2d31_Arrow%203.svg", "arrow.svg", false],
  // hero machine
  ["6a0f3e60261932e5de83056f_machine1.svg", "hero/machine1.svg", false],
  ["6a1d99c4be1bf974d0fa618d_circle1.svg", "hero/circle1.svg", false],
  ["6a1d9b60be1bf974d0fb7540_045125d724e3d3da9651e88b0d10fcea_Circle2.svg", "hero/circle2.svg", false],
  ["6a1d9d8e31bb575a6c319755_circle3.svg", "hero/circle3.svg", false],
  ["6a1d9e726f8113a563f29ee2_circle4.svg", "hero/circle4.svg", false],
  ["6a1d8403cbe37a65911838c7_Machine1%20p13.svg", "hero/p13.svg", false],
  ["6a1d8403820331831a7f605a_Machine1%20p14.svg", "hero/p14.svg", false],
  ["6a1d84032990b758d25bb5b5_Machine1%20p15.svg", "hero/p15.svg", false],
  ["6a1d8403f1f933e424c2a429_Machine1%20p16.svg", "hero/p16.svg", false],
  ["6a1d8403d9666c6b4b02192e_Machine1%20p17.svg", "hero/p17.svg", false],
  ["6a1d84040bbcdc3981a37aef_Machine1%20p18.svg", "hero/p18.svg", false],
  ["6a1d840433049a00c7ea74fe_Machine1%20p19.svg", "hero/p19.svg", false],
  ["6a1d8404dda2aef006c65947_Machine1%20p20.svg", "hero/p20.svg", false],
  ["6a1d8404a433a9f034a33966_Machine1%20p21.svg", "hero/p21.svg", false],
  ["6a1d8404424a2b342c8f8e23_Machine1%20p22.svg", "hero/p22.svg", false],
  // values graphics
  ["6abe8564b8322e0cfd6f32fe_8677de16f08c937baf37a57ee77ffe41_inner-circle-m3.svg", "values/inner-circle-m3.svg", false],
  ["6abe853b67929c402c9bf58b_cbf42e5a743c9f3bf42a54a512b2bb55_maquina-scroll-3.svg", "values/maquina-scroll-3.svg", false],
  ["6abe6c2db68b0fb91ad0e616_a02d65411512951eba425730ef15fa43_cirlce-machine.svg", "values/circle-machine.svg", false],
  ["6abe712c315193ea6cb73f8a_maquina-s-2-inner-c.svg", "values/maquina-s-2-inner-c.svg", false],
  ["6abe70d0b763a9e55e64e8fb_maquina-scroll-2.svg", "values/maquina-scroll-2.svg", false],
  // big quotes
  ["6a29e4282a2f0908323b58c4_d971761f386cd211c383ea58a4a9ee35_crosswalk-big.avif", "quote-crosswalk.webp", true],
  ["6a0f7b79ec829a7bca7d36d8_background-image-2.avif", "quote-2.webp", true],
  // services
  ["6a0f5e5d7c1df8b3379c265c_Group%2016219.avif", "services/01.webp", true],
  ["6a0f5e829946474ce0df2a90_zeng-yili-Kx_Y52zF08A-unsplash%202.avif", "services/02.webp", true],
  ["6a0f5e976ef061906ff6efea_Group%2016220.avif", "services/03.webp", true],
  ["6a0f5e779946474ce0df23f7_zeng-yili-Kx_Y52zF08A-unsplash%206.avif", "services/04.webp", true],
  ["6a0f5ea24915b33142525494_zeng-yili-Kx_Y52zF08A-unsplash%201.avif", "services/05.webp", true],
  ["6a29e5f44b042d3d23ff00ab_c4bd48eb4b42696994f9d32f139dc375_vert6.avif", "services/06.webp", true],
  ["6a2f3032cdf959c0332ee7d3_newservice.avif", "services/07.webp", true],
  // team
  ["6a2825489ae572f915b33563_2e7e4a0436cd4667ca8908421dbc4063_carolina.avif", "team/carolina-veas.webp", true],
  ["6a1718eb8d373abfdd4051a0_69fa1b6cfe2da7f2e672e923b99dd7f9_zeng-yili-Kx_Y52zF08A-unsplash%2014.avif", "team/jose-maria-hurtado.webp", true],
  ["6a22f5b2e3a1119a0c2ce8a5_marina.avif", "team/mariana-sepulveda.webp", true],
  ["6a1718eb01e24bf3474a94a6_1fcf79ab896afe0d792f30d6918b11a0_zeng-yili-Kx_Y52zF08A-unsplash%2012.avif", "team/patricio-lopez.webp", true],
  ["6a1718eb6a10ed608c13633c_8f83d6de0fe279edf31d866230deb01d_zeng-yili-Kx_Y52zF08A-unsplash%2010.avif", "team/german-goni.webp", true],
  ["6a22f59284b5a7e436f8a984_zeng-yili-Kx_Y52zF08A-unsplash%2020.avif", "team/ricardo-seguel.webp", true],
  ["6a32827ceba701a304ef8ec1_francisco.avif", "team/francisco-corona.webp", true],
  // stories
  ["6a171f62299ebed0392ee819_story1.avif", "stories/story1.webp", true],
  ["6a171f61c21a92c4eae8db69_story2.avif", "stories/story2.webp", true],
  ["6a171f61e26efe4dcc53e0c5_story3.avif", "stories/story3.webp", true],
  ["6a171f61f073cd1c62f1a71a_story4.avif", "stories/story4.webp", true],
  // machine 2
  ["6a295720eded84605172449a_d47a089ac1d89bc7681673eecbb3c430_machine3-line1.svg", "machine2/line1.svg", false],
  ["6a2ff4bb274758771a3f3703_Machine2%202.svg", "machine2/p2.svg", false],
  ["6a2ff4bb24cd8c1641c57a92_Machine2%203.svg", "machine2/p3.svg", false],
  ["6a2ff4bb387b8055a75fe5a4_Machine2%204.svg", "machine2/p4.svg", false],
  ["6a2ff4bbbc06e830094cb1bb_Machine2%205.svg", "machine2/p5.svg", false],
  ["6a2ff4bb78fbca514e0de07b_Machine2%206.svg", "machine2/p6.svg", false],
  ["6a2ff4bb02dbd296fe079e9a_Machine2%207.svg", "machine2/p7.svg", false],
  ["6a2ff4bb76db3a08b92d261c_Machine2%208.svg", "machine2/p8.svg", false],
  ["6a300d0a555b0b9b390621ff_facab93c1c70eaa50f4e70c96996808c_machine%202b.svg", "machine2/machine-2b.svg", false],
  ["6a300de577b11598ad70acb8_Machine2-circle.svg", "machine2/circle.svg", false],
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
for (const [remote, local, convert] of assets) {
  const out = join(OUT, local);
  if (await exists(out)) { skipped++; continue; }
  await mkdir(join(out, ".."), { recursive: true });
  try {
    const buf = await fetchBuf(CDN + remote);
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
