import { chromium } from "playwright";

const browser = await chromium.launch();
const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.on("pageerror", (err) => errors.push(err.message));

for (const width of [320, 390, 768, 1024, 1440]) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto("http://127.0.0.1:5173", { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(900);
  const result = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflowing = [...document.querySelectorAll("body *")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1);
      })
      .slice(0, 8)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      overflowing,
      images: [...document.images].map((img) => ({
        src: img.getAttribute("src"),
        loaded: img.complete && img.naturalWidth > 0,
      })),
    };
  });
  console.log(`\n== ${width}px ==`);
  console.log("scrollWidth", result.scrollWidth, "clientWidth", result.clientWidth);
  console.log("overflowing:", result.overflowing.length ? result.overflowing : "none");
  const broken = result.images.filter((img) => !img.loaded);
  console.log("broken images:", broken.length ? broken : "none");
}

// anchor targets
await page.setViewportSize({ width: 1440, height: 1000 });
await page.goto("http://127.0.0.1:5173", { waitUntil: "load", timeout: 60000 });
const anchors = await page.evaluate(() =>
  [...document.querySelectorAll('a[href^="#"]')]
    .map((a) => a.getAttribute("href"))
    .filter((href, i, all) => all.indexOf(href) === i)
    .map((href) => ({ href, exists: !!document.querySelector(href) })),
);
console.log("\nanchors:", anchors);

// mobile menu escape
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://127.0.0.1:5173", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(600);
await page.getByRole("button", { name: /open menu/i }).click();
await page.waitForTimeout(300);
const menuOpen = await page.locator("#mobile-menu").isVisible();
await page.keyboard.press("Escape");
await page.waitForTimeout(300);
const menuClosed = (await page.locator("#mobile-menu").count()) === 0;
console.log("\nmenu opens:", menuOpen, "| escape closes:", menuClosed);

console.log("\nconsole errors:", errors.length ? errors : "none");
await browser.close();
