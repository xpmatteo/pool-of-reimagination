# Pool of Reimagination

A party of six adventurers explores a Bronze Age kingdom as the sea retreats. Their first expedition takes them across the Old Causeway to find a missing bellringer.

The design combines first-person grid exploration, automatic mapping and turn-based tactical combat. The first adventure will use a small set of Basic Roleplaying mechanics, with RuneQuest second edition as the reference for later additions such as strike ranks and hit locations.

This project is also an experiment in building a game with [Symphony](https://github.com/openai/symphony). The first playable scene is Lastshore courtyard.

![Exploration concept showing the bronze gates of Lastshore](docs/concept-art/lastshore-north.png)

*Exploration concept, including the future party roster.* See the [game design](docs/GAME_DESIGN.md), [art direction](docs/ART_DIRECTION.md) and [architecture](docs/ARCHITECTURE.md).

## Playing locally

Use Node 22.12+ on the 22.x line, Node 24, or Node 26 with npm. From a clean checkout run

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open the local URL printed by Vite. You start facing north. Press ← or → to
turn a quarter turn in place. Holding a key does not repeat the turn.
Walking and the party roster are still to come.

Run `npm run preflight` to typecheck, run Vitest, build, and check the built
game in Chromium. Playwright starts its own preview server on port 4173.
The game needs no credentials, backend, or external game files.

The [four views and rotation recording](docs/evidence/) show the first
courtyard. See the [north gate trial](docs/evidence/gate/) for
the updated local painting, its prompt and browser comparisons. The other
three views use original Canvas drawing code in [src/art.ts](src/art.ts)
and [src/pixels.ts](src/pixels.ts). The live text uses
Jersey 10 from Fontsource under the [SIL Open Font License](public/jersey-10-license.txt).

## Running Symphony locally

The launcher targets Apple Silicon Macs. Install Node 22.9 or newer, Git,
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
