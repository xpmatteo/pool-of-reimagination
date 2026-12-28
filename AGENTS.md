# Pool of Reimagination

Read [game design](docs/GAME_DESIGN.md) and [architecture](docs/ARCHITECTURE.md)
before implementing a ticket. For visible work read [art direction](docs/ART_DIRECTION.md)
and inspect the linked concept image. Deliver the issue's scope. The documents
describe future work too. Report conflicts instead of silently changing the design.

For tickets creating or replacing environmental art, portraits or sprites,
follow the [art production guide](docs/ART_PRODUCTION.md). Use Codex's
built-in image generation with the approved visual reference. Keep the
result as a local game asset. Procedural placeholders require explicit scope.

Build an original Bronze Age RPG. Keep code, writing, maps and graphics
original. Work inside the checkout and keep credentials, runtime data and
proprietary game files out of commits.

Follow the [rules ledger](docs/RULES.md) for the playable BRP subset.
Track temporary simplifications and target the corrected RuneQuest
second edition rules. Keep game rules
independent of rendering and make random decisions reproducible.

Read the relevant documentation and inspect existing work before editing.
Run the project's preflight command when available. Until it exists, run
targeted checks and explain what remains unverified. For visible changes,
exercise the browser and capture evidence. Review the diff before committing.

## Linear access

- In a Symphony session, use the `linear_graphql` tool. The
  [launcher](scripts/symphony) loads `LINEAR_API_KEY` from the environment
  or the root `.env` file. Symphony authenticates requests for the worker.
- Outside Symphony, use Node.js or Python to POST GraphQL queries and
  variables as JSON to `https://api.linear.app/graphql`. Load
  `LINEAR_API_KEY` from the environment or the ignored root `.env` file
  and set the `Authorization` header to the key itself, without a Bearer prefix.

Neither method requires a Linear MCP server or plugin. Never print the key,
commit it or expose it to the browser.
