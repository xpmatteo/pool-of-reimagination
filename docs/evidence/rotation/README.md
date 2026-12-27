# Turning in Lastshore

Chromium captured the built courtyard before and after the change. North
produced identical PNGs in each pair, so each size has one north capture.

| Facing | 1440×900 | 1280×720 |
| --- | --- | --- |
| North | [Unchanged](after-1440-north.png) | [Unchanged](after-1280-north.png) |
| East | [before](before-1440-east.png) · [after](after-1440-east.png) | [before](before-1280-east.png) · [after](after-1280-east.png) |
| South | [before](before-1440-south.png) · [after](after-1440-south.png) | [before](before-1280-south.png) · [after](after-1280-south.png) |
| West | [before](before-1440-west.png) · [after](after-1440-west.png) | [before](before-1280-west.png) · [after](after-1280-west.png) |

## In play

All four local images decode before the first turn. Each draws one-to-one
at source resolution using the [gate fit](../gate/). The 1080×750 scene
trims the sides slightly. At 960×600 the crop falls mostly on the near
paving. With labels hidden the split sun, two wheel disks, bowl between
columns and flooded windows remain distinct. No interface appears in the art.

The striped doorway and flowers carry north into east. Front light catches
wet clay under the reeds. The jars and blue plaster continue into south,
where the pillars catch light on the right. The broken wall opens onto
the western glare. The shaded post on the right leads back to north.
The pale flagstones stay similar in scale, though seams and shadows do
not join exactly. East's distant water starts around 27% down the image,
compared with roughly 30% elsewhere.

## Original paintings

Codex built-in image generation received both the [concept](../../concept-art/lastshore-north.png)
and [north painting](../../../public/north.png) as image inputs on every
attempt. The linked PNGs are the selected original outputs. Vite copies
them unchanged. No export conversion or runtime generation is needed.

The first requests used this shared brief followed by the direction.

> Create a standalone edge-to-edge landscape pixel art game background, 1512×1040 (1.45:1). Image 1 is concept style reference, use only its upper left scenery. Image 2 is the exact north view to match. Rotate in place in this Bronze Age coastal courtyard. No gate in this direction. Same eye height, level distant sea horizon 31% from top, same afternoon, rich teal sky, stepped cream clouds, salt-stained plaster, worn pale flagstones converging into depth across bottom third. Match image 2's deliberate square pixel clusters, chipped material detail, deep violet shadows and sparse sharp highlights. No gradients or uniform noise. Scenery only, no people, UI, border, letters, icons or portraits. Keep landmarks within central 85%.

### [East](../../../public/east.png) · 1510×1041 · first attempt

> Face EAST. Sun directly behind viewer lighting the fronts, shadows fall away. Low woven reed awning on rough timber poles shades a potter's workshop, broken bands of gold light through reeds. Focus on an unmistakable potter's wheel with two broad circular wooden disks joined by a spindle and wet unfinished clay pot on top. Group tall terracotta jars with lapis wave bands beside it. At left continue north's white plaster with pink flowering vine and striped doorway curtain.

### [South](../../../public/south.png) · 1512×1040 · second attempt

> Face SOUTH. Strong low sunlight from the RIGHT, long broken shadows to the LEFT. A small open-air shrine with two thick tapering vermilion painted pillars with lapis and cream patterned bands and a stone lintel. Between them a single broad shallow bronze bowl full of sparkling clear blue fresh water catches the light atop a massive waist-high pale stone altar. Dark recessed backdrop makes the water stand out. At far left continue white plaster with weathered blue base and tall wave-painted clay jars. To right low broken wall with glimpse of sea.

The first result repeated north's awning and shadow. The revision also
received that first result and the selected east painting as inputs 3 and 4.

> Revise image 3 (south shrine). Keep its shrine, pillars, water bowl, sky, horizon, right wall, scale and framing unchanged. Fix only the light direction and left corner continuity. The sunlight comes from OFFSCREEN RIGHT. Cast long shadows from the pillar bases and broken right wall toward the LEFT across paving. Remove the copied north awning, basket and striped shadow on left. Instead continue image 4's right edge on the left of the shrine: tall wave jars against a sunlit white wall with blue base. Match the pixel art of image 2 exactly. Image 1 is concept style only. Edge-to-edge scenery 1512×1040, no UI, lettering, people or borders.

### [West](../../../public/west.png) · 1512×1040 · first attempt

> Face WEST into the low afternoon sun. Open seascape dominates. A bright pale gold sun low above the horizon in blue sky, long glittering path across rich blue sea. Several unmistakably half-submerged terracotta rooftops at different distances, seawater lapping at eaves and through upper windows, ruined ancient drowned city. Distant rocky island far right, open horizon center. Low broken salt-crusted plaster and stone parapet across foreground, blue base, crumbled down in center for unobstructed view. Backlit with warm rim light and long shadows toward viewer across paving. Far right edge glimpse a shaded reed canopy post and clay jar continuing north's left edge. No modern elements.
