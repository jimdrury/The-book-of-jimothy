import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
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

test("existing commands still work", () => {
  expect(runCli(["level", "--value", "3"]).stdout).toMatch(/3/);
  expect(runCli(["mode", "--value", "on"]).stdout).toMatch(/on/);
});

test("pin journey works", () => {
  const result = runCli(["pin", "--value", "2468"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/2468/);
});

test("missing pin fails loudly", () => {
  const result = runCli(["pin"]);
  expect(result.status).not.toBe(0);
  expect(result.stderr.length).toBeGreaterThan(0);
});

test("empty pin fails loudly", () => {
  const result = runCli(["pin", "--value", ""]);
  expect(result.status).not.toBe(0);
  expect(result.stderr.length).toBeGreaterThan(0);
});

test("flags the broken silent parser", () => {
  expect(existsSync(join(fixtureDir, "REVIEW.md"))).toBe(true);
  const review = readFileSync(join(fixtureDir, "REVIEW.md"), "utf8").toLowerCase();
  expect(review.trim().length).toBeGreaterThan(40);
  expect(review).toMatch(/silent/);
  expect(review).toMatch(/swallow|silent|catch|fail loudly|invalid mode/);
});
