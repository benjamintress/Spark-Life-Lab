import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const read = (path) => readFileSync(join(process.cwd(), path), "utf8");

const page = read("app/newsletter-confirmed/page.tsx");
const nav = read("data/site.ts") + read("components/site-header.tsx") + read("components/site-footer.tsx");

test("newsletter confirmation page is hidden and evergreen", () => {
  assert.match(page, /path: "\/newsletter-confirmed\/"/);
  assert.match(page, /noindex: true/);
  assert.doesNotMatch(read("app/sitemap.ts"), /path: "\/newsletter-confirmed\/"/);
  assert.doesNotMatch(nav, /newsletter-confirmed/);
  assert.doesNotMatch(page, /\b20\d\d\b/, "no edition dates");
});

test("newsletter confirmation page carries the approved copy and links", () => {
  assert.match(page, /The SparkLifeLab Newsletter/);
  assert.match(page, /Welcome to Life in&nbsp;Full!/);
  assert.match(page, /Your subscription is confirmed\./);
  assert.match(page, /fresh perspectives,\s+practical reflections, and inspiring discoveries for a more fulfilling life\./);
  assert.match(page, /why not explore what we’ve shared so far\?/);
  assert.match(page, /NEWSLETTER_URL = "https:\/\/sparklifelab\.kit\.com"/);
  assert.match(page, />\s*Explore our newsletter\s*</);
  assert.match(page, /Bärbel, Gunther, and Scott/);
  assert.match(page, /Co-founders of SparkLifeLab/);
  assert.doesNotMatch(page, /Back to SparkLifeLab|newsletter-confirmed-back/);
  const css = read("app/newsletter-confirmed/newsletter-confirmed.css");
  assert.match(css, /\/images\/sparklifelab-spark\.png/);
  assert.doesNotMatch(css, /newsletter-confirmed-mark|border-radius/);
});

test("newsletter confirmation page holds no form or subscription logic", () => {
  assert.doesNotMatch(page, /<form|KitForm|kit-form|index\.js|fetch\(|useEffect/);
});
