import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf-8");

// In-page Clarity Check links must use HashLink: a plain Next.js Link does nothing when the
// address already ends in #clarity-check (reported by Scott, 29 Nov 2026).
test("in-page Clarity Check links always scroll (HashLink)", () => {
  for (const file of ["app/page.tsx", "components/site-header.tsx", "components/site-footer.tsx"]) {
    const src = read(file);
    assert.doesNotMatch(src, /<Link[^>]*href="\/?#clarity-check"/s, `${file}: use HashLink for #clarity-check`);
    assert.match(src, /<HashLink[^>]*href="\/?#clarity-check"/s, `${file}: expected a HashLink to #clarity-check`);
  }
});
