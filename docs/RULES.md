# Rules ledger

## MAT-8 · Replay a skill check

For an ordinary, unopposed check, take the named skill's integer percentage
as the target (0–100). Roll one d100. Succeed if the roll is at most the
target, except that 100 always fails. Read 00 as 100. Reject invalid inputs
before drawing. Record skill, target, roll and outcome in order.

| Search target | Success examples | Failure examples |
| --- | --- | --- |
| 0 | none | 01, 100 |
| 1 | 01 | 02, 100 |
| 45 | 01, 44, 45 | 46, 99, 100 |
| 99 | 01, 98, 99 | 100 |
| 100 | 01, 99 | 100 |

These are expected results for the project subset. For example, at 45%
a 45 finds the bell rope under the silt and a 46 misses it.

**Replay convention for both tickets.** Start with an integer seed from 1
through 2147483646. For each dN advance the state once using
`state = (16807 * state) % 2147483647`, then return `1 + (state % N)`.
For d100 discard states above 2147483600 and advance again to avoid bias.
Keep one stream in the game model. Replay the same initial state and ordered
commands twice and compare every event. Rendering, inspecting, naming and
reordering consume no dice. From a fresh seed of 48, two Search checks
at 45% give 37 (success) then 71 (failure).

## MAT-9 · Roll one adventurer or six

Roll 4d6 for each trait except INT and keep the highest three. For INT,
roll 3d6 and add 6 to the highest two. In a tie, drop only the first
occurrence of the lowest die. This house rule replaces the
previous 3d6 and 2d6 + 6 formulas. Store and display only the retained dice
in roll order and any fixed bonus. Keep each sum in its slot without swaps,
rerolls or minimum adjustments. Generate six by repeating single creation
six times without reseeding. Keep the creation index with the person when
changing marching order.

**Worked roll, seed 48, first person** (the same first 27 d6 in either mode)

| Characteristic | Faces | Total |
| --- | --- | ---: |
| STR strength | ~~1~~ 1 1 3 | 5 |
| CON constitution | 6 ~~3~~ 5 5 | 16 |
| SIZ size | 5 5 ~~1~~ 1 | 11 |
| INT intelligence | 6 + ~~4~~ 6 5 | 17 |
| POW power | 6 5 ~~1~~ 1 | 12 |
| DEX dexterity | 4 5 5 ~~3~~ | 14 |
| CHA charisma | 5 ~~3~~ 6 3 | 14 |

Start at full hit points, rounding (CON + SIZ) / 2 up, and full power
points equal to POW. Here that gives 14 HP and 12 power points. STR stays 5.

For now give everyone the same causeway kit (bronze knife, flax rope,
clay flask) and final ratings (Search 45%, Swim 30%, Bargain 25%).
Use editable default names in creation order (Taru, Iska, Neri, Belan,
Ossa, Ketu). These are local choices. Replaying seed 48 must reproduce all
six sheets, including the weak first roll.

## Sources and implementation status

Page numbers refer to Chaosium's [Basic Roleplaying: Universal Game Engine
ORC Content Document](https://www.chaosium.com/content/orclicense/BasicRoleplaying-ORC-Content-Document.pdf).
The replay algorithm and allocation policy are project decisions.
Party creation and ordinary checks are playable. Combat, advancement and
spell use are planned.

Chaosium identifies [RuneQuest Classic](https://www.chaosium.com/runequest-classic-pdf/)
as the corrected second edition (RQ2). **Missing source** — the full corrected
text was unavailable. The final column gives lookup topics only. All RQ2
section names, values and procedures remain unverified. Check the corrected
text and record its sections before adopting any of them. Never fill gaps
from later editions.

| Stage and BRP section | Implemented / first scope | Temporary deviation | Open question for corrected RQ2 |
| --- | --- | --- | --- |
| Creation · Characters, pp. 6–7 | Roll seven traits and derive HP and power points. | Fixed skills and kit replace profession allocation. Skip optional redistribution and restarts. | Which human dice, starting skills and HP adjustments apply? |
| Checks · Skill Rolls and result table, p. 128 | Resolve one percentage as pass or fail. | Collapse criticals, specials and fumbles. Omit modifiers, the conditional 5% floor and skills over 100. | Which automatic results and rounding rules govern each grade? |
| Combat · Attack and Defense Matrix, p. 147 | None. Log attack, defense, armor and remaining damage to total HP. | Defer the full outcome matrix, strike ranks and location wounds. | How do strike ties, parries and local injuries affect total damage? |
| Advancement · Making an Experience Roll, p. 138 | None. Mark successful skill use for downtime review. | Defer gains and paid training. | Which uses qualify, when do marks clear and how much can training add? |
| Magic · Magic, p. 56 | Display starting power points only. | Defer spell rolls, spending, recovery and temple obligations. | How do battle and rune magic differ in access, cost and renewal? |

## Attribution before distribution

If using BRP licensed material, include the current [Chaosium ORC notice
and attribution](https://www.chaosium.com/orc-license/) in the release credits.
Use the published registration TX 9-307-067 and warranty disclaimer.
Credit *Basic Roleplaying: Universal Game Engine*, © 2024 Chaosium Inc.,
by Jason Durall and Steve Perrin, following the publisher's sample. The PDF
has a 2023 copyright and a placeholder registration. Check the live notice
again at release, including the requested Powered by BRP credit.

Keep artwork, trade dress and trademarks outside the licensed rules material.
RQ2 reuse rights and credit terms are unverified. Treat it as a reference
only and keep the game's writing, setting and assets original.
