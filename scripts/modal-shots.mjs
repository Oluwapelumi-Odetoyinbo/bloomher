import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

async function open(name) {
  await page.goto("http://127.0.0.1:5173", { waitUntil: "load", timeout: 60000 });
  await page.evaluate(() => {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  });
  await page.waitForTimeout(500);
  if (name === "donate") {
    await page.getByRole("button", { name: /fund the first outreach/i }).first().click();
  } else if (name === "volunteer") {
    await page.getByRole("button", { name: /^volunteer$/i }).first().click();
  } else {
    await page.getByRole("button", { name: /see the full wishlist/i }).first().click();
  }
  await page.waitForTimeout(600);
}

for (const width of [1440, 390]) {
  await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
  for (const name of ["donate", "volunteer", "supplies"]) {
    await open(name);
    await page.screenshot({
      path: `${process.env.TEMP}\\bloomher-${width}-modal-${name}.png`,
    });
  }
}

await browser.close();
