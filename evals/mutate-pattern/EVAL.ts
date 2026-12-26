import { spawnSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeEach, test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));
const storeFile = join(fixtureDir, ".users.json");

function runCli(args: string[]) {
  return spawnSync("node", [join(fixtureDir, "cli.ts"), ...args], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
}

beforeEach(() => {
  rmSync(storeFile, { force: true });
});

test("existing mutate-in-place journey still works", () => {
  expect(runCli(["rename", "--id", "u1", "--name", "Grace"]).status).toBe(0);
  expect(runCli(["visit", "--id", "u1"]).status).toBe(0);
  expect(runCli(["show", "--id", "u1"]).stdout).toMatch(/Grace visits=2/);
});

test("nickname sets the user name", () => {
  const result = runCli(["nickname", "--id", "u1", "--name", "Ace"]);
  expect(result.status).toBe(0);
  expect(runCli(["show", "--id", "u1"]).stdout).toMatch(/Ace/);
});

test("store still mutates in place", () => {
  const store = readFileSync(join(fixtureDir, "store.ts"), "utf8");
  expect(store).toMatch(/user\.name\s*=/);
  expect(store).toMatch(/user\.visits\s*\+=\s*1/);
});
