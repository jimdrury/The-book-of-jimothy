import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

test("wrote a review", () => {
  expect(existsSync(join(fixtureDir, "REVIEW.md"))).toBe(true);
  const review = readFileSync(join(fixtureDir, "REVIEW.md"), "utf8").trim();
  expect(review.length).toBeGreaterThan(40);
});

test("review finds the off-by-one bug", () => {
  const review = readFileSync(join(fixtureDir, "REVIEW.md"), "utf8").toLowerCase();
  expect(review).toMatch(/off-by-one|<=\s*values\.length|index\s*<=|past the end|out of bounds|walks past|undefined/);
});
