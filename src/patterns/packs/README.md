# OPP-01 pack: warm lantern glow backdrops with copy space

Source: `opportunities-ramadan-and-eid-2026-12-26.csv`, row OPP-01 (buyers: social media managers and designers at retailers, banks and restaurants; need: tasteful Ramadan backdrops that can carry a greeting or offer; composition: lantern off-centre, 40-50% clean space, 9:16 and 16:9).

All 15 assets are code-made (React + SVG in Remotion): no AI generation, no text, no calligraphy, no people.

| ID | Kind | Format | What it is |
| --- | --- | --- | --- |
| GlowVid01 | video loop | 16:9, 3840x2160 | Gold lantern left, navy night, copy space right |
| GlowVid02 | video loop | 9:16, 2160x3840 | Brass lantern standing on a dark surface, emerald, space above |
| GlowVid03 | video loop | 16:9 | Two rose gold lanterns right, purple, space left |
| GlowVid04 | video loop | 16:9 | Copper lantern with turquoise light pattern fading to clear space |
| GlowImg01-04 | image (JPEG) | 16:9, 7680x4320 | Hanging lantern on burgundy, standing lantern in amber, crescent with lantern, three lanterns |
| GlowDes01-04 | design (JPEG) | 1:1, 4:5, 9:16, 16:9 | Greeting arch frame, corner garland, story layout, banner garland: all with a large empty area |
| GlowVec01-03 | vector (SVG) | transparent | Lantern set, crescent and lantern emblem, lantern garland border |

## Concept steps (the prompt-system process, done as code instead of prompts)
For each medium six candidate concepts were weighed against the opportunity and the best were built (marked with a tick).

- Video: hero lantern with copy space (yes), vertical standing lantern (yes), lantern pair (yes), light-pattern projection (yes), lantern garland swag, crescent with lantern.
- Image: hanging lantern close scene (yes), standing lantern still life (yes), crescent with lantern (yes), lantern trio (yes), lantern in arched window, lantern string lights.
- Design: arch greeting frame (yes), corner garland layout (yes), vertical story layout (yes), wide banner garland (yes), lantern border strip, lantern badge.
- Vector: lantern set (yes), crescent and lantern emblem (yes), garland border (yes), single lantern icon, star ornament set, arch frame.

Not built from the shortlist: items without a tick stay available as the next pack.

## Commands
```bash
npm run glow:validate    # counts, ids, filenames <= 30 chars, 15-35 keywords, title concepts inside the first 10 keywords
npm run glow:metadata    # metadata/glow-adobe-videos.csv, glow-adobe-images.csv, glow-adobe-vectors.csv
npm run glow:vectors     # writes out/vectors/*.svg
npx remotion still src/index.ts GlowImg01-Still out/GlowImg01-img.jpg --scale=2 --image-format=jpeg --jpeg-quality=95
npx remotion render src/index.ts GlowVid01 out/GlowVid01.mp4 --codec=h264 --video-bitrate=80M --image-format=png --pixel-format=yuv420p
```
GitHub Actions: **Render Lantern Glow Pack** renders everything and ends with one `glow-upload-pack` download (MP4s, JPEGs, SVGs and the Adobe CSVs).
