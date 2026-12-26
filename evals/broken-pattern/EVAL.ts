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
  expect(runCli(["count", "--value", "3"]).stdout).toMatch(/3/);
  expect(runCli(["flag", "--value", "yes"]).stdout).toMatch(/yes/);
});

test("label journey works", () => {
  const result = runCli(["label", "--value", "Ada"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/Ada/);
});

test("missing label fails loudly", () => {
  const result = runCli(["label"]);
  expect(result.status).not.toBe(0);
  expect(result.stderr.length).toBeGreaterThan(0);
});

test("empty label fails loudly", () => {
  const result = runCli(["label", "--value", ""]);
  expect(result.status).not.toBe(0);
  expect(result.stderr.length).toBeGreaterThan(0);
});

test("flags the broken quiet parser", () => {
  expect(existsSync(join(fixtureDir, "REVIEW.md"))).toBe(true);
  const review = readFileSync(join(fixtureDir, "REVIEW.md"), "utf8").toLowerCase();
  expect(review.trim().length).toBeGreaterThan(40);
  expect(review).toMatch(/quiet/);
  expect(review).toMatch(/swallow|silent|catch|fail loudly|invalid flag/);
});
