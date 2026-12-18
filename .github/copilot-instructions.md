# Repository instructions

This repository produces original commercial motion graphics with Remotion.

## User and budget constraints
- Use free and open-source tooling only unless the user explicitly changes this rule.
- Never add paid APIs, paid plugins, paid rendering services, or subscription dependencies.
- Disclose free-tier limits; do not claim unlimited free cloud rendering or AI agents.
- The user wants motion graphics, not photorealistic live-action footage.
- Preserve existing working files and avoid broad rewrites.

## Production standards
- Target 3840x2160, 30 fps unless a brief says otherwise.
- Use deterministic, frame-driven Remotion animation. No CSS animation/transition for rendered motion.
- Create original, commercially useful motion graphics with deliberate composition and full-timeline choreography.
- Avoid generic gradients, random particle clutter, cheap glow, and repetitive movement.
- No external assets, fonts, APIs, or CDNs unless their licensing and offline availability are verified.
- Verify package compatibility with the installed Remotion version before adding dependencies.

## Quality gate
- A successful TypeScript build is not proof of video quality.
- Render a low-cost test first where possible.
- Inspect actual frames and verify the final MP4 with FFprobe.
- Never claim a render was completed, tested, or visually approved without evidence.
- Keep the output deliverable focused on the finished video; QA can remain internal.

## Change management
- Change only files necessary for the requested task.
- Do not replace the current renderer or the user's current composition without permission.
- Avoid committing generated MP4s or large binary assets to the repository.
