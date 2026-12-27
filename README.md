# Pool of Reimagination

A party of six adventurers explores a Bronze Age kingdom as the sea retreats. Their first expedition takes them across the Old Causeway to find a missing bellringer.

The design combines first-person grid exploration, automatic mapping and turn-based tactical combat. The first adventure will use a small set of Basic Roleplaying mechanics, with RuneQuest second edition as the reference for later additions such as strike ranks and hit locations.

This project is also an experiment in building a game with [Symphony](https://github.com/openai/symphony). Development is at the planning stage. All code, maps, writing and artwork will be original.

![Exploration concept showing the bronze gates of Lastshore](docs/concept-art/lastshore-north.png)

*Exploration concept, including the future party roster.* See the [game design](docs/GAME_DESIGN.md), [art direction](docs/ART_DIRECTION.md) and [architecture](docs/ARCHITECTURE.md).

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
