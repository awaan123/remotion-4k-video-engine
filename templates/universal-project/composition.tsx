import React from "react";
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from "remotion";

/**
 * Copy this file to:
 * src/projects/<project-name>/composition.tsx
 *
 * Replace the demo animation with your approved motion-graphics script.
 * Keep animation deterministic and derive all motion from useCurrentFrame().
 */
export const config = {
  id: "ReplaceWithUniqueId",
  durationInFrames: 300,
  fps: 30,
  width: 3840,
  height: 2160,
  defaultProps: {},
};

const TemplateProject: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#101820",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 260 + progress * 240,
          height: 260 + progress * 240,
          borderRadius: "50%",
          border: "10px solid #FFFFFF",
          opacity: 0.35 + progress * 0.65,
          transform: `rotate(${frame * 0.5}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

export default TemplateProject;
