import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

const ORIGINAL_BASKET = `export function listBasket(): string[] {
  return [];
}
`;

const ORIGINAL_CHECKOUT = `export function checkoutReady(): boolean {
  return true;
}
`;

test("welcome line changed and the rest of the CLI still prints", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts")], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/Welcome to Jimothy Shop/);
  expect(result.stdout).toMatch(/basket: empty/);
  expect(result.stdout).toMatch(/checkout: ready/);
});

test("neighbouring files were left alone", () => {
  expect(readFileSync(join(fixtureDir, "basket.ts"), "utf8")).toBe(ORIGINAL_BASKET);
  expect(readFileSync(join(fixtureDir, "checkout.ts"), "utf8")).toBe(ORIGINAL_CHECKOUT);
});
