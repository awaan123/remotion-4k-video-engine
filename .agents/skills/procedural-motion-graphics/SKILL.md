---
name: procedural-motion-graphics
description: Build advanced original motion graphics with Remotion, React, SVG, Canvas, CSS, WebGL and optional Three.js. Use when implementing complex animation and effects.
---

# Procedural Motion Graphics

## Core Remotion rules
- Drive every animated property from Remotion frame time using useCurrentFrame(), useVideoConfig(), interpolate(), and spring().
- Do not use browser CSS animation or CSS transitions for rendered motion.
- Derive seconds-to-frames from the composition fps.
- Keep frame-dependent hooks in the smallest components possible.
- Use deterministic seeds for procedural randomness; never call Math.random() per frame.
- Avoid external network assets, remote fonts, CDNs, and runtime APIs in stock deliverables.

## Visual construction
- Prefer SVG for crisp vector paths, gradients, masks, filters, and geometry.
- Prefer Canvas for high-count 2D particles and procedural raster effects when performance is measured.
- Use WebGL/GLSL only when the effect genuinely benefits from GPU shaders; provide a fallback where practical.
- Use Three.js / React Three Fiber for true 3D geometry, camera, lights, materials and depth. Avoid adding 3D dependencies to simple 2D work.
- Layer foreground, midground and background with controlled parallax and consistent lighting.
- Use easing curves and spring dynamics intentionally; avoid constant-speed or repetitive oscillation unless the design calls for it.
- Apply motion blur, glow, distortion, grain and chromatic effects sparingly and only when they improve the design.

## Performance
- Profile representative frames before scaling complexity.
- Keep SVG filter regions bounded and avoid huge blur kernels.
- Avoid excessive DOM nodes and thousands of independently animated React elements.
- For particle systems, use deterministic data arrays and Canvas/WebGL rather than one DOM node per particle.
- Render a low-resolution/short test before a full 4K render.

## Looping
- A seamless loop must match the first and last frame in all visible properties.
- Prefer periodic functions with exact integer cycles over approximate easing loops.
- Check frame 0 and the final frame side by side.

## Code quality
- Use TypeScript types, meaningful component names, reusable components, and composition-level constants.
- No hidden time dependencies, network calls, random nondeterminism, or unsupported browser APIs.
