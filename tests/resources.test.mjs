import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const read = (path) => readFileSync(join(process.cwd(), path), "utf8");

const index = read("app/resources/page.tsx");
const worksheet = read("app/resources/your-year-in-seven-pictures/page.tsx");
const download = read("app/resources/your-year-in-seven-pictures/download/page.tsx");
const clarity = read("app/resources/midlife-clarity-check/page.tsx");
const config = read("lib/year-in-seven-pictures.ts");
const form = read("components/year-in-seven-pictures-kit-form.tsx");
const nav = read("data/site.ts") + read("components/site-header.tsx");

test("resources index lists the two resources and stays out of navigation", () => {
  assert.match(index, /title: "Midlife Clarity Check"/);
  assert.match(index, /title: "Your Year in Seven Pictures"/);
  assert.match(index, /\/resources\/midlife-clarity-check\//);
  assert.match(index, /WORKSHEET_PAGE/);
  assert.match(index, /<p className="eyebrow">Start where you are<\/p>/);
  assert.match(index, /Free resources<\/h1>/);
  assert.match(index, /cta: "Take the check"/);
  assert.match(index, /cta: "Get the worksheet"/);
  assert.doesNotMatch(nav, /href: "\/resources\/"/);
});

test("worksheet page carries the approved copy and the privacy link", () => {
  assert.match(worksheet, /Your Year in Seven Pictures<\/h1>/);
  assert.match(worksheet, /your-year-in-seven-pictures-page-1\.jpg/);
  assert.match(worksheet, /choose seven moments worth remembering/);
  assert.match(worksheet, /send one short <span className="nowrap">follow-up\.<\/span>/);
  assert.match(worksheet, /href="\/privacy-policy\/"/);
  assert.match(config, /buttonLabel: "Send me the worksheet"/);
  assert.match(config, /Click the link inside to confirm your email and get the worksheet\./);
  assert.match(config, /uid: "4e25af6c1b"/);
  assert.match(form, /https:\/\/sparklifelab\.kit\.com\/\$\{uid\}\/index\.js/);
  // First name (optional) above email, labelled like the homepage form; same reserved height (no override).
  assert.match(config, /firstNameLabel: "First name"/);
  assert.match(form, /input\[name="fields\[first_name\]"\]/);
  assert.match(read("app/resources/resources.css"), /\.sll-midlife-kit-form\.sll-worksheet-kit-form\s*\{\s*min-height:\s*186px/);
  // Homepage Clarity Check form: reserved height follows the measured one- and two-line button heights.
  assert.match(read("app/globals.css"), /\.sll-midlife-kit-form\s*\{\s*min-height:\s*186px/);
  assert.match(read("app/globals.css"), /@media \(max-width: 469px\), \(min-width: 901px\) and \(max-width: 1089px\)\s*\{\s*\.sll-midlife-kit-form\s*\{\s*min-height:\s*207px/);
  // Same field and button styles as the homepage Clarity Check form.
  assert.match(form, /sll-midlife-kit-form sll-worksheet-kit-form/);
});

test("download page is hidden, has no timed redirect and links home", () => {
  assert.match(download, /noindex: true/);
  assert.match(download, /Your worksheet is ready/);
  assert.match(download, /Open the worksheet \(PDF\)/);
  assert.match(download, /target="_blank"/);
  assert.doesNotMatch(download, /\sdownload=/);
  assert.match(read("next.config.ts"), /Content-Disposition", value: 'inline;/);
  assert.match(download, /Continue to the SparkLifeLab homepage/);
  assert.doesNotMatch(download, /setTimeout|http-equiv|refresh|AutoDownload/i);
  assert.ok(existsSync(join(process.cwd(), "public/downloads/SparkLifeLab-Your-Year-in-Seven-Pictures.pdf")), "worksheet PDF must be in public/downloads");
  assert.match(read("next.config.ts"), /SparkLifeLab-Your-Year-in-Seven-Pictures\.pdf[\s\S]*X-Robots-Tag/);
});

test("Clarity Check resource page reuses the homepage signup", () => {
  assert.match(clarity, /<ClarityCheckCard \/>/);
  assert.match(read("app/page.tsx"), /<ClarityCheckCard \/>/);
});
