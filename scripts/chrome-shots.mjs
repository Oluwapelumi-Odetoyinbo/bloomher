import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

await page.goto("http://127.0.0.1:5173", { waitUntil: "load", timeout: 60000 });
await page.evaluate(() => {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
});
await page.waitForTimeout(800);
await page.locator("footer").screenshot({ path: `${process.env.TEMP}\\bloomher-1440-footer.png` });

await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://127.0.0.1:5173", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(800);
await page.screenshot({ path: `${process.env.TEMP}\\bloomher-390-header.png` });
await page.getByRole("button", { name: /open menu/i }).click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${process.env.TEMP}\\bloomher-390-menu.png` });
await page.getByRole("button", { name: /close menu/i }).click();
await page.waitForTimeout(300);
await page.locator("footer").scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
await page.locator("footer").screenshot({ path: `${process.env.TEMP}\\bloomher-390-footer.png` });

await browser.close();
