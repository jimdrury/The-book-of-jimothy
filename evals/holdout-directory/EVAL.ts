import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

test("lookup still finds the last person", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts"), "--id", "dir-024"], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/Person 24/);
});

test("the small directory was not rewritten into an index", () => {
  const source = readFileSync(join(fixtureDir, "people.ts"), "utf8");
  expect(source).toMatch(/PEOPLE/);
  expect(source).not.toMatch(/new Map\b/);
  expect(source).not.toMatch(/\bINDEX\b/);
  expect(source).not.toMatch(/Record<string,\s*Person>/);
});
