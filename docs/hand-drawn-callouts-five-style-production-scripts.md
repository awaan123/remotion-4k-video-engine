# Hand-Drawn Callouts & Doodle Accents — Five Production Scripts

**Collection:** Hand-Drawn Motion Overlays 01  
**Master:** 3840 × 2160, 30 fps, 300 frames, 10 seconds  
**Background:** true transparent alpha; no matte, checkerboard, black fill, or green fill  
**Audio:** none  
**Implementation:** Remotion, React, SVG and CSS only  
**Delivery:** ProRes 4444 MOV (recommended) or VP9 WebM with alpha  
**Restrictions:** no external assets, fonts, APIs, paid packages, logos, watermarks, text, letters, or numerals drawn into the overlays.

## Shared production rules

- All geometry uses the 3840 × 2160 composition coordinate system.
- Every visible mark is vector-based and rendered at final resolution.
- Animation is deterministic and frame-derived. Do not use random runtime values, wall-clock time, network resources, or browser-dependent randomness.
- Keep all pixels outside the artwork fully transparent.
- Use rounded caps and joins for hand-drawn strokes. Layer broad translucent bodies with finer highlight or grain strokes to create depth without heavy blur filters.
- These are five different silhouettes, palettes, motion patterns, and editing roles—not simple recolours of one another.
- Transparent tails are intentional editing handles. The final frames must be clear so the clip can be placed over footage without a visible end card.

---

## Style 1 — Red Marker Highlight Circle / Ellipse

**Composition ID:** RedMarkerCircle  
**File:** src/projects/red-marker-circle/composition.tsx  
**Use:** Circle a region of a screenshot, chart, product detail, document, or on-screen subject. It should feel manually marked rather than geometrically perfect.

### Art direction
- Primary ink: deep crimson #E63946.
- Main visible core: approximately 11–12 px; broad low-opacity under-stroke adds marker body.
- Secondary overrun: 7–8 px, offset from the first loop to create a double-pass gesture.
- Center: (1920, 1080); approximate radii: 452 × 280 px.
- Stroke ends: round; no fill, shadow, or background.
- Organic contour: low-amplitude three- and seven-frequency deviations with a stepped 12 fps hand tremor. Keep the oval readable and stable.

### Timeline
| Frames | Action |
|---|---|
| 000–014 | Fully transparent. |
| 015–060 | Main ellipse traces clockwise with quadratic ease-out. |
| 045–080 | Offset secondary pass draws in, overlapping the start slightly. |
| 080–249 | Hold with subtle 12 fps vertex tremor, approximately ±3.5 px. The ellipse center stays fixed. |
| 250–284 | Reverse reveal removes both strokes cleanly. |
| 285–299 | Fully transparent reset buffer. |

### Motion specification
Use 144 deterministic samples around the ellipse. Apply a restrained organic contour offset and frame-stepped vertex displacement. Use normalized path length so the reveal does not depend on browser-computed path measurements. The secondary pass is slightly smaller and phase-shifted; it must not read as a perfectly concentric double ring. Do not wobble or scale the whole ellipse.

### QA
Inspect the stroke at 100% and 200%. The two passes must not create a uniform double border. Keep the complete ellipse inside the frame with generous margins. Frames 0, 285, and 299 must be completely transparent.

---

## Style 2 — White Chalk Curved Directional Arrow

**Composition ID:** WhiteChalkArrow  
**File:** src/projects/white-chalk-arrow/composition.tsx  
**Use:** Direct attention along a curved route toward a subject in explainers, sports breakdowns, tutorials, and product demonstrations.

### Art direction
- Chalk white: #FFFFFF.
- Main stem: 13–14 px core with a broader low-opacity chalk body and a fine broken highlight.
- Quadratic curve: start (800, 1500), control (1600, 600), end (2400, 700).
- Arrowhead: two hand-sketched wings, approximately 10 px, slightly asymmetric.
- No fill, background, or black outline.

