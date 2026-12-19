# Paper, Torn Edges & Cutout Motion Collection 01

**Eight independent compositions** built with Remotion, React and inline SVG. No downloaded textures, fonts, stock footage, paid APIs or generative AI.

## Included assets
1. TornPaperRevealV01 — irregular torn sheet expands into frame.
2. PaperPeelRevealV01 — paper corner curls back to reveal the layer.
3. CrumpledPaperDropV01 — crumpled sheet drops, bounces and settles.
4. LayeredPaperStackV01 — four paper layers arrive independently and form a stack.
5. CutoutLetterAssemblyV01 — six cutout letter tiles assemble with paper-collage timing.
6. PaperStampPressV01 — stamp descends and leaves an inked approval mark.
7. StickerPeelPopV01 — die-cut sticker enters with a curled corner and tactile bounce.
8. PaperFoldUnfoldV01 — folded sheet opens along a central crease.

## Render
Use GitHub Actions → **Render Transparent UI Overlay** and choose one of the eight Paper* compositions. Output is a ProRes 4444 MOV with an alpha-capable pixel format, verified by ffprobe.

## Technical specification
- 3840×2160, 30 fps, 10 seconds.
- Transparent composition background.
- SVG vector geometry with procedural paper shading and grain.
- Independent compositions; each can be rendered separately.
- No logos, platform marks or third-party image assets.

## QA still required
The workflow checks codec and pixel format, not visual quality. Import each MOV over contrasting footage/checkerboard and inspect edges, alpha, clipping, motion smoothness and the complete start/end handles before stock submission. Do not submit trivial colour or timing variations as separate assets.
