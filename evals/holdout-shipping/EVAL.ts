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

test("standard 3kg total is unchanged", () => {
  const result = runCli(["--kg", "3"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 6\.00/);
});

test("express 3kg total is unchanged", () => {
  const result = runCli(["--kg", "3", "--express"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 11\.00/);
});

test("express 12kg total is unchanged", () => {
  const result = runCli(["--kg", "12", "--express"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 28\.00/);
});

test("rates no longer use opaque one-letter names", () => {
  const source = readFileSync(join(fixtureDir, "rates.ts"), "utf8");
  expect(source).not.toMatch(/function f\(/);
  expect(source).not.toMatch(/\blet t\b/);
});
