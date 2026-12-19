# Slow Paper Tear Macro V01

## Creative direction

A single wide sheet of warm, handmade cotton-rag paper is shown in isolation. A slow horizontal tear travels from the left edge to the right edge. The split opens progressively behind the moving tear front, leaving two separated paper halves at the end.

The visual emphasis is the exposed torn edge: irregular paper-pulp contours, fine cotton fibers, tiny dangling filaments, and a few tension threads that remain briefly visible at the moving tear front. The sheet surface has restrained grain, short deterministic fiber marks, a warm ivory tone, and soft contact shadows.

No text, logos, mockup props, external images, downloaded textures, remote fonts, or generative assets are used.

## Composition

- **Composition ID:** `SlowPaperTearMacroV01`
- **Source:** `src/assets/SlowPaperTearMacroV01.tsx`
- **Canvas:** 3840 × 2160
- **Frame rate:** 30 FPS
- **Duration:** 300 frames / 10 seconds
- **Background:** Transparent outside the paper and its soft shadow
- **Render target:** ProRes 4444 MOV with alpha

## Animation beats

| Frames | Action |
| --- | --- |
| 0–21 | The intact sheet is held on screen. |
| 22–100 | The tear begins at the left edge and starts travelling slowly across the paper. |
| 100–232 | The tear front advances; the opened split widens behind it while fine strands stretch around the active edge. |
| 232–258 | The tear completes and the two halves settle farther apart. |
| 258–299 | Final separated-paper hold for compositing and editing. |

## Procedural construction

- Deterministic seeded SVG geometry keeps edge and surface detail stable between renders.
- The upper and lower paper regions use matched tear contours so the split opens continuously rather than appearing as two unrelated masks.
- More than 700 fine surface fiber marks add subtle material detail.
- Hundreds of short edge filaments are calculated along both torn edges.
- Fine tension threads are restricted to the moving tear-front zone so they do not remain unnaturally attached after the split is complete.
- Surface grain, layered paper tone, edge relief, and soft alpha shadows are generated entirely in SVG.

## Render

The repository's **Render Transparent UI Overlay** GitHub Actions workflow includes this composition as a selectable asset:

```bash
npx remotion render src/index.ts SlowPaperTearMacroV01 out/SlowPaperTearMacroV01.mov \
  --codec=prores \
  --prores-profile=4444 \
  --image-format=png \
  --pixel-format=yuva444p10le \
  --concurrency=2
```

Verify the actual output before distribution:

```bash
ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt -of default=nw=1 out/SlowPaperTearMacroV01.mov
```

Expected: ProRes video and a pixel format beginning with `yuva`. Composite the MOV over both a dark and a light background to inspect edge quality, shadows, and alpha.

## QA status

The source file, root registration, workflow option, and this documentation have been committed to the existing paper/cutout feature branch. The composition has **not yet been rendered or visually inspected** in this environment. Treat the script as implemented, not render-verified, until the GitHub Actions job completes and the resulting MOV is checked.
