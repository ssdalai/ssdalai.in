import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { local } from "./local.mjs";
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const p = await browser.newPage({
    reducedMotion: "reduce",
    colorScheme: "light",
  });
  p.setDefaultTimeout(6500);
  const base = process.env.SITE || "https://preview.test";
  if (!process.env.SITE) await local(p);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const paths = [
    ...readFileSync("sitemap.xml", "utf8").matchAll(
      /<loc>https:\/\/ssdalai.in([^<]+)<\/loc>/g,
    ),
  ].map((m) => m[1]);
  async function fit(width) {
    await p.setViewportSize({ width, height: 880 });
    await p.evaluate(() => document.fonts.ready);
    const overflow = await p.evaluate(() =>
      document.documentElement.scrollWidth > innerWidth + 1
        ? [...document.querySelectorAll("body *")]
            .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
            .slice(0, 5)
            .map((el) => el.tagName + "." + el.className)
        : null,
    );
    if (overflow) errors.push([p.url(), width, overflow]);
  }
  if (!process.env.SITE)
    for (const path of paths) {
      const res = await p.goto(base + path);
      assert.equal(res.status(), 200);
      assert.equal(await p.locator("h1").count(), 1);
      const links = await p
        .locator('a[href^="/"]')
        .evaluateAll((els) => els.map((el) => el.pathname));
      for (const l of links) assert(paths.includes(l) || l.endsWith(".pdf"), l);
      for (const w of [320, 390, 768, 930, 1440]) await fit(w);
    }
  await p.goto(base + "/");
  await p.waitForSelector(".heatmap span");
  for (const width of [1380, 390, 320, 768]) {
    await fit(width);
    if (process.env.SHOTS)
      await p.screenshot({ path: "/tmp/home" + width + ".jpg", quality: 86 });
  }
  await fit(1380);
  if (process.env.SHOTS)
    for (const section of [
      "projects",
      "skills",
      "activity",
      "about",
      "contact",
    ])
      await p
        .locator("#" + section)
        .screenshot({ path: "/tmp/" + section + ".jpg" });
  await p.click("#shuffle");
  assert.match(await p.textContent("#caption"), /Cinquefoil/);
  await p.click("#theme");
  await p.click("#theme");
  assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
  await p.click('[data-filter="AI/ML"]');
  assert.equal(await p.locator(".card:visible").count(), 4);
  await p.click('[data-filter="All"]');
  await p.click("#more");
  assert.equal(await p.locator(".card:visible").count(), 10);
  for (const btn of await p.locator("[data-tech]").all()) {
    await btn.click();
    assert(
      (await p.locator("#matched a:visible").count()) > 0,
      await btn.innerText(),
    );
  }
  await p.keyboard.press("Control+k");
  await p.fill("#command", "FolioPeak");
  await p.press("#command", "Enter");
  await p.waitForURL("**/projects/foliopeak/");
  await p.click('[data-menu="shell"]');
  await p.fill("#command", "notes");
  await p.press("#command", "Enter");
  await p.waitForURL("**/notes/");
  await p.locator(".note").first().click();
  await p.waitForSelector("#progress", { state: "attached" });
  await p.goto(base + "/resume/");
  assert(await p.locator("a[download]").count());
  assert.equal((await p.goto(base + "/no-such-page/")).status(), 404);
  assert.match(await p.innerText("h1"), /Off the map/);
  assert.deepEqual(errors, []);
  console.log(
    "Passed layouts, links, controls, project navigation, writing, résumé and 404 at",
    base,
  );
} finally {
  await browser.close();
}
