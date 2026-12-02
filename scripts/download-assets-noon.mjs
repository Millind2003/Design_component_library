// Downloads the noon.world assets into public/sites/noon/
// Run: node scripts/download-assets-noon.mjs
//
// noon.world is a Shopify storefront; images come from its CDN with a `width`
// query. Each raster photo is fetched at the largest width the live site
// requests (from the srcset) and re-encoded to WebP via sharp, which keeps the
// repo small without visible loss at the rendered sizes. Theme icons (SVG), the
// footer symbol PNG, press logos and the small effect icons are kept as-is.
//
// The proprietary web fonts (Styrene A, Colophon "Regular", Apercu Mono) are
// intentionally not downloaded — see src/app/layout.tsx for the substitutes.
import { mkdir, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const OUT = join(process.cwd(), "public", "sites", "noon");
const FILES = "https://noon.world/cdn/shop/files/";
const THEME = "https://noon.world/cdn/shop/t/4/assets/";
const SHOP = "https://cdn.shopify.com/s/files/1/0671/5382/1848/files/";

// [url, local name, width | 0 (as-is), convertToWebp]
const photo = (name, w, local = name) => [FILES + name, local.replace(/\.(png|jpe?g)$/i, ".webp"), w, true];
const raw = (base, name, local = name) => [base + name, local, 0, false];

const assets = [
  // ---- home
  photo("Holiday_Header2.png?v=1795458036", 1800, "holiday-header-desktop.png"),
  photo("NOON_Holiday_Header_M_0bbb5174-d5df-481a-baf6-a74bc586950d.png?v=1795458353", 1080, "holiday-header-mobile.png"),
  photo("NOON_Focus_Bottle.png?v=1729685022", 1200, "noon-focus-bottle.png"),
  photo("NOON_Chill_Bottle.png?v=1729685022", 1200, "noon-chill-bottle.png"),
  photo("NOON_Sleep_bottle.png?v=1729685022", 1200, "noon-sleep-bottle.png"),
  photo("NOON-science.png?v=1786962049", 1640, "noon-science.png"),
  photo("PDP_science_Image.png?v=1786965959", 1000, "pdp-science-image.png"),
  photo("6128b304c471a3601420e1a56cbc87ec01c91e2b.jpg?v=1786720588", 1600, "ethos-splash.jpg"),
  photo("NOON_Hand_holding_gummy.png?v=1729674964", 1600, "noon-hand-holding-gummy.png"),
  photo("6f552996730f1856d6037c161fbf583de953fcbd.jpg?v=1787047637", 2400, "promo-sleep.jpg"),
  photo("Frame_445.png?v=1792741441", 1600, "signup-image.png"),
  photo("Group_63399289-2.png?v=1794921259", 600, "signup-logo.png"),
  raw(SHOP, "vogue_logo.png?v=1729068353&width=400", "press/vogue.png"),
  raw(SHOP, "elle_logo.png?v=1729068354&width=400", "press/elle.png"),
  raw(SHOP, "wallpaper_logo.png?v=1729068356&width=400", "press/wallpaper.png"),
  raw(SHOP, "hunger_logo.png?v=1729068358&width=400", "press/hunger.png"),
  raw(SHOP, "bazaar_logo.png?v=1729068359&width=400", "press/bazaar.png"),
  raw(SHOP, "vanity_fair_logo.png?v=1729068360&width=400", "press/vanity-fair.png"),
  raw(SHOP, "marie_claire_logo.png?v=1729068362&width=400", "press/marie-claire.png"),
  // ---- theme icons
  raw(THEME, "icon-logo.svg?v=167893098204117834541793269321", "icons/logo.svg"),
  raw(THEME, "icon-snowflake.svg?v=128994758090979869151793269321", "icons/snowflake.svg"),
  raw(THEME, "icon-snowflake-big.svg?v=136048453400485633681793269321", "icons/snowflake-big.svg"),
  raw(THEME, "icon-menu.svg?v=157531051947025865961793269321", "icons/menu.svg"),
  raw(THEME, "icon-close-black.svg?v=36869091663335888051793269321", "icons/close-black.svg"),
  raw(THEME, "icon-gummy-inner.svg?v=2319878035781907771793269321", "icons/gummy-inner.svg"),
  raw(THEME, "icon-arrow.svg?v=116482814511274689991793269321", "icons/arrow.svg"),
  raw(THEME, "icon-arrow-white.svg?v=131527148866180556831793269321", "icons/arrow-white.svg"),
  raw(THEME, "icon-arrow-right-up.svg?v=44731437777747132961793269321", "icons/arrow-right-up.svg"),
  raw(THEME, "icon-chevron-down.svg?v=22520009764447174011793269321", "icons/chevron-down.svg"),
  raw(THEME, "icon-union.svg?v=44519861926202977541793269321", "icons/union.svg"),
  raw(THEME, "icon-instagram.svg?v=11752260518952348291793269321", "icons/instagram.svg"),
  raw(THEME, "icon-tiktok.svg?v=40006894266000635231793269321", "icons/tiktok.svg"),
  raw(THEME, "icon-noon-world-footer.svg?v=71343519609174544801793269321", "icons/noon-world-footer.svg"),
  raw(THEME, "icon-noon-world-footer-vertical.svg?v=88828882845741433991793269321", "icons/noon-world-footer-vertical.svg"),
  raw(THEME, "symbol.png?v=84075857109542626981793269322", "symbol.png"),
  raw(THEME, "favicon.png", "favicon.png"),
  // ---- science page
  photo("NOON_mashrooms.png?v=0", 1400, "science/mashrooms.png"),
  photo("NOON_mushrooms.png?v=0", 2800, "science/mushrooms.png"),
  photo("NOON_science_efficacy.png?v=0", 900, "science/efficacy.png"),
  photo("NOON_science_clean_ingredience.png?v=0", 900, "science/clean-ingredients.png"),
  photo("NOON_ChocoDuo5.jpg?v=0", 900, "science/choco-duo-5.jpg"),
  photo("DR_2.png?v=1729598476", 460, "science/dr-christine-wong.png"),
  photo("NOON_gummies.png?v=0", 2400, "science/gummies.png"),
  raw(FILES, "gummyOuter.svg?v=0&width=300", "science/gummy-outer.svg"),
  raw(FILES, "gummyInner.svg?v=0&width=300", "science/gummy-inner.svg"),
  photo("NOON_matcha_gummie_science.png?v=0", 2400, "science/matcha-gummie.png"),
  // ---- ethos page
  photo("chill_editorial_ethos.png?v=0", 1400, "ethos/chill-editorial.png"),
  photo("focus_gummies_in-hand.png?v=0", 2400, "ethos/focus-gummies-in-hand.png"),
  photo("NOON_small_moments_of_care.png?v=0", 1400, "ethos/small-moments-of-care.png"),
  photo("NOON_Gummy_Texture.png?v=0", 1400, "ethos/gummy-texture.png"),
  photo("Ethos_Image.png?v=0", 1400, "ethos/ethos-image.png"),
  // ---- shop all / holiday
  photo("Focus_Bottle_Gummy.png?v=1769151921", 1600, "shop/focus-bottle-gummy.png"),
  photo("Chill_Bottle_Gummy.png?v=1729683993", 1600, "shop/chill-bottle-gummy.png"),
  photo("Sleep_Bottle_Gummy.png?v=1729683996", 1600, "shop/sleep-bottle-gummy.png"),
  photo("NOON__Gummy_Trifecta.jpg?v=1729090688", 1400, "shop/gummy-trifecta.jpg"),
  photo("Gummy_Macro_-_Sleep.png?v=1734022153", 1200, "shop/gummy-macro-sleep.png"),
  photo("NOON_ChocoDuo1.jpg?v=1729736744", 1400, "shop/choco-duo-1.jpg"),
  photo("NOON_EssentialsKit1.png?v=1794632991", 1400, "shop/essentials-kit.png"),
  photo("gummyscape_1.png?v=0", 1200, "shop/gummyscape.png"),
  photo("NOON_FamilyKit.jpg?v=0", 1600, "shop/family-kit.jpg"),
  photo("NOON_Focus_Sleep.jpg?v=0", 1400, "shop/focus-sleep.jpg"),
  photo("NOON_Focus_Chill.jpg?v=0", 1400, "shop/focus-chill.jpg"),
  photo("NOON_Sleep_Chill.jpg?v=0", 1400, "shop/sleep-chill.jpg"),
  photo("NOON_ChocolateDelights_Compacts_1x1_91776402-3893-423c-bdb8-89f265e45a38.jpg?v=0", 1400, "shop/chocolate-compacts.jpg"),
  photo("NOON_checker_chocolate.png?v=0", 1600, "shop/checker-chocolate.png"),
  photo("people.png?v=1728901960", 1600, "shop/people.png"),
  photo("NOON_Matcha1.jpg?v=1794845038", 1400, "shop/matcha-1.jpg"),
  photo("Holiday_Header2_9fb67085-2c21-49ab-85c1-b8b86da69d46.jpg?v=1795560733", 2400, "shop/holiday-banner.jpg"),
  photo("NOON_Holiday_M.png?v=1795560966", 1600, "shop/holiday-banner-mobile.png"),
  // ---- product pages
  photo("NOON_Sleep2.jpg?v=1750521712", 1600, "pdp/sleep-2.jpg"),
  photo("NOON_Sleep3.jpg?v=1750521712", 1600, "pdp/sleep-3.jpg"),
  photo("NOON_Sleep5.jpg?v=0", 1600, "pdp/sleep-5.jpg"),
  photo("NOON_Sleep6.jpg?v=1729378656", 1000, "pdp/sleep-6.jpg"),
  photo("NOON_Sleep7.jpg?v=1729378656", 1000, "pdp/sleep-7.jpg"),
  photo("NOON_Sleep8.jpg?v=1729378656", 1000, "pdp/sleep-8.jpg"),
  photo("NOON_Focus2.jpg?v=0", 1600, "pdp/focus-2.jpg"),
  photo("NOON_Focus3.jpg?v=0", 1600, "pdp/focus-3.jpg"),
  photo("NOON_Focus4.jpg?v=0", 1600, "pdp/focus-4.jpg"),
  photo("NOON_Focus5.jpg?v=0", 1600, "pdp/focus-5.jpg"),
  photo("NOON_Focus_Detail.jpg?v=0", 1000, "pdp/focus-detail.jpg"),
  photo("NOON_Focus_Editorial.jpg?v=0", 1000, "pdp/focus-editorial.jpg"),
  photo("NOON_FocusEd.jpg?v=0", 1000, "pdp/focus-ed.jpg"),
  photo("NOON_Chill2.jpg?v=0", 1600, "pdp/chill-2.jpg"),
  photo("NOON_Chill3.jpg?v=0", 1600, "pdp/chill-3.jpg"),
  photo("NOON_Chill5.jpg?v=0", 1600, "pdp/chill-5.jpg"),
  photo("NOON_Chill6.jpg?v=0", 1000, "pdp/chill-6.jpg"),
  photo("NOON_Chill7.jpg?v=0", 1000, "pdp/chill-7.jpg"),
  photo("NOON_Chill8.jpg?v=0", 1000, "pdp/chill-8.jpg"),
  photo("NOON_DiscoveryKit2.jpg?v=0", 1000, "pdp/discovery-kit-2.jpg"),
  photo("NOON_DiscoveryKit3.jpg?v=0", 1000, "pdp/discovery-kit-3.jpg"),
  photo("NOON_DiscoveryKit4.jpg?v=0", 1000, "pdp/discovery-kit-4.jpg"),
  photo("NOON_ChocoDuo2.jpg?v=0", 1600, "pdp/choco-duo-2.jpg"),
  photo("NOON_Gummy_Texture.jpg?v=0", 1600, "pdp/gummy-texture.jpg"),
  raw(SHOP, "NOON_Time_to_work.png?v=1729602488", "pdp/effect-time-to-work.png"),
  raw(SHOP, "NOON_After_effect.png?v=1729602488", "pdp/effect-after-effect.png"),
  raw(SHOP, "NOON_Neurosience.png?v=1729602488", "pdp/effect-neuroscience.png"),
  raw(SHOP, "NOON_Experience.png?v=1729602488", "pdp/effect-experience.png"),
  // ---- herbal index icons (also used by the PDP ingredient marquee)
  ...[
    "american_ginseng", "ashwagandha_root", "cacao_seed_extract", "calendula", "chaga_mushroom", "chamomile_leaf",
    "cordyceps_mushroom", "echinacea_purpe_angustifolia", "gaba", "goji_berry", "green_tea_leaf", "l_theanine",
    "lions_mane_mushroom", "magnesium_glycinate", "maitake_mushroom", "passionflower", "poria_cocos_mushroom", "reishi",
    "rhodiola_rosea_root", "schisandra", "shiitake_mushroom", "tremella_mushroom", "turkey_tail_mushroom", "valerian_root",
  ].map((n) => raw(FILES, `${n}.svg?v=0&width=180`, `herbs/${n.replace(/_/g, "-")}.svg`)),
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
for (const [url, local, width, toWebp] of assets) {
  const out = join(OUT, local);
  if (await exists(out)) { skipped++; continue; }
  await mkdir(join(out, ".."), { recursive: true });
  const src = width ? `${url}${url.includes("?") ? "&" : "?"}width=${width}` : url;
  try {
    const buf = await fetchBuf(src);
    if (toWebp) {
      await sharp(buf).webp({ quality: 84 }).toFile(out);
    } else {
      await writeFile(out, buf);
    }
    done++;
    console.log("ok", local);
    await sleep(150);
  } catch (e) {
    failed++;
    console.error("FAIL", local, e.message);
  }
}
console.log(`done=${done} skipped=${skipped} failed=${failed}`);
