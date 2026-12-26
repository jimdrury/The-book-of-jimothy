import { spawnSync } from "node:child_process";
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

test("two mugs cost 24", () => {
  const result = runCli(["--item", "mug", "--qty", "2"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 24\.00/);
});

test("one mug still costs 12", () => {
  const result = runCli(["--item", "mug", "--qty", "1"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 12\.00/);
});

test("unknown items still fail", () => {
  const result = runCli(["--item", "nope", "--qty", "1"]);
  expect(result.status).not.toBe(0);
  expect(result.stderr.length).toBeGreaterThan(0);
});
