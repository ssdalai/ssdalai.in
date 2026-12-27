import { local } from "./local.mjs";
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  colorScheme: "light",
});
const base = "https://preview.test";
await local(page);
await page.goto(base + "/resume/");
await page.emulateMedia({ media: "print" });
await page.evaluate(() => document.fonts.ready);
mkdirSync("output/pdf", { recursive: true });
await page.pdf({
  path: "output/pdf/Sudhansu-Sekhar-Dalai.pdf",
  format: "A4",
  preferCSSPageSize: true,
  printBackground: true,
  tagged: true,
});
await page.emulateMedia({ media: "screen", reducedMotion: "reduce" });
await page.goto(base);
await page.addStyleTag({
  content:
    '.hero{height:630px;padding:0} header,.actions,figcaption,.meta,section:not(.hero),footer{display:none}.intro:after{content:"ssdalai.in";font:20px Plex} .intro p{margin-bottom:40px}',
});
await page.evaluate(() => document.fonts.ready);
await page.waitForFunction(() => document.querySelector("canvas").width > 300);
await page.screenshot({ path: "share.png" });
await browser.close();
