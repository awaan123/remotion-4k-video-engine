# Universal Code-to-Video Engine

This repository supports two complementary workflows:

1. **Universal creative input:** a niche, storyboard, visual brief, or production script can be translated into a Remotion project.
2. **Universal supported code rendering:** independently authored React/Remotion compositions can be added as projects and discovered automatically.

"Universal" means visual projects that can be implemented in the Remotion/React rendering environment. It does not mean that arbitrary source code in every programming language can be executed as a video.

## Add a new project

Create a folder:

`src/projects/<project-name>/composition.tsx`

The file must:
- Default-export a React component.
- Named-export a `config` object.
- Use deterministic, frame-based animation.
- Avoid remote resources if the project must render reliably in GitHub Actions.
- Use a globally unique Remotion composition ID (letters, numbers, hyphens only).

Example:

```tsx
import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";

export const config = {
  id: "MyNewVisualProject",
  durationInFrames: 300,
  fps: 30,
  width: 3840,
  height: 2160,
  defaultProps: {},
};

const MyNewVisualProject: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#101820",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 180 + frame,
          height: 180 + frame,
          borderRadius: "50%",
          border: "8px solid #FFFFFF",
        }}
      />
    </AbsoluteFill>
  );
};

export default MyNewVisualProject;
```

The example is only a registration/structure demonstration. Replace it with the actual approved creative concept.

## Project configuration

Supported config fields:

| Field | Default | Purpose |
|---|---:|---|
| `id` | Required | Unique Remotion composition ID |
| `durationInFrames` | 300 | Composition duration |
| `fps` | 30 | Frame rate |
| `width` | 3840 | Output width |
| `height` | 2160 | Output height |
| `defaultProps` | Omitted | JSON-serializable component inputs |
| `calculateMetadata` | Omitted | Optional Remotion metadata calculation |

Projects may use SVG, CSS, Canvas, browser-native APIs supported by Remotion's rendering environment, and compatible React-based 3D/WebGL techniques. Add third-party packages only when their licensing, compatibility, installation, and rendering behaviour have been checked.

## Current architecture

- `src/Root.tsx`: existing compositions plus the new universal registry.
- `src/assets/GreenScreenAutoRegistry.tsx`: existing green-screen-only discovery; preserved.
- `src/projects/`: new universal project discovery location.
- `src/UniversalProjectRegistry.tsx`: validates and registers universal projects.
- `src/index.ts`: existing Remotion entry point; unchanged.
- `.github/workflows/render.yml`: existing batch renderer; unchanged in this phase.

## Rendering

The existing GitHub Actions workflow remains the supported batch-rendering route. It accepts registered composition IDs and currently limits each batch to 10 IDs. New projects become available to it automatically after they are registered and the workflow's composition validation succeeds.

## Important limits

- Every project must ultimately be a valid Remotion composition.
- A script or idea still needs to be implemented as React/Remotion code before it can render.
- Automatic discovery does not guarantee that code compiles or that a composition looks correct.
- Each new project should be previewed, rendered, and inspected before commercial submission.
- Avoid near-identical bulk variations; visual concepts should be meaningfully distinct.
- Do not add paid rendering infrastructure or external assets to the free/local workflow without explicit approval.
