# Visual upgrade — Living Garden pass

This update keeps the game engine, mission catalog, Python worker and public SDK intact while making the experience feel more like an active game world.

## What changed

- The explorer now interpolates between tile positions, so movement is animated instead of snapping between cells.
- Byte follows the explorer with a soft spring motion rather than hovering in a fixed corner of the map. Its idle/follow loop adds a four-beat vertical hover, body tilt, and cyan glow pulse; action and victory states make the response quicker and brighter.
- The explorer now uses an original 4 × 4 transparent sprite sheet: four frames for each of the front, left, right and back directions. The four columns animate the walk cycle; idle, action and victory states select different timings and poses. The renderer falls back to the original atlas if the animation sheet fails to load.
- Plants and perimeter trees sway subtly; hydrated plants shimmer, and opened doors receive an energy glow.
- The scene now has drifting pollen/fireflies, windblown leaves, colored light pools, moving canopy shafts and a deeper vignette.
- The scene has real zoom controls (90%–122%) that affect the Canvas renderer.
- The objective overlay reports actual objective completion progress and reflects completion state.
- The UI uses layered forest tones, responsive spacing, soft glass HUD elements, stronger focus states and more tactile controls.

## Motion and accessibility

All animation is time-based rather than tied to a fixed frame count. The CSS respects `prefers-reduced-motion`; the JavaScript scene continues to use `requestAnimationFrame` only while its renderer is mounted and cancels the frame on destroy.

## Testing

The JavaScript and Python suites cover mission progression, world-state validation, the Python/WebAssembly integration, the zoom range, directional frame mapping, the four-frame walking loop, action/victory state selection, and Byte's hover/reaction cycle. A full visual browser screenshot could not be captured in this restricted runtime because Chromium navigation to local HTTP addresses is blocked by policy; no visual-browser test is claimed here.
