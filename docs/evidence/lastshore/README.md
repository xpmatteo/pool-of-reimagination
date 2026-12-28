# First steps at Lastshore

![The party at the gate](1440-gate.png)

Use seed 48 and roll six. Open the first portrait and try Search. After
114 creation dice, the next roll is 18. Taru still has STR 3. Rename Taru
to Ana and move down once. The curls, beard and bronze clasp move with Ana.

| View | 1440 × 900 | 1280 × 720 |
| --- | --- | --- |
| Gate | [Large](1440-gate.png) | [Small](1280-gate.png) |
| First sheet | [Large](1440-sheet.png) | [Small](1280-sheet.png) |
| Bend after ↑ | [Large](1440-far.png) | [Small](1280-far.png) |
| Same bend after ↑ ↑ | [Large](1440-near.png) | [Small](1280-near.png) |
| Stair map after ↑ ↑ ↑ → ↑ ↑ | [Large](1440-map.png) | [Small](1280-map.png) |

These routes start at the gate facing north. The map shows six squares
and the gate crossing. To discover the lower lane instead, take ↑ → ↑
from the start. Turns and note edits alone reveal no new ground.

## Portrait check

![Shuffled lineup at roster size](lineup.png)

<details>
<summary>Match against the original marching order</summary>

Ossa, Neri, Taru, Ketu, Iska, Belan. Look for the round headwrap and direct
gaze, broad white beard, dark curls and clasp, bare scalp and square chin,
lifted chin and circlet, then the short crest and quiver.

</details>

## Art sources

Codex image_gen produced the [original portrait atlas](../../../public/portraits.png)
in one attempt with the [approved concept](../../concept-art/lastshore-north.png)
as image input. Brief — redraw the six right-column busts in reading order
on deep teal in a 3 × 2 grid. Match chunky pixels, warm rim light and
individual silhouettes. Omit frames, letters, bars and scenery.

Edit each 512 × 512 square in the original PNG. CSS selects the square by
creation index and scales it with pixelated sampling. The runtime supplies
names and HP meters separately. Compared with the concept, the faces have
a tighter crop and more shading. The top of the red wrap touches the crop.
The smaller roster leaves room for movement controls.

The [courtyard](../rotation/) and [modular causeway](../causeway/) retain
their original source paintings and projection. Compare the earlier
[gate](../causeway/1440-gate.png) and [column](../causeway/1440-north.png).
The split sun and reed awning stay visible. The wave band recedes toward
the bend and the broken column grows to fill the left foreground. The sea
backdrop still repeats across headings.

Regenerate the captures with `EVIDENCE=1 npm run preflight`. Chromium goes
offline after loading the built game. The lineup uses the live portrait
styles at the larger viewport, with labels and bars omitted.
