# A small playable browser game

Use strict TypeScript, Vite, Canvas 2D and local assets. Use npm with a
committed lockfile. No backend or tracker credentials are needed to play.

## First increment

Keep facing and turns in plain TypeScript with no DOM, time or random
dependencies. A keyboard adapter translates a discrete press into a turn.
The renderer reads facing to choose the scene. The heading and observation
come from the same state. Keep presentation out of the model.

At first, four original views from one fixed square are enough. Keep them
replaceable. When walking arrives, resolve visibility from floor geometry,
position and facing and draw reusable pieces. Avoid painting every possible
square from four directions. Introduce floors, dice and saves in their own
issues.

## Verification

Document a clean install, Playwright Chromium setup, `npm run dev` and
`npm run preflight`. Preflight should typecheck, run Vitest, build and run
Playwright against a local server that the test launches itself. Return a
nonzero status on failure. Keep generated reports and traces out of Git.

Check orientation algebra in the model. In the browser check actual changes
in the scene region, independent of heading text. Compare captures from the
same run to avoid platform-specific golden files. Include visual evidence
for human review of perspective, legibility and mood.
