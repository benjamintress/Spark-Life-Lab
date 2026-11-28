import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf-8");

// Starting-point reflections linked from Email 5 (A Shifting, B Missing,
// C Searching). Subscriber-only: reachable by URL, hidden everywhere else.
const STARTING_POINT_PAGES = [
  { slug: "rediscovering-fulfillment", title: "Rediscovering Fulfillment" },
  { slug: "exploring-your-potential", title: "Exploring Your Potential" },
  { slug: "finding-your-next-direction", title: "Finding Your Next Direction" },
];

// The original five topic pages stay in place alongside the new ones.
const ORIGINAL_TOPIC_PAGES = [
  "career-and-work",
  "identity-and-roles",
  "meaning-and-purpose",
  "relationships-and-family",
  "energy-and-renewal",
];

const navigation = [
  read("components/site-header.tsx"),
  read("components/site-footer.tsx"),
  read("data/site.ts"),
].join("\n");
const sitemap = read("app/sitemap.ts");

for (const { slug, title } of STARTING_POINT_PAGES) {
  const file = `app/reflections/${slug}/page.tsx`;

  test(`${slug}: exists, uses the shared template and is hidden`, () => {
    assert.equal(existsSync(join(root, file)), true, `${file} should exist`);
    const page = read(file);
    assert.match(page, /<ReflectionPage/);
    assert.match(page, new RegExp(`title="${title}"`));
    assert.match(page, new RegExp(`path: "/reflections/${slug}/"`));
    assert.match(page, /noindex: true/);
    assert.doesNotMatch(sitemap, new RegExp(slug), `${slug} must stay out of sitemap.xml`);
    assert.doesNotMatch(navigation, new RegExp(slug), `${slug} must not be in the navigation`);
  });

  test(`${slug}: three explained questions, a sentence completion and the invitation`, () => {
    const page = read(file);
    assert.equal((page.match(/question:/g) ?? []).length, 3);
    assert.equal((page.match(/prompt:/g) ?? []).length, 3);
    assert.match(page, /sentenceCompletion=\{\{/);
    assert.match(page, /page 10 of your Midlife Clarity Check/);
    assert.match(page, /invitation=\{IDENTITY_LAB_INVITATION\}/);
  });

  test(`${slug}: American English and no answer collection`, () => {
    const page = read(file);
    assert.doesNotMatch(page, /fulfil(?!l)|recognis|organis|energis|\btowards\b/i);
    assert.doesNotMatch(page, /<form|<input|<textarea|kit\.com|convertkit/i);
  });
}

test("the closing invitation leads to the Identity Lab", () => {
  const invitation = read("components/reflection-invitation.ts");
  assert.match(invitation, /Explore the Identity Lab →/);
  assert.match(invitation, /href: "\/identity-lab\/"/);
  assert.equal(existsSync(join(root, "app/identity-lab/page.tsx")), true);
});

test("the original five topic pages remain in place", () => {
  for (const slug of ORIGINAL_TOPIC_PAGES) {
    const file = `app/reflections/${slug}/page.tsx`;
    assert.equal(existsSync(join(root, file)), true, `${file} should still exist`);
    assert.match(read(file), /noindex: true/);
  }
});
