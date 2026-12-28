---
tracker:
  kind: linear
  provider:
    project_slug: "f342a134c22d"
    api_key: $LINEAR_API_KEY
  active_states: ["Todo", "In Progress"]
  terminal_states: ["Done", "Canceled", "Duplicate"]
polling:
  interval_ms: 30000
workspace:
  root: $SYMPHONY_WORKSPACE_ROOT
hooks:
  after_create: |
    git clone --config 'credential.https://github.com.helper=!gh auth git-credential' https://github.com/xpmatteo/pool-of-reimagination.git .
agent:
  max_concurrent_agents: 1
  max_turns: 10
codex:
  command: codex app-server
  # Symphony v0.0.3 defaults to a reject object that Codex 0.180 no longer accepts.
  approval_policy: on-request
  thread_sandbox: workspace-write
  turn_sandbox_policy:
    type: workspaceWrite
    networkAccess: true
---

Work only on {{ issue.identifier }} — {{ issue.title }}.

{{ issue.description }}

This is an unattended run in an isolated checkout. Use Git and gh for
this repository and linear_graphql for this issue. Follow AGENTS.md.
Do not start a nested Symphony worker. Keep credentials, private tracker
content and local paths out of public artifacts.

## 1. Route by live state

Fetch {{ issue.identifier }} with its description, project, team states,
blockers, attachments and comments. Use the live acceptance criteria.
Check the project slug ID is f342a134c22d. Stop on a project mismatch.

- Todo — check dependencies again. Read every page of inverseRelations
  and check the source issue's state for each blocks relation. Leave Todo
  unchanged if the check is incomplete or any blocker is outside Done,
  Canceled or Duplicate. Otherwise move it to In Progress.
- In Progress — resume from the checkout, workpad and any open PR.
- Backlog, In Review, Done, Canceled, Duplicate or any other state — exit
  without changing the ticket, checkout or PR.

Recheck state before publishing or handing off. Respect an operator pause.
Look up state IDs on the issue's own team. Check each mutation result and
read back after an uncertain response before attempting another write.

## 2. Make progress visible in Linear

Before editing files, find the issue comment headed "## Symphony workpad".
Page through comments as needed. Reuse its ID across retries and reviews.
If absent, create it once with commentCreate. Use commentUpdate on that
same comment for progress, blockers and final evidence. Preserve feedback
and the issue description. Never edit someone else's unrelated comment.

Publish a concrete plan immediately. Adapt this Markdown to the task.

```markdown
## Symphony workpad

### Plan
- [ ] First observable change
  - [ ] Specific implementation step
- [ ] Verify and submit

### Acceptance criteria
- [ ] One observable result per requirement

### Verification
- [ ] Command or manual scenario and expected outcome

### Progress
- Current action and latest finding
- Branch, base SHA, tested SHA and PR link when available
```

Update on each meaningful step, failed check, recovery and handoff.
Check off verified items only. On resume, reconcile the checklist with
actual files, commits and review feedback. Preserve useful earlier evidence
and mark superseded results. Keep progress concise and omit secrets.

## 3. Recover or start the issue branch

1. Inspect git status, current branch, HEAD, remotes and local changes.
   Fetch origin and check attached PRs plus gh pr list --state all for
   symphony/{{ issue.identifier }}. Verify repo, base and head.
2. Resume the matching open PR's head, including any local unpublished
   work. With no PR, reuse an unfinished issue branch if one exists.
   Check for divergence before integrating remote commits. Never discard
   edits, force-push or reset the checkout to recover from a retry.
3. For fresh work create symphony/{{ issue.identifier }} from origin/main.
   If a previous PR was closed or merged, inspect main for the result.
   Report already satisfied requirements without duplicating the PR.
   For remaining work use a fresh suffixed branch from origin/main and
   record its name in the workpad so retries can find it.
4. Integrate current origin/main on the issue branch before implementation
   when behind. Resolve conflicts in scope and preserve unrelated work.
   Record the resulting base and any conflicts. Never push to main.

## 4. Establish evidence and implement

Read the project guides and inspect the relevant code and tests. For a bug,
capture a failing scenario first. For a feature, describe the starting
behavior and the smallest demonstration of success. Put that baseline
and the validation plan in the workpad. Review existing PR feedback now.

Implement only the issue and applicable review requests. Keep unrelated
ideas in the workpad for triage. Follow the documented rules ledger for
game mechanics. Record missing rule sources explicitly. Do not invent
results or substitute another edition to make a check pass.

## 5. Verify the proposed change

- Run the issue's required checks. Follow README for setup and run
  npm run preflight when defined. Until it exists, run meaningful checks
  for the changed files. Record commands, outcomes and anything untested.
- For game changes, exercise the actual player path in a browser. Check
  keyboard input and relevant viewport sizes. Inspect screenshots against
  the reference. For rules changes record reproducible inputs and results.
- Capture required images or recordings and make evidence accessible to
  the reviewer through the issue or PR. Verify links. A file in a temporary
  clone alone is insufficient. Report unavailable uploads explicitly.
- Review the entire diff against origin/main, including new files. Remove
  your temporary instrumentation. Check for secrets, unrelated edits and
  generated reports. Run git diff --check and inspect staged changes.
- Fix failures and rerun affected checks. Before pushing, fetch main again.
  Integrate any new changes and validate the resulting revision. Commit
  only the intended files. Record the tested commit in the workpad.

## 6. Publish and handle review feedback

Push only the issue branch. Confirm the remote SHA. Use gh to create or
update one PR against main. Describe player-visible behavior, verification
and limitations. Link the PR in the workpad before changing Linear state.

On entry with an existing PR and again before handoff, inspect all of:

- Linear feedback and PR conversation comments.
- Review decisions and summaries from gh pr view.
- Inline feedback from gh api --paginate repos/{owner}/{repo}/pulls/NUMBER/comments
  with NUMBER replaced by the PR number.
- Merge conflicts and checks on the latest head via gh pr checks.

Track each actionable human or automated finding in the workpad. Fix it
or document a specific reason it needs a human decision. Revalidate and
push revisions to the same open PR. Repeat the review check after changes.
Distinguish no configured checks from passing CI. Allow pending checks time
to finish and investigate failures before handoff.

## 7. Hand off or report a blocker

For normal review, confirm the latest commit is pushed, the PR targets
main, validation passed, required evidence is accessible and no actionable
review feedback remains. Update the workpad with results and PR link,
then move the still-active issue to In Review and stop.

For a concrete external blocker, try a safe recovery first. If unresolved,
mark the workpad **Blocked**, identify the failed step, impact, preserved
work and exact input needed. Distinguish incomplete work from a ready PR.
Use In Review for operator attention. If Linear is unavailable, report the
failure in the session without claiming a successful handoff.

Human reviewers return work via Todo. Only humans merge PRs and mark
issues Done. End with a concise account of results and unresolved blockers.
