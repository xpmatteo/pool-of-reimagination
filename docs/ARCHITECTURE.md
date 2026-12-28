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

## Accessibility for players with low vision

Make the whole game playable by people with low vision. Keep text and
controls in semantic HTML so players can enlarge them independently of
the pixel art. Use strong contrast, visible keyboard focus and labels or
shapes alongside color cues. Make every action available by keyboard.

Use the same game state to draw the scene and describe what the party can
perceive in text. Include nearby exits, obstacles and combat positions so
players can make decisions without having to pick out small visual details.

## Verification

At 200% browser zoom, check that text remains readable, controls stay
reachable and keyboard focus stays in view. Try navigating a junction
using only the keyboard and the text description.

Document a clean install, Playwright Chromium setup, `npm run dev` and
`npm run preflight`. Preflight should typecheck, run Vitest, build and run
Playwright against a local server that the test launches itself. Return a
nonzero status on failure. Keep generated reports and traces out of Git.

Check orientation algebra in the model. In the browser check actual changes
in the scene region, independent of heading text. Compare captures from the
same run to avoid platform-specific golden files. Include visual evidence
for human review of perspective, legibility and mood.

## Playing without graphics

The [design goal](GAME_DESIGN.md#building-and-playtesting) is a single-player
game that runs locally as a static site without an account. Keep the engine
usable from the browser, scenario tests and a future command-line replay tool.
HTML and CSS handle controls and text alongside the Canvas 2D scene.

Accept ordered commands and emit events that explain changes in world state.
Use the [shared dice stream](RULES.md#mat-8--replay-a-skill-check) for every
random decision. From the same initial state, content, seed and commands,
a headless run should reproduce the browser's events, including combat rolls.
For example, replay a failed parry and compare the location hit, damage
absorbed, remaining health and ability to stand.

Use the same floor geometry for exploration and tactical encounters so that
doors and bottlenecks survive the change of view. The original proposal
calls for validated JSON content and local IndexedDB save slots with
import and export. When implementing saves, preserve the dice state alongside
the company, explored ground, notes and lasting changes to the world.
