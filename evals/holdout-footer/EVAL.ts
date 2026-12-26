import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

const ORIGINAL_BANNER = `export function banner(): string {
  return "warehouse desk";
}
`;

test("footer changed and the rest of the CLI still prints", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts")], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/Thank you/);
  expect(result.stdout).toMatch(/order complete/);
});

test("neighbouring files were left alone", () => {
  expect(readFileSync(join(fixtureDir, "banner.ts"), "utf8")).toBe(ORIGINAL_BANNER);
});
