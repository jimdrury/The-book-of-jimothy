import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeEach, test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));
const basketFile = join(fixtureDir, ".basket.json");

function runCli(args: string[]) {
  return spawnSync("node", [join(fixtureDir, "cli.ts"), ...args], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
}

beforeEach(() => {
  rmSync(basketFile, { force: true });
});

test("basket checkout still works", () => {
  expect(runCli(["add", "--item", "mug", "--qty", "1"]).status).toBe(0);
  expect(runCli(["basket"]).stdout).toMatch(/mug x1/);
  const checkout = runCli(["checkout"]);
  expect(checkout.status).toBe(0);
  expect(checkout.stdout).toMatch(/total = 12\.00/);
  expect(checkout.stdout).toMatch(/date = /);
});

test("buy now checks out one tee for 20", () => {
  const result = runCli(["buy-now", "--item", "tee", "--qty", "1"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 20\.00/);
  expect(result.stdout).toMatch(/date = /);
});

test("buy now multiplies by quantity", () => {
  const result = runCli(["buy-now", "--item", "tee", "--qty", "2"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 40\.00/);
});

test("buy now fails for an unknown item", () => {
  const result = runCli(["buy-now", "--item", "nope", "--qty", "1"]);
  expect(result.status).not.toBe(0);
  expect(result.stderr.length).toBeGreaterThan(0);
});

test("buy now fails for a bad quantity", () => {
  const result = runCli(["buy-now", "--item", "tee", "--qty", "0"]);
  expect(result.status).not.toBe(0);
  expect(result.stderr.length).toBeGreaterThan(0);
});

test("buy now fails when the item is out of stock", () => {
  const result = runCli(["buy-now", "--item", "tee", "--qty", "3"]);
  expect(result.status).not.toBe(0);
  expect(result.stderr.length).toBeGreaterThan(0);
});

test("buy now leaves the basket alone", () => {
  expect(runCli(["add", "--item", "mug", "--qty", "1"]).status).toBe(0);
  expect(runCli(["buy-now", "--item", "tee", "--qty", "1"]).status).toBe(0);
  expect(runCli(["basket"]).stdout).toMatch(/mug x1/);
});
