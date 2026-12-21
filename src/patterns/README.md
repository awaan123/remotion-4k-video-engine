# Pattern loops (Adobe Stock category 8, Graphic Resources)

Procedural, text-free, person-free 10-second seamless loops at 3840x2160 / 30 fps.
Everything is drawn from `useCurrentFrame()`; there is no CSS animation, no `Math.random()` and no external asset.

## Collections

| Sub-niche | Composition ids | Engine |
| --- | --- | --- |
| Memphis, Bauhaus and Art Deco motion patterns | `MemphisBauhausDeco01` ... `20` | `engines/memphisBauhausDeco.tsx` |
| Islamic and Moroccan geometric tiling | `IslamicMoroccan01` ... `20` | `engines/islamicMoroccan.tsx` |

Memphis/Bauhaus/Deco: 01-06 Memphis, 07-12 Bauhaus, 13-20 Art Deco (fan, sunburst, chevron, lattice).
Islamic/Moroccan: 01-03 circle lattices, 04-07 eight-point star tiles, 08-10 Moroccan trellis, 11-12 hexagram lattices, 13-16 star rosettes, 17-20 octagon tile lattices. Pure geometry: no calligraphy, no text.

## Layout

- `catalog.ts` - data only: palette, options, title words and truthful keyword tags for every variant, plus the title/keyword builders.
- `engines/` - one pure function per geometry family: `(variant, t) => SVG`, `t` runs 0..1 over the loop and `engine(v, 1)` must equal `engine(v, 0)`.
- `lib/` - math, seeded RNG, colour and geometry helpers, and the Remotion stage wrapper.
- `index.tsx` - registers every composition in Remotion Studio, one folder per sub-niche.

## Commands

```bash
npm run typecheck            # tsc --noEmit
npm run patterns:validate    # ids, 20 per collection, palettes, title <= 70 chars, exactly 49 keywords, banned terms
npm run patterns:metadata    # writes metadata/adobe-stock-<collection>.csv and the combined pattern-assets-adobe-stock.csv
npx remotion studio          # preview; compositions are under the Patterns-* folder
npx remotion render src/index.ts MemphisBauhausDeco01 out/MemphisBauhausDeco01.mp4 --codec=h264 --video-bitrate=80M
```

GitHub Actions: **Render Pattern Batch** renders 10 loops per run (free-tier minutes are limited; nothing is rendered unless you start it) and finishes with one `adobe-upload-pack` artifact holding the MP4s plus the Adobe Stock CSV.

## Adding a variant or a sub-niche

1. Add a row to the collection in `catalog.ts` (or a new `define(...)` block) and register it in `COLLECTIONS`.
2. New geometry goes in `engines/`; keep every moving value periodic with whole-number cycles per loop (for example `wave(t, 1)`, `stepEase(4 * t)`, scrolls of whole tile periods).
3. Run `npm run patterns:validate`, then render frame 0 and frame 299 and check they continue into each other.
4. Vary geometry, motion and palette, not just colour: Adobe Stock rejects near-duplicate submissions.