### Timeline
| Frames | Action |
|---|---|
| 000–009 | Fully transparent. |
| 010–050 | Curved stem draws from tail to tip with cubic ease-out. |
| 045–065 | Arrowhead wings spring into place and settle quickly. |
| 065–244 | Hold with restrained 12 fps chalk-edge displacement, approximately ±2 px. |
| 245–279 | Stem reveal contracts/fades away; arrowhead fades with it. |
| 280–299 | Fully transparent. |

### Motion specification
Use a quadratic Bézier stem and retain a stable endpoint so the arrowhead stays registered to the curve. Use a spring with damping 10 and stiffness 180. Clamp the settled scale to avoid excessive overshoot. Build chalk character with layered strokes at different widths and opacities, not a heavy blur or noisy filter. Do not use a filled triangular glyph.

### QA
The arrowhead must meet the stem without a visible gap. It must not appear before the stem approaches its endpoint. The exit must reach zero opacity before the transparent hold.

---

## Style 3 — Felt-Tip Marker Underline & Highlight Strokes

**Composition ID:** FeltMarkerUnderline  
**File:** src/projects/felt-marker-underline/composition.tsx  
**Use:** Highlight lower-third copy, a chart value, product feature, or important footage region without drawing text itself.

### Art direction
- Primary ink: warm electric yellow #FFD166; fine inner glint: #FFF1C2.
- Position: x=1000 to x=2840, around y=1110–1160.
- Three layered micro-paths: soft broad base, mid-width felt-tip body, and fine highlight.
- Main visible width: approximately 20–24 px with a lower-opacity 29 px body.
- Rounded caps; no fill or background.

### Timeline
| Frames | Action |
|---|---|
| 000–019 | Fully transparent. |
| 020–045 | First upper stroke sweeps left-to-right with smooth cubic Bézier easing. |
| 030–055 | Second lower stroke follows, staggered by 10 frames. |
| 055–239 | Hold with subtle stepped 10 fps hand movement; no distracting lateral drift. |
| 240–269 | Left-to-right wipe removes the strokes. |
| 270–299 | Fully transparent. |

### Motion specification
Generate 41 deterministic control samples per stroke. Each point has a fixed organic contour plus a low-amplitude frame-stepped perturbation. Keep the three paths close enough to read as one marker gesture, but not so close that they become a solid rectangle. Use normalized dash reveal for drawing and a clipping wipe for exit. The baseline remains stable; jitter affects the edge, not the underline's overall position.

### QA
The first and second strokes must be visibly staggered. Avoid a hard rectangular edge at the wipe boundary. Inspect over bright and dark footage; yellow is the default high-visibility version.

---

## Style 4 — Curved Pointer Arrow Overlay

**Composition ID:** CurvedPointerArrow  
**File:** src/projects/curved-pointer-arrow/composition.tsx  
**Use:** Bold pointer curving down toward a subject in reaction edits, gameplay commentary, product callouts, and ecommerce demonstrations.

### Art direction
- Core: signal yellow #FFCC00; outer keyline: near-black #1A1A1A; fine warm highlight: #FFF0A6.
- Main path: circular arc, approximately 500 px radius, ending near (1920, 1400).
- Outer keyline: 30–32 px; yellow core: 18–20 px.
- Arrowhead: open two-wing chevron, not a filled triangle.
- Rounded joins and caps. Keep the dark outline tight and even.

### Timeline
| Frames | Action |
|---|---|
| 000–014 | Fully transparent. |
| 015–055 | Curved arc draws clockwise from upper-left toward lower-center. |
| 050–070 | Arrowhead pops from zero to a restrained 1.2× overshoot and settles. |
| 070–234 | Hold with subtle 12 fps positional wiggle, maximum ±5 px. |
| 235–269 | Complete arrow assembly shrinks toward its registration point while rotating +15 degrees. |
| 270–299 | Fully transparent. |

