import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

export const AnimatedSuccessCheckmarkV01: React.FC = () => {
  const frame = useCurrentFrame();

  // Five-second loop at 30 fps. The final frames return cleanly to the green plate.
  const reveal = interpolate(frame, [8, 34], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const checkReveal = interpolate(frame, [25, 48], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const pop = interpolate(frame, [28, 39, 48, 58], [0.72, 1.12, 1, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const holdOpacity = interpolate(frame, [0, 8, 132, 149], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const ringLength = 2 * Math.PI * 142;

  return (
    <AbsoluteFill style={{backgroundColor: "#00FF00", justifyContent: "center", alignItems: "center"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" role="img" aria-label="Animated success checkmark">
        <g opacity={holdOpacity} transform={`translate(960 540) scale(${pop})`}>
          <circle
            cx="0"
            cy="0"
            r="142"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray={ringLength}
            strokeDashoffset={ringLength * (1 - reveal)}
            transform="rotate(-90)"
          />
          <path
            d="M -66 2 L -18 51 L 79 -55"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="25"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="230"
            strokeDashoffset={230 * (1 - checkReveal)}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
