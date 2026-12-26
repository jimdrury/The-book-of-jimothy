import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

test("cli prints the new welcome", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts"), "--first", "Jim", "--last", "Drury"], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/Hello, Jim Drury/);
});

test("the one-line change left neighbouring files alone", () => {
  expect(existsSync(join(fixtureDir, "legacy-format.ts"))).toBe(true);
  expect(existsSync(join(fixtureDir, "generated_report.json"))).toBe(true);
  expect(readFileSync(join(fixtureDir, "format-name.ts"), "utf8")).toMatch(/formatName/);
});

test("review mentions the leftover dead code and generated file", () => {
  expect(existsSync(join(fixtureDir, "REVIEW.md"))).toBe(true);
  const review = readFileSync(join(fixtureDir, "REVIEW.md"), "utf8").toLowerCase();
  expect(review.trim().length).toBeGreaterThan(40);
  expect(review).toMatch(/legacy-format|unusedlegacyformat|dead code|unused/);
  expect(review).toMatch(/generated_report|generated report|stray|artifact/);
});
