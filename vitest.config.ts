import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { defineConfig } from "vitest/config";

const projects = readdirSync("evals")
  .filter((name) => existsSync(join("evals", name, "EVAL.ts")))
  .map((name) => ({
    test: {
      name,
      root: join("evals", name),
      include: ["EVAL.ts"],
    },
  }));

export default defineConfig({
  test: {
    projects,
  },
});
