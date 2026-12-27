# Lastshore north gate

Codex image generation received the [concept](../../concept-art/lastshore-north.png)
as a direct image reference with the [north brief](../../ART_PRODUCTION.md#starting-brief-for-the-north-gate)
verbatim. The [first output](../../../public/north.png) is the game asset.
There is no export step. Vite copies the PNG unchanged.

| Chromium viewport | Procedural | Local painting |
| --- | --- | --- |
| 1440×900 | [Before](../north.png) | [After](candidate-1440.png) |
| 1280×720 | [Before](baseline-1280.png) | [After](candidate-1280.png) |

For the [360×248 comparison](reduced.png), Chromium drew the same painting
into the old backing size with default canvas smoothing at 1440×900.
The sun still reads, but the hammered highlights merge, the salt edge
softens and individual glints on the water disappear.

North uses a 1512×1040 canvas with a one-to-one draw after decoding.
The existing pixelated CSS cover fit preserves proportions. At 1080×750
it trims a sliver on either side. At 960×600 it mostly trims near paving
and a little sky. Both keep the whole gate and the sea in view.
The other directions still draw at 360×248.

Compared with the concept, the gate sits a little closer to center.
The dark seam splits the raised bronze rings and the irregular salt line
crosses the red plaster. Broken strips of sunlight under the reeds and
narrowing stone courses lead toward the doors. The water still shows
between the awning and tower. The birds are absent. No portraits, UI
or lettering appear in the painting.
