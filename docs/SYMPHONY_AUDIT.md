# Courtyard workflow audit

## Checks performed

At game commit `d6ccc94`, I ran the shell command from
[after_create](../WORKFLOW.md) in an empty disposable directory with
`LINEAR_API_KEY` unset. Git checked out main and stored the gh credential
helper in the clone. There was no `.env`. To repeat the game checks in
that clone with a [supported Node version](../README.md#playing-locally):

```sh
unset LINEAR_API_KEY
test ! -e .env
npm ci
npx playwright install chromium
npm run dev
# Check the printed URL, then stop Vite with Ctrl-C.
npm run preflight
test ! -e .env
git status --short
```

- Node 26.13.0 and npm 11.20.0 installed the locked dependencies. The dev
  server returned the courtyard HTML. The previous worker guidance allowed
  Node 22.9, below locked Vite 8.4.6's minimum of 22.12 on that line.
- The sandboxed Chromium installer stalled. Retrying with access to the
  existing browser cache succeeded. This did not test a cold browser download.
- TypeScript, five Vitest tests, one report test and the production build
  passed. All three Chromium tests passed against preview on port 4173,
  covering turns at 1440×900 and 1280×720 and 64 rapid offline turns.
  Git status stayed clean.

## Release comparison by inspection

The [launcher](../scripts/symphony) passed `bash -n`. Its macOS ARM64
asset name and SHA-256 match [v0.0.3](https://github.com/openai/symphony/releases/tag/v0.0.3)
(tagged commit `1c0fb6c`). The launcher requires a Linear key for dispatch.
No launcher, worker or tracker fixture was used for this rehearsal.

Source under [elixir/lib/symphony_elixir](https://github.com/openai/symphony/tree/v0.0.3/elixir/lib/symphony_elixir):

- `config/schema.ex` reads the provider project slug. `linear/client.ex`
  filters by Linear project `slugId`, confirmed as `f342a134c22d`.
  The workflow uses the release's active states Todo and In Progress.
  Its terminal list matches Done, Canceled and Duplicate on this team,
  omitting the unused defaults Closed and Cancelled.
- The Linear client checks blockers only for Todo. It requests the first
  50 inverse relations and treats a missing blocker state as unresolved.
  A blocker on a later page can escape dispatch filtering. The workflow
  now requires a complete recheck before changing Todo.
- `orchestrator.ex` stops active work on Backlog or In Review without
  deleting the workspace. Terminal reconciliation can remove it.
  The worker prompt owns the transitions and review procedure.
- `workspace.ex` runs local hooks with `sh -lc` in the workspace.
  Only `after_create` is configured. A new clone failure or timeout
  (default 60 seconds) aborts setup and triggers partial directory cleanup.
  Existing directories skip cloning. No hook fetches updates, installs
  dependencies or runs preflight on resume.

## Fictional walkthrough only

1. **Todo, blocked.** A fictional courtyard issue DEMO-1 depends on an
   In Progress issue. Skip dispatch. If the blocker appears after polling
   or on a later page, the worker leaves Todo unchanged.
2. **Todo → In Progress.** Once all blockers are terminal, verify the
   project and state again, transition and confirm success. Create one
   workpad, fetch origin and start `symphony/DEMO-1` from current main
   if no earlier work exists.
3. **Interrupted in In Progress.** Reuse the checkout and workpad. Inspect
   local edits, unpublished commits and any matching PR. Compare histories,
   preserve work, integrate current main and repeat setup and preflight.
   Stop if the operator has paused the issue.
4. **In Review.** After validation, push only the issue branch, confirm
   its SHA and open one PR against main. Check feedback, mergeability and
   CI. Record the PR and tested SHA before moving the active issue to
   In Review. For corrections a human returns it to Todo. Recheck blockers,
   resume the same PR and workpad, address feedback and validate again.
   A human merges and marks Done.
