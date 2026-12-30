# Asset notes

- `src/assets/world-atlas.png` is an original generated 8 × 8 pixel-art atlas created for this Neurohuerto project; it contains reusable ground, vegetation, machine, object, companion and player sprite cells.
- Ambient music and action sounds are synthesized procedurally at runtime by `src/audio/AudioSystem.js` using the Web Audio API. No third-party music recording is bundled.
- Prism.js and its Python grammar are vendored in `src/vendor/`; the corresponding Prism license text is included as `src/vendor/PRISM-LICENSE.txt`.
- No third-party game sprites or character art are bundled.

- `src/assets/explorer-walk.png` is a 4 × 4 transparent sprite sheet: rows are down/front, left, right and up/back; each row contains four walk-cycle frames. `src/renderer/CharacterAnimation.js` maps direction and animation state to sprite coordinates. Byte reuses the original companion sprite with a four-beat procedural hover/tilt/glow cycle.
