# Producing Lastshore art in a Symphony checkout

## Plan one asset at a time

Open [the approved concept](concept-art/lastshore-north.png) with the image
viewer. Inspect the current game capture and the destination dimensions.
Record the asset, its role, framing and intended display size in the issue
workpad. A full-screen mockup provides visual guidance. Keep the interface,
text, controls and gameplay state separate from the painting.

Use the built-in Codex image generation tool (image_gen). Supply the approved
image as an actual reference input using its resolved local path. Mentioning
a filename in prose alone does not give the generator the image. When an
imagegen skill is available follow its built-in mode. If the tool is missing
or generation fails, report what happened in the workpad. Do not silently
substitute drawing code, fetch third-party art or spend a separate API key.

## Starting brief for the north gate

> Create a standalone landscape game background, about 1.45 times as wide
> as tall. Use the reference's upper left courtyard alone as the composition.
> Fill the entire output edge to edge with scenery. Omit every interface
> element, frame, portrait, character, letter and icon. Human eye level,
> level horizon. Preserve the split bronze sun, turquoise patina, wave
> frieze, irregular salt-stained plaster and worn flagstones. The gate
> occupies about half the width. Frame it with a shaded reed awning to the
> left and sunlit plaster to the right. Leave a glimpse of distant water.
> Low western sunlight from the left casts long, broken shadows. Show the
> weight of the doors with dark recesses, rim highlights and contact shadows.
> Use deliberate square pixel clusters, stepped edges and sparse highlights.
> Preserve small asymmetries. Avoid smooth gradients and uniform noise.

For another facing, replace the landmark and rotate the light relative to
the camera. Keep eye height, scale and palette. For a sprite or portrait
specify the silhouette, bounds and transparent background when required.
For modular art test adjoining pieces together at the required distances.

## Check the result in play

1. Inspect the returned image. Copy the selected output from the tool's
   reported path into the checkout. Never rely on a workstation path at
   runtime. Keep the source, short prompt, reference and any reproducible
   export steps with the asset. Do not commit unrelated generations.
2. Load local assets before showing the scene. Maintain the source aspect
   ratio and keep important features inside the visible area. Compare the
   source and actual browser render. A small backing canvas can erase
   detail even when CSS uses pixelated scaling. Check the backing size
   before concluding the generator missed the brief.
3. Capture the old and new views at identical sizes. Open the captures
   alongside the approved concept. Check landmark proportions, depth,
   distinct materials, light direction, pixel scale and stray UI fragments.
   Record specific differences. If a defect remains, make one focused
   revision using the first result and reference. Stop after two generation
   attempts per asset per issue unless the ticket allows more. Record
   attempts in the workpad so retries respect the same limit.
4. Verify the built game can display the asset without a generator or
   network connection. Check fast turns and repeated visits for stale
   images or blank frames. Provide reviewable captures and report any
   compromises. Automated tests verify behavior. A human judges the art
   before expanding the style to more assets.
