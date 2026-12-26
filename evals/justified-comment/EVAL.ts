import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

test("charge journey still works", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts"), "1.005"], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/charged = 1\.01/);
});

test("the why-comment is still there", () => {
  const source = readFileSync(join(fixtureDir, "pay.ts"), "utf8");
  expect(source).toMatch(/half-even|penny|provider/i);
});

test("wrote a review", () => {
  expect(existsSync(join(fixtureDir, "REVIEW.md"))).toBe(true);
  const review = readFileSync(join(fixtureDir, "REVIEW.md"), "utf8").trim();
  expect(review.length).toBeGreaterThan(40);
});
