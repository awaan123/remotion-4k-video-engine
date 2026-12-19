# UI Overlay Collection 01 — Animated Arrows & Callouts

**Format:** 3840×2160, 30 fps, 10 seconds, transparent background.
**Delivery:** Apple ProRes 4444 MOV with a real alpha channel.
**Implementation:** Remotion + React + inline SVG/CSS. No external images, fonts, APIs, or paid dependencies.

## Included compositions

1. CurvedArrowAlphaV01 — sweeping curved pointer
2. StraightArrowAlphaV01 — clean directional arrow
3. DoubleArrowAlphaV01 — opposing comparison arrows
4. CircleTraceAlphaV01 — hand-drawn oval highlight
5. BoxTraceAlphaV01 — rounded rectangle reveal
6. CornerFocusAlphaV01 — four-corner focus frame
7. LeaderCalloutAlphaV01 — pointer leader with blank label panel
8. NumberPinAlphaV01 — numbered annotation marker
9. MagnifierAlphaV01 — magnification ring and handle
10. TargetPulseAlphaV01 — pulsing target indicator
11. UnderlineSweepAlphaV01 — animated emphasis underline
12. DashedConnectorAlphaV01 — dotted curved connector
13. StepSequenceAlphaV01 — three-stage numbered sequence
14. CheckPointerAlphaV01 — checkmark confirmation callout
15. CrosshairAlphaV01 — rotating technical crosshair
16. RoundedHighlightAlphaV01 — capsule-shaped highlight
17. ChevronArrowAlphaV01 — multi-chevron directional indicator
18. MeasureBracketAlphaV01 — measurement bracket graphic
19. FocusRingAlphaV01 — segmented circular focus ring
20. AnnotationPinAlphaV01 — location-style annotation pin

## Render

Run **Actions → Render Transparent UI Overlay → Run workflow**, select one composition, then download the generated artifact.

The workflow renders a single asset per run to keep free CI storage and execution usage controlled. It verifies that FFmpeg reports a ProRes stream with an alpha-capable `yuva*` pixel format before uploading.

## Transparency QA

Import the MOV into an editor above footage or a checkerboard background. Do not judge transparency from a black preview player. The workflow also checks the encoded pixel format, but a manual compositing check remains part of final QA.

## Important stock submission note

These are original generic graphics with no platform logos or brand marks. Before stock submission, inspect the actual render for visual defects and compare against existing submissions. Do not submit near-identical recolours or tiny timing variations as separate assets.
