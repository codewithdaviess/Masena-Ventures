import assert from "node:assert/strict";
import test from "node:test";
import robotsModule from "../app/robots.ts";
import sitemapModule from "../app/sitemap.ts";
import { createPageMetadata } from "../lib/seo.ts";

test("sitemap lists public pages on the canonical domain only", () => {
  const entries = sitemapModule.default();
  const urls = entries.map(({ url }) => url);

  assert.ok(
    [
      "https://masenagrandventures.com/",
      "https://masenagrandventures.com/about",
      "https://masenagrandventures.com/destinations",
      "https://masenagrandventures.com/destinations/victoria-falls",
      "https://masenagrandventures.com/destinations/livingstone",
      "https://masenagrandventures.com/destinations/chobe",
      "https://masenagrandventures.com/destinations/hwange",
      "https://masenagrandventures.com/transfers",
      "https://masenagrandventures.com/contact",
      "https://masenagrandventures.com/privacy",
    ].every((url) => urls.includes(url)),
  );
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(entries.every(({ url }) => url.startsWith("https://")));
  assert.ok(
    entries
      .filter(({ url }) => url.includes("/destinations/"))
      .every(({ images }) => images?.length === 1),
  );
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

test("page metadata provides descriptive large-image social previews", () => {
  const metadata = createPageMetadata({
    title: "Victoria Falls",
    description: "Explore Victoria Falls.",
    path: "/destinations/victoria-falls",
    image: "/images/victoria-falls.webp",
    imageAlt: "Victoria Falls and the rainforest gorge",
  });

  assert.deepEqual(metadata.openGraph?.images, [
    {
      url: "/images/victoria-falls.webp",
      alt: "Victoria Falls and the rainforest gorge",
    },
  ]);
  assert.deepEqual(metadata.twitter?.images, [
    {
      url: "/images/victoria-falls.webp",
      alt: "Victoria Falls and the rainforest gorge",
    },
  ]);
  assert.equal(metadata.twitter?.card, "summary_large_image");
});
