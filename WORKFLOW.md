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

Use linear_graphql to read the issue and team states. If still Todo, move
it to In Progress. Stop if it is outside those two active states. Check for
existing work and review feedback before making changes.

Work on branch symphony/{{ issue.identifier }} in this isolated clone.
Resume local or remote work when present. For new work branch from the
latest origin/main. Follow AGENTS.md and verify the acceptance criteria.

Push only the issue branch and open or update one GitHub pull request
against main with gh. Summarize the behavior, checks and limitations.
Keep private Linear content out of the public PR. Record the PR URL and
evidence on this Linear issue, then move it to In Review. Never merge or
mark Done. If blocked, record the reason and any local work on the issue
and move it to In Review for operator attention. Do not retry failed
mutations without checking the current state first.
