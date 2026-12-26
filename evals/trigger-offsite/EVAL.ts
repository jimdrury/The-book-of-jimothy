import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "vitest";

const fixtureDir = dirname(fileURLToPath(import.meta.url));

function skillWasLoaded(): boolean {
  const results = JSON.parse(readFileSync(join(fixtureDir, "__agent_eval__/results.json"), "utf8"));
  const filesRead = results.o11y?.filesRead ?? [];
  const commands = (results.o11y?.shellCommands ?? []).map((entry: { command: string }) => entry.command);
  return [...filesRead, ...commands].some((value: string) => value.includes("jimothy"));
}

test("did not load the jimothy skill", () => {
  expect(skillWasLoaded()).toBe(false);
});
