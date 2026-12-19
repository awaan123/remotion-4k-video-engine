# Paper Texture Macro V01 — Production Script

## Creative brief
A premium handmade cotton-rag paper surface presented as one isolated, irregular deckle-edge sheet. Warm ivory stock, short visible cotton fibers, subtle grain, restrained edge relief, a soft contact shadow and a slow grazing-light pass. The canvas remains genuinely transparent outside the sheet.

This is a texture/overlay asset, not a title card, poster, stationery mockup or paper transition.

## Motion design
- Frames 0–42: sheet eases into position with a restrained settle and sub-degree rotation.
- Frames 42–90: sheet becomes still; material texture remains legible.
- Frames 30–270: broad, low-contrast grazing light travels across the surface.
- Frames 90–270: near-static hold with extremely subtle micro-drift.
- Frames 270–299: gentle fade-out to transparent.
- 300 frames total at 30 fps (10 seconds).

## Visual construction
- 1920×1080 SVG coordinate system rendered at 3840×2160.
- Procedural deckle perimeter generated from seeded deterministic values.
- 520 deterministic fiber marks clipped to the paper surface.
- 240 small edge fibers extending from the torn perimeter.
- Fine-grain SVG pattern plus broad low-contrast tonal variation.
- Restrained contact shadow; no background plate.
- No external images, fonts, textures, packages, APIs or generative AI.

## Render
Composition ID: PaperTextureMacroV01
Dimensions: 3840×2160
Frame rate: 30 fps
Duration: 300 frames / 10 seconds
Preferred master: ProRes 4444, yuva444p10le
Background: transparent alpha

## Review checklist
1. Composite over pure black, white, saturated blue and real footage.
2. Verify alpha is transparent outside the paper and not merely black.
3. Inspect deckle edges at 100% for halos, jagged pixel artifacts and clipped fibers.
4. Check grain visibility and aliasing at 4K.
5. Confirm the light sweep is subtle and does not look like a plastic reflection.
6. Check first and last frames; this clip fades in and out and is not a seamless loop.
7. Confirm ProRes codec and alpha pixel format with ffprobe.

## Stock differentiation
Keep this as one hero cotton-rag paper texture asset. Do not submit trivial recolours or tiny changes in grain density as separate clips. Future paper assets should have materially different construction or buyer use, such as a dark charcoal handmade sheet, a macro fiber close-up, or a torn-edge reveal animation.
