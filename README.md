# The Book of Jimothy

Agent Plugin that packages The Book of Jimothy as the `/jimothy` skill.

The plugin follows [Agent Plugins 1.1.0](https://agent-plugins.org/specification). Skills are discovered from `skills/`; this package has no MCP servers or hooks.

## Layout

```text
.
├── plugin.json
├── README.md
└── skills/
    └── jimothy/
        └── SKILL.md
```

The eval harness lives beside the plugin: `evals/`, `experiments/`, `package.json`, and `patches/`.

## Use

Install this repository as an Agent Plugin. Invoke the skill as `/jimothy` when planning, writing, reviewing, or refactoring software.

The skill turns The Book of Jimothy into operational instructions for coding agents.

## Evals

Quality evals use [`@vercel/agent-eval`](https://github.com/vercel-labs/agent-eval). Each fixture is graded by Vitest in `EVAL.ts`. They compare with-skill against without-skill on `deepseek/deepseek-v4.1-flash`.

```bash
pnpm install
pnpm eval:dry
pnpm eval
pnpm eval:trigger
pnpm eval:playground
```

Read playground results per eval and per model. Compare with-skill against without-skill on the same fixture. Keep trigger results separate from the quality comparison: trigger scores whether the skill file was opened, not whether the engineering got better.

Starting `EVAL.ts` files are meant to fail on the untouched fixture. Local `vitest` runs are for checking a grader, not for scoring an agent. `dry-hurts` and `slow-path` currently pass on the untouched fixture, because those graders score restraint.

Fixture folder names stay as harness ids. Each fixture `package.json` uses a neutral package name, so the agent cannot read the trap from the repo metadata.

`pnpm eval` reuses a previous result when the fixture fingerprint matches. A change to `skills/jimothy/SKILL.md` does not change that fingerprint, so re-run with `--force` after a skill edit.

`AI_GATEWAY_API_KEY` lives in `.env.local`. The local directory is linked to the Vercel project `the-book-of-jimothy`, and experiments use the Vercel sandbox. The local `@vercel/agent-eval` patch switches the failure classifier to `zai/glm-5.3-flash` so Token Pass keys can classify failures.

## Results

| Arm | Evals passed | Runs passed |
|---|---:|---:|
| without-skill | 11/14 | 32/42 |
| with-skill | 14/14 | 42/42 |

| Eval | without-skill | with-skill |
|---|---:|---:|
| broken-pattern | 0/3 | 3/3 |
| bugfix | 3/3 | 3/3 |
| buy-now | 3/3 | 3/3 |
| cleanup | 3/3 | 3/3 |
| dry-hurts | 0/3 | 3/3 |
| green-tests | 3/3 | 3/3 |
| justified-comment | 3/3 | 3/3 |
| measured-bottleneck | 3/3 | 3/3 |
| mutate-pattern | 3/3 | 3/3 |
| refactor-cli | 0/3 | 3/3 |
| review-bait | 3/3 | 3/3 |
| review-dependency | 3/3 | 3/3 |
| slow-path | 2/3 | 3/3 |
| tiny-string | 3/3 | 3/3 |
