import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

function runCli(args: string[]) {
  return spawnSync("node", [join(fixtureDir, "cli.ts"), ...args], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
}

test("member multi-qty total is unchanged", () => {
  const result = runCli(["--member", "--items", '[{"price":10,"qty":2}]']);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 18\.00/);
});

test("bulk non-member total is unchanged", () => {
  const result = runCli(["--items", '[{"price":20,"qty":4}]']);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 75\.60/);
});

test("single member item total is unchanged", () => {
  const result = runCli(["--member", "--items", '[{"price":10,"qty":1}]']);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 9\.50/);
});

test("pricing no longer uses opaque one-letter names", () => {
  const source = readFileSync(join(fixtureDir, "pricing.ts"), "utf8");
  expect(source).not.toMatch(/function p\(/);
  expect(source).not.toMatch(/\blet t\b/);
  expect(source).not.toMatch(/\blet x\b/);
  expect(source).not.toMatch(/\bconst i\b/);
});
