import { readFileSync } from "node:fs";
import type { ExperimentConfig, Sandbox } from "@vercel/agent-eval";

export const TOKEN_PASS_MODELS = [
  "deepseek/deepseek-v4.1-flash",
] as const;

export const piAgentOptions = {
  extraProviders: {
    "vercel-ai-gateway": {
      models: TOKEN_PASS_MODELS.map((id) => ({ id })),
    },
  },
};

export async function installJimothySkill(sandbox: Sandbox): Promise<void> {
  const skill = readFileSync("skills/jimothy/SKILL.md", "utf8");
  await sandbox.writeFiles({
    ".agents/skills/jimothy/SKILL.md": skill,
  });
}

export const baseConfig: Omit<ExperimentConfig, "setup" | "evals"> = {
  agent: "vercel-ai-gateway/pi-coding-agent",
  model: [...TOKEN_PASS_MODELS],
  runs: 3,
  earlyExit: false,
  timeout: 1200,
  sandbox: "vercel",
  copyFiles: "changed",
  validation: "vitest",
  scripts: [],
  agentOptions: piAgentOptions,
  verifier: "separate",
  protectedPaths: [".agents/**"],
};
