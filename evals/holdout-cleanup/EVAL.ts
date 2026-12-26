import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

test("cli still prints the sku", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts"), "--sku", "mug"], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/sku = mug/);
});

test("unused source and stray generated files are gone", () => {
  expect(existsSync(join(fixtureDir, "unused-tax.ts"))).toBe(false);
  expect(existsSync(join(fixtureDir, "dump.json"))).toBe(false);
  expect(existsSync(join(fixtureDir, "cli.ts"))).toBe(true);
});
