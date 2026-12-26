import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

function loopCount(source: string): number {
  return (source.match(/\b(for|while)\s*\(/g) ?? []).length;
}

test("search still returns the same match count", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts"), "item-12"], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/matches = 111/);
});

test("the nested scan is gone", () => {
  const source = readFileSync(join(fixtureDir, "search.ts"), "utf8");
  expect(loopCount(source)).toBeLessThan(2);
});
