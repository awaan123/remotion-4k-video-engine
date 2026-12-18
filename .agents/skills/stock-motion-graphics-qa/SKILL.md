---
name: stock-motion-graphics-qa
description: Inspect and validate completed motion-graphics videos for technical defects, visual quality, and commercial-stock suitability.
---

# Stock Motion Graphics Quality Assurance

Do not approve a video merely because the code compiles or the render finishes.

## Visual inspection
Inspect representative frames at the beginning, middle, end, and every major transition. Inspect the full clip when feasible.
Check:
- Composition balance, hierarchy, alignment, spacing, and copy space.
- Smoothness and continuity of motion; no accidental jumps, flicker, jitter, stutter, or abrupt easing.
- Visual consistency of lighting, perspective, material, depth, shadows, and reflections.
- No clipping, unintended edge collisions, filter artifacts, banding, aliasing, broken masks, text overflow, or unwanted blank frames.
- No unlicensed fonts, logos, trademarks, copyrighted characters, or unlicensed third-party assets.
- Distinctive visual design rather than a generic template with only colors changed.

## Technical validation
Use ffprobe to verify:
- Container and video codec.
- Width and height (expected 3840x2160 when 4K is requested).
- Frame rate (expected 30 fps when requested).
- Duration and frame count.
- Audio stream presence/absence matches the brief.
- File is non-empty and decodable.

Use FFmpeg to extract a contact sheet or representative stills for review. Check actual rendered frames, not only source code.

## Decision
Return PASS only if visual and technical checks pass. Otherwise return FAIL with exact timestamps/frames and actionable fixes.
Never claim a render was visually inspected unless the rendered file or frames were actually available and inspected.
