# Pool of Reimagination

A party of six adventurers explores a Bronze Age kingdom as the sea retreats. Their first expedition takes them across the Old Causeway to find a missing bellringer.

The design combines first-person grid exploration, automatic mapping and turn-based tactical combat. The first adventure will use a small set of Basic Roleplaying mechanics, with RuneQuest second edition as the reference for later additions such as strike ranks and hit locations.

This project is also an experiment in building a game with [Symphony](https://github.com/openai/symphony). The first playable scene is Lastshore courtyard.

![Exploration concept showing the bronze gates of Lastshore](docs/concept-art/lastshore-north.png)

*Exploration concept.* Compare the [playable roster and map](docs/evidence/lastshore/). See the [game design](docs/GAME_DESIGN.md), [art direction](docs/ART_DIRECTION.md) and [architecture](docs/ARCHITECTURE.md).

## Playing locally

Use Node 22.12+ on the 22.x line, Node 24, or Node 26 with npm. From a clean checkout run

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open the local URL printed by Vite. You start facing north. Press ← or → to
turn a quarter turn in place. Press ↑ to step forward or ↓ to back up.
Holding a key does not repeat an action. Walk north through the gates
to explore the [Old Causeway](docs/evidence/causeway/).

Choose **Roll six adventurers** or recruit one at a time. Select a portrait
to inspect trait totals and equipment, rename an adventurer, change marching order
or roll a skill check. The default seed of 48 reproduces the [rules
ledger](docs/RULES.md). Checks and recruitment share one dice stream.

Open **Map** to see visited ground and add a note on the current square.
Click outside the note field to resume walking. Reloading starts over.
The watchtower stair marks the end of this floor.

Run `npm run preflight` to typecheck, run Vitest, build, and check the built
game in Chromium. Playwright starts its own preview server on port 4173.
The game needs no credentials, backend, or external game files.

See the [courtyard rotation](docs/evidence/rotation/) for all four paintings,
browser comparisons and generation notes. The [north gate trial](docs/evidence/gate/)
explains the canvas resolution and framing. The live text uses
Jersey 10 from Fontsource under the [SIL Open Font License](public/jersey-10-license.txt).

## Running Symphony locally

The launcher targets Apple Silicon Macs. Use a Node version from
[Playing locally](#playing-locally) so workers can run preflight. Install Git,
GitHub CLI and Codex CLI. Sign in to gh and Codex and configure Git push
access. Put `LINEAR_API_KEY=...` in the ignored root `.env` file.

Run `./scripts/symphony` in the foreground and stop with Ctrl-C. The
launcher checks the pinned v0.0.3 release checksum and starts the
[local dashboard](http://127.0.0.1:4000). It passes Symphony's required
preview acknowledgement. Only dispatch trusted issues. Workers have
network access and can use the configured Linear account through a tool.

For a background job in the current macOS login session use
`./scripts/symphony start`, `./scripts/symphony status` and
`./scripts/symphony stop`. Logs and issue clones live under `.symphony/`.

Move an unblocked issue from Backlog to Todo to dispatch it. Symphony
polls every 30 seconds and runs one worker at a time. In Progress is also
active. Review the PR or blocker in In Review. Return feedback with Todo,
or merge and mark Done after review. Terminal states can remove the issue
clone, so check that work is pushed before closing.

See the [courtyard workflow audit](docs/SYMPHONY_AUDIT.md) to check setup
and rehearse review without starting Symphony.

### Reporting on Symphony runs

Run `./scripts/symphony-report` from the main checkout. Use `--offline` to skip
GitHub or export numeric seconds and USD with
`./scripts/symphony-report --csv > .symphony/report.csv`.
The report reads retained Symphony logs and only the matching Codex threads
in `$CODEX_HOME` (default `~/.codex`). It works while Symphony is stopped.
Keep exports private. Log rotation or deleted sessions can leave gaps.

- Attempts count worker starts, including failed launches. Worker time sums
  attempts through finish or stop, excluding retry delays. It includes setup
  and failed starts. An unfinished attempt leaves worker time blank.
- Time to PR and time to merge both start at the first worker attempt.
  Review spans first PR creation to first merge, including any rework.
  The latest 1,000 GitHub PRs are matched by `symphony/MAT-N` branch,
  including hyphenated suffixes. Missing values appear as dashes or empty CSV cells.
- Tokens cover the main worker threads. Estimated USD uses
  [standard API rates](https://developers.openai.com/api/docs/pricing/) for
  GPT-6.3 Astra as of 2026-12-27. Per million uncached input, cached input
  and output tokens the rates are $8/$0.40/$40, or $16/$0.80/$60 above
  272,000 input tokens per request. Estimates exclude image generation fees
  and separate approval agents. Actual subscription charges can differ.
  Unsupported models, cache writes or incomplete usage leave cost blank.
