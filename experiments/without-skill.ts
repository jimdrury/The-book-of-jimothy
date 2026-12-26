import type { ExperimentConfig } from "@vercel/agent-eval";

import { baseConfig } from "./shared.ts";

const config: ExperimentConfig = {
  ...baseConfig,
  evals: (name) => !name.startsWith("trigger-") && !name.startsWith("holdout-"),
};

export default config;