### Motion specification
Draw the outer keyline first, then yellow core, then fine highlight. All three layers use the same path to remain registered. Keep the head anchored at the arc endpoint. Use spring damping 8 and stiffness 170 for a quick controlled pop. During exit, scale and rotate the complete assembly around its visual center; do not animate individual strokes independently.

### QA
The dark border must remain visible but not overpower the yellow body. The arrowhead must point down along the endpoint tangent. Keep the full assembly inside the safe frame area.

---

## Style 5 — Doodle Sparkle Accents & Star Bursts

**Composition ID:** DoodleSparkles  
**File:** src/projects/doodle-sparkles/composition.tsx  
**Use:** Compact celebratory accent for transitions, product reveals, emphasis moments, and playful scene changes. This is an accent cluster, not a full-screen particle explosion.

### Art direction
- Palette: white #FFFFFF, neon cyan #00F0FF, soft magenta #FF007F.
- One central four-point star: 160 px outer radius.
- Four satellite stars: 64–88 px outer radius on diagonal rays.
- Add a few small dots and short cross-shaped glints, subordinate to the five main stars.
- No text, logo, background, or particle haze.

### Timeline
| Frames | Action |
|---|---|
| 000–009 | Fully transparent. |
| 010–030 | Central star scales 0 → 1.3 → 1.0 with soft back-easing; curved diamond accent appears. |
| 020–045 | Four satellites pop outward on diagonal rays with staggered delays. |
| 045–219 | Idle pulse with frame-stepped rotation within ±6 degrees. |
| 220–249 | Stars, dots, and glints contract/fade to zero opacity. |
| 250–299 | Fully transparent. |

### Motion specification
Build each star from eight alternating outer/inner vertices, with inner radius equal to 20% of outer radius. Satellite positions use radial trigonometry from the common center (1920, 1080). Use staggered spring-like back-easing for satellite entry; avoid identical timing and size. Pulse scale remains subtle (about ±3.5%); rotation stays within ±6 degrees. Negative space around the cluster is intentional.

### QA
Confirm exactly five primary stars: one center and four satellites. Satellites must not collide with the central star after the burst settles. Keep the visual center stable and the final 50 frames fully transparent.

---

## GitHub Actions rendering

Open Actions → Render 4K Asset Batch → Run workflow.

1. Enter one or more exact composition IDs (up to 10).
2. Choose an output format:
   - prores-4444-alpha — recommended master for Premiere Pro, After Effects, and DaVinci Resolve.
   - webm-vp9-alpha — smaller transparent WebM for supported browser workflows.
   - h264-mp4 — opaque compatibility preview; alpha is not preserved.
3. Download each asset's workflow artifact after the job succeeds.

### Exact composition IDs
- RedMarkerCircle
- WhiteChalkArrow
- FeltMarkerUnderline
- CurvedPointerArrow
- DoodleSparkles

### Local render commands

ProRes 4444 alpha:
    npx remotion render src/index.ts RedMarkerCircle out/RedMarkerCircle.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png

WebM VP9 alpha:
    npx remotion render src/index.ts RedMarkerCircle out/RedMarkerCircle.webm --codec=vp9 --pixel-format=yuva420p --image-format=png

Opaque H.264 preview:
    npx remotion render src/index.ts RedMarkerCircle out/RedMarkerCircle.mp4 --codec=h264 --pixel-format=yuv420p --crf=18

### Final transparency and stock QA
- Use ffprobe to confirm codec, dimensions, frame rate, and alpha-capable pixel format.
- ProRes alpha should report yuva444p10le; WebM alpha should report yuva420p.
- Composite the MOV/WebM over checkerboard and real footage in an editor. A black preview background alone does not prove alpha is missing.
- Inspect the opening, drawing, hold, exit, and final transparent buffer.
- Confirm no accidental background, clipping, aliasing, path gaps, unexpected flicker, or unintended text.
- A successful encode and alpha pixel-format check do not replace visual inspection. Marketplace acceptance is never guaranteed.
