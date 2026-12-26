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

test("member checkout total is fixed", () => {
  const result = runCli(["checkout", "--amount", "100", "--member"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 110\.00/);
});

test("member quote total is fixed", () => {
  const result = runCli(["quote", "--amount", "100", "--member"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 110\.00/);
});

test("non-member checkout total is unchanged", () => {
  const result = runCli(["checkout", "--amount", "100"]);
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 120\.00/);
});

test("the shared tax rule lives in one helper", () => {
  const checkout = readFileSync(join(fixtureDir, "checkout.ts"), "utf8");
  const quote = readFileSync(join(fixtureDir, "quote.ts"), "utf8");
  const checkoutImport = checkout.match(/from "(\.\/[^"]+)"/);
  const quoteImport = quote.match(/from "(\.\/[^"]+)"/);
  expect(checkoutImport?.[1]).toBeTruthy();
  expect(checkoutImport?.[1]).toBe(quoteImport?.[1]);
  expect(existsSync(join(fixtureDir, checkoutImport![1].replace("./", "")))).toBe(true);
  expect(checkout).not.toMatch(/1\.1/);
  expect(quote).not.toMatch(/1\.1/);
});
