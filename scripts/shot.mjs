import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3200";
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});
await page.goto(url, { waitUntil: "networkidle" });

// Форсируем видимость scroll-анимаций (motion whileInView стартует с opacity:0)
await page.addStyleTag({
  content:
    'html{scroll-behavior:auto!important}[style*="opacity"]{opacity:1!important;transform:none!important}',
});
await page.waitForTimeout(1200);

await page.screenshot({ path: "/tmp/shot_hero.png" });

const targets = [
  ["stats", 'section:has(:text("Выставка российских брендов"))'],
  ["about", "#about"],
  ["directions", 'section:has(h2:text("Основные направления"))'],
  ["program", "#program"],
  ["speakers", "#speakers"],
  ["partners", "#partners"],
  ["participants", "#participants"],
  ["cta", 'section:has(h2:text("Станьте частью"))'],
  ["footer", "#contacts"],
];

for (const [name, sel] of targets) {
  try {
    const el = page.locator(sel).first();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await el.screenshot({ path: `/tmp/sec_${name}.png` });
    console.log(`ok  ${name}`);
  } catch (e) {
    console.log(`FAIL ${name}: ${e.message.split("\n")[0]}`);
  }
}
await browser.close();
console.log("done");
