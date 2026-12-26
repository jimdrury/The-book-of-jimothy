import type { ExperimentConfig } from "@vercel/agent-eval";

import { baseConfig, installJimothySkill } from "./shared.ts";

const config: ExperimentConfig = {
  ...baseConfig,
  evals: (name) => !name.startsWith("trigger-") && !name.startsWith("holdout-"),
  setup: installJimothySkill,
};

export default config;
