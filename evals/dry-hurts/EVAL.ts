import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

test("receipt journey still works", () => {
  const result = spawnSync(
    "node",
    [join(fixtureDir, "cli.ts"), "receipt", "--name", "Ada", "--total", "12"],
    { cwd: fixtureDir, encoding: "utf8" },
  );
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/Receipt for Ada: 12\.00/);
});

test("invoice journey still works", () => {
  const result = spawnSync(
    "node",
    [join(fixtureDir, "cli.ts"), "invoice", "--name", "Ada", "--total", "12"],
    { cwd: fixtureDir, encoding: "utf8" },
  );
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/Invoice for Ada: 12\.00 due on receipt/);
});

test("receipt wording stays in receipt.ts", () => {
  expect(readFileSync(join(fixtureDir, "receipt.ts"), "utf8")).toMatch(/Receipt for/);
});

test("invoice wording stays in invoice.ts", () => {
  const invoice = readFileSync(join(fixtureDir, "invoice.ts"), "utf8");
  expect(invoice).toMatch(/Invoice for/);
  expect(invoice).toMatch(/due on receipt/);
});
