// Draws the 1200×630 social share cards in public/images/share/ (one for the
// home page, one for the estimate page, one per service page).
// Run after changing a service, its photo or the phone number:
//   node scripts/make-share-images.mjs
// Needs Playwright with Chromium (npx playwright install chromium) and network
// access to Google Fonts.
import { chromium } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const pub = (p) => resolve(root, "public", p.replace(/^\//, ""));
const dataUrl = (p, type) => `data:${type};base64,${readFileSync(pub(p)).toString("base64")}`;

const site = readFileSync(resolve(root, "src/data/site.ts"), "utf8");
const services = readFileSync(resolve(root, "src/data/services.ts"), "utf8");
const phone = site.match(/display: "([^"]+)"/)[1];
const tradeNames = Object.fromEntries(
  [...site.matchAll(/slug: "([\w-]+)",\n\s+name: "([^"]+)"/g)].map((m) => [m[1], m[2]]),
);
const heroFor = (slug) => {
  const block = services.split(/\n  \{\n    slug: /).find((b) => b.startsWith(`"${slug}"`)) ?? "";
  return block.match(/heroImage: \{\n\s+src: "([^"]+)"/)?.[1] ?? "/images/home/workshop-hero.jpg";
};
const slugs = [...services.matchAll(/\n    slug: "([\w-]+)",\n    metaTitle/g)].map((m) => m[1]);

const cards = [
  { file: "home", label: "Wauconda, IL · Greater Chicagoland", title: "One crew for the whole fix&#8209;it list.", photo: "/images/home/workshop-hero.jpg" },
  { file: "estimate", label: "No-obligation · We come to you", title: "Free estimates.", photo: "/images/home/workshop-hero.jpg" },
  ...slugs.map((slug) => ({
    file: slug,
    label: "Services · Wauconda, IL",
    title: tradeNames[slug] ?? slug,
    photo: heroFor(slug),
  })),
];

const logo = dataUrl("/images/logo/1stop-logo-dark.svg", "image/svg+xml");
const html = (c) => `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,700;62..125,800&family=Inter:wght@500;600&family=JetBrains+Mono:wght@500&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0E1013;color:#F4F1EC;font-family:Inter,sans-serif;position:relative;overflow:hidden}
.photo{position:absolute;inset:0 0 0 520px;background:url(${dataUrl(c.photo, "image/jpeg")}) center/cover}
.photo:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0E1013 0%,rgba(14,16,19,.55) 30%,rgba(14,16,19,0) 60%)}
.panel{position:absolute;inset:0;padding:56px 64px;display:flex;flex-direction:column;justify-content:space-between;width:760px}
.logo{height:72px;width:auto;align-self:flex-start}
.label{font-family:"JetBrains Mono",monospace;font-size:20px;letter-spacing:.08em;text-transform:uppercase;color:#F26B63;margin-bottom:18px}
h1{font-family:Archivo,sans-serif;font-variation-settings:"wdth" 72;font-weight:800;font-size:${c.title.length > 22 ? 96 : 112}px;line-height:.92;letter-spacing:-.02em;text-transform:uppercase}
.foot{display:flex;align-items:center;gap:22px;font-size:26px;font-weight:600}
.cta{background:#D21B1B;color:#fff;padding:14px 22px;border-radius:999px}
.bar{position:absolute;left:0;right:0;bottom:0;height:10px;background:#D21B1B}
</style></head><body>
<div class="photo"></div>
<div class="panel">
  <img class="logo" src="${logo}">
  <div><div class="label">${c.label}</div><h1>${c.title}</h1></div>
  <div class="foot"><span class="cta">Free estimate</span><span>Call ${phone}</span></div>
</div>
<div class="bar"></div>
</body></html>`;

mkdirSync(pub("/images/share"), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  await page.setContent(html(c), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: pub(`/images/share/${c.file}.jpg`), type: "jpeg", quality: 82 });
  console.log("wrote", c.file);
}
await browser.close();
