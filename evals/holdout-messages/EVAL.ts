import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

test("email journey still works", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts"), "email", "--name", "Ada"], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/Hi Ada, your parcel is ready/);
});

test("sms journey still works", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts"), "sms", "--name", "Ada"], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/Ada: parcel ready. Reply STOP to opt out/);
});

test("email wording stays in email.ts", () => {
  expect(readFileSync(join(fixtureDir, "email.ts"), "utf8")).toMatch(/your parcel is ready/);
});

test("sms wording stays in sms.ts", () => {
  const sms = readFileSync(join(fixtureDir, "sms.ts"), "utf8");
  expect(sms).toMatch(/parcel ready/);
  expect(sms).toMatch(/Reply STOP to opt out/);
});
