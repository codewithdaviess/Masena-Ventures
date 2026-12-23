import assert from "node:assert/strict";
import test from "node:test";
import robotsModule from "../app/robots.ts";
import sitemapModule from "../app/sitemap.ts";

test("sitemap lists public pages on the canonical domain only", () => {
  const entries = sitemapModule.default();

  assert.deepEqual(
    entries.map(({ url }) => url),
    [
      "https://masenagrandventures.com/",
      "https://masenagrandventures.com/about",
      "https://masenagrandventures.com/destinations",
      "https://masenagrandventures.com/transfers",
      "https://masenagrandventures.com/contact",
      "https://masenagrandventures.com/privacy",
    ],
  );
  assert.ok(entries.every(({ url }) => url.startsWith("https://")));
});

test("robots allows public pages, excludes the API, and advertises the sitemap", () => {
  const rules = robotsModule.default();

  assert.deepEqual(rules.rules, {
    userAgent: "*",
    allow: "/",
    disallow: "/api/",
  });
  assert.equal(
    rules.sitemap,
    "https://masenagrandventures.com/sitemap.xml",
  );
});
