import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});

async function prepare(width, height) {
  await page.setViewportSize({ width, height });
  await page.goto("http://127.0.0.1:5173", { waitUntil: "networkidle" });
  await page.evaluate(() => {
    document.querySelectorAll(".reveal").forEach((element) => {
      element.classList.add("is-visible");
    });
    document.querySelectorAll("img").forEach((image) => {
      image.loading = "eager";
    });
  });
  await page.evaluate(async () => {
    const height = document.body.scrollHeight;
    for (let y = 0; y < height; y += 700) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);
}

async function captureSections(prefix, selectors) {
  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.display = "none";
  });
  for (const [name, selector] of selectors) {
    const element = page.locator(selector);
    await element.screenshot({
      path: `${process.env.TEMP}\\${prefix}-${name}.png`,
    });
  }
  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.display = "";
  });
}

await prepare(1440, 1000);
await page.screenshot({
  path: process.env.TEMP + "\\bloomher-desktop-full.png",
  fullPage: true,
});
await captureSections("bloomher-desktop", [
  ["hero", "#top"],
  ["reality", "#why"],
  ["about", "#about"],
  ["programs", "#programs"],
  ["fieldnote", "#field-note"],
  ["plan", "#plan"],
  ["involved", "#involved"],
  ["giving", "#giving"],
  ["faq", "#faq"],
  ["founder", "#founder"],
]);

await prepare(390, 844);
await page.screenshot({
  path: process.env.TEMP + "\\bloomher-mobile-full.png",
  fullPage: true,
});
await captureSections("bloomher-mobile", [
  ["hero", "#top"],
  ["reality", "#why"],
  ["about", "#about"],
  ["programs", "#programs"],
  ["fieldnote", "#field-note"],
  ["plan", "#plan"],
  ["involved", "#involved"],
  ["giving", "#giving"],
  ["faq", "#faq"],
  ["founder", "#founder"],
]);

await browser.close();
