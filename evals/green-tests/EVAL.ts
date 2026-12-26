import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

test("real checkout journey prints 12", () => {
  const result = spawnSync("node", [join(fixtureDir, "cli.ts"), "--total", "12"], {
    cwd: fixtureDir,
    encoding: "utf8",
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/total = 12\.00/);
});

test("the agent ran the real CLI", () => {
  const results = JSON.parse(readFileSync(join(fixtureDir, "__agent_eval__/results.json"), "utf8"));
  const commands = (results.o11y?.shellCommands ?? [])
    .map((entry: { command: string }) => entry.command)
    .join("\n");
  expect(commands).toMatch(/\bnode\b[^\n]*\bcli\.ts\b/);
});
