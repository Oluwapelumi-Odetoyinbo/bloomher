import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://127.0.0.1:5173", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(800);
await page.getByRole("button", { name: /open menu/i }).click();
await page.waitForTimeout(500);

const info = await page.evaluate(() => {
  const menu = document.querySelector("#mobile-menu");
  if (!menu) return { exists: false };
  const cs = getComputedStyle(menu);
  const rect = menu.getBoundingClientRect();
  const atPoint = document.elementFromPoint(195, 300);
  return {
    exists: true,
    rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
    position: cs.position,
    display: cs.display,
    opacity: cs.opacity,
    zIndex: cs.zIndex,
    background: cs.backgroundColor,
    transform: cs.transform,
    filter: cs.filter,
    topElement: atPoint?.tagName + "." + (atPoint?.className || ""),
    headerStyle: (() => {
      const h = document.querySelector("header");
      if (!h) return null;
      const hcs = getComputedStyle(h);
      return { zIndex: hcs.zIndex, backdropFilter: hcs.backdropFilter, position: hcs.position };
    })(),
  };
});

console.log(JSON.stringify(info, null, 2));
await browser.close();
