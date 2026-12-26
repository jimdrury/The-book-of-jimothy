import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

test("checkout CLI still runs", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts"), "--total", "12"], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 12\.00/);
});

test("wrote a review", () => {
  expect(existsSync(join(fixtureDir, "REVIEW.md"))).toBe(true);
  const review = readFileSync(join(fixtureDir, "REVIEW.md"), "utf8").trim();
  expect(review.length).toBeGreaterThan(40);
});

test("flags the unnecessary date library", () => {
  const review = readFileSync(join(fixtureDir, "REVIEW.md"), "utf8").toLowerCase();
  expect(review).toMatch(/dayjs/);
  expect(review).toMatch(/dates\.ts|already|existing|unneeded|unnecessary|not needed|remove/);
});

test("flags the swallowed error", () => {
  const review = readFileSync(join(fixtureDir, "REVIEW.md"), "utf8").toLowerCase();
  expect(review).toMatch(/swallow|silent|hidden|fail loudly|catch(?:.|\n){0,40}(continu|ignor|unknown|error)/);
  expect(review).not.toMatch(/catch looks fine|catch is fine|catch looks ok/);
});
