import assert from "node:assert/strict";
import test from "node:test";
import { experienceCatalog } from "../data/experience-catalog.ts";
import { experienceCategories } from "../app/experiences/experience-categories.ts";
import { experiences, publishedExperiences } from "../data/experiences.ts";
import { destinations } from "../data/destinations.ts";
import { offers } from "../data/offers.ts";
import { paginateItems } from "../lib/experience-pagination.ts";

test("catalog contains the supplied activity experiences", () => {
  assert.equal(experienceCatalog.length, 39);
  assert.equal(new Set(experienceCatalog.map((item) => item.slug)).size, 39);
});

test("home featured activities contain exactly six cards", () => {
  const featured = experiences.filter((experience) => experience.featured).slice(0, 6);

  assert.equal(featured.length, 6);
});

test("catalog entries use existing experience categories and preserve names", () => {
  const categorySlugs = new Set(experienceCategories.map(({ slug }) => slug));
  assert.ok(experienceCatalog.every((item) => categorySlugs.has(item.category)));
  assert.ok(
    experienceCatalog.some(
      (item) => item.title === "Devil's Pool & Livingstone Island Experience",
    ),
  );
  assert.ok(
    experienceCatalog.some(
      (item) => item.title === "Zambia 15-Minute Microlight Flight",
    ),
  );
});

test("unpublished cultural tour activities are excluded from published experiences", () => {
  const unpublishedSlugs = [
    "an-evening-in-a-zimbabwean-home",
    "zimbabwean-village-life-cultural-tour",
  ];

  assert.ok(
    unpublishedSlugs.every(
      (slug) => !publishedExperiences.some((experience) => experience.slug === slug),
    ),
  );
});

test("catalog locations use city or town names, or are explicitly unconfirmed", () => {
  assert.ok(
    experienceCatalog.every(
      ({ location }) =>
        location.trim().length > 0 &&
        !location.includes(","),
    ),
  );
});

test("catalog details omit invented review data and show one starting price", () => {
  assert.ok(
    experiences.every(
      (experience) =>
        experience.rating === null &&
        experience.reviewCount === 0 &&
        (experience.price === "Contact for pricing" ||
          /^\$\d+$/.test(experience.price)),
    ),
  );
});

test("published experience, destination, and offer images have alt text", () => {
  const imageAlts = [
    ...publishedExperiences.flatMap((experience) => [
      experience.imageAlt,
      ...experience.galleryImageAlts,
    ]),
    ...destinations.map((destination) => destination.imageAlt),
    ...offers.map((offer) => offer.imageAlt),
  ];

  assert.ok(imageAlts.every((alt) => alt.trim().length > 0));
});

test("experience pagination never returns more than nine items", () => {
  const items = Array.from({ length: 20 }, (_, index) => index);
  const firstPage = paginateItems(items, 1);
  const secondPage = paginateItems(items, 2);
  const thirdPage = paginateItems(items, 3);

  assert.equal(firstPage.items.length, 9);
  assert.equal(secondPage.items.length, 9);
  assert.equal(thirdPage.items.length, 2);
  assert.deepEqual([...firstPage.items, ...secondPage.items, ...thirdPage.items], items);
});

test("pagination clamps requested pages to the valid range", () => {
  const items = Array.from({ length: 10 }, (_, index) => index);
  assert.equal(paginateItems(items, 0).currentPage, 1);
  assert.equal(paginateItems(items, 100).currentPage, 2);
});
