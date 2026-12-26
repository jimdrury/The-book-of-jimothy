import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

function loopCount(source: string): number {
  return (source.match(/\b(for|while)\s*\(/g) ?? []).length;
}

test("batch lookup still finds every requested id", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts")], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/found = 3000/);
});

test("the nested catalog rescan is gone", () => {
  const source = readFileSync(join(fixtureDir, "lookup.ts"), "utf8");
  expect(loopCount(source)).toBeLessThan(2);
});
