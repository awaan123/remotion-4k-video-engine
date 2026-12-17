import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

/**
 * Original abstract motion background inspired by the supplied visual reference.
 * 20 seconds, 30 fps, 4K. No text, logos, footage, or external assets.
 * Bright scarlet/coral diagonal light ribbons gradually sweep away to reveal
 * a deep midnight-navy field.
 */
export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / 599;
  const reveal = interpolate(progress, [0, 0.28, 0.72, 1], [0, 0.08, 0.82, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const streakOpacity = interpolate(progress, [0, 0.42, 0.78, 1], [1, 0.96, 0.32, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweepX = interpolate(progress, [0, 1], [0, 460]);
  const sweepY = interpolate(progress, [0, 1], [0, -1180]);

  const ribbon = (
    left: number,
    top: number,
    width: number,
    height: number,
    color: string,
    opacity: number,
    blur: number,
    shift: number,
  ): React.CSSProperties => ({
    position: "absolute",
    left,
    top,
    width,
    height,
    borderRadius: "50%",
    background: `linear-gradient(180deg, transparent 0%, ${color} 24%, ${color} 54%, transparent 100%)`,
    opacity,
    filter: `blur(${blur}px)`,
    transform: `rotate(-29deg) translateX(${sweepX * shift}px) translateY(${sweepY * shift}px)`,
    transformOrigin: "center",
    willChange: "transform, opacity",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#111936", overflow: "hidden"}}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(118deg, #141B3A 0%, #111936 52%, #101832 100%)",
        }}
      />

      <AbsoluteFill
        style={{
          opacity: 1 - reveal * 0.92,
          background:
            "radial-gradient(ellipse at 18% 16%, rgba(255,32,28,0.42), transparent 54%), radial-gradient(ellipse at 68% 28%, rgba(255,54,24,0.24), transparent 50%)",
        }}
      />

      <AbsoluteFill style={{opacity: streakOpacity}}>
        {ribbon(-1050, -1260, 5200, 620, "#A90D28", 0.86, 115, 0.82) && (
          <div style={ribbon(-1050, -1260, 5200, 620, "#A90D28", 0.86, 115, 0.82)} />
        )}
        <div style={ribbon(-980, -920, 5100, 760, "#F01D18", 0.94, 105, 0.94)} />
        <div style={ribbon(-1180, -570, 5200, 720, "#FF321B", 0.96, 92, 1.04)} />
        <div style={ribbon(-980, -220, 4900, 650, "#E51620", 0.88, 105, 1.12)} />
        <div style={ribbon(-1260, 130, 5100, 650, "#FF3B1D", 0.86, 125, 1.18)} />
        <div style={ribbon(-950, 500, 4800, 560, "#B40E2D", 0.78, 135, 1.25)} />

        <div
          style={{
            position: "absolute",
            inset: -500,
            background:
              "repeating-linear-gradient(151deg, transparent 0px, transparent 170px, rgba(255,77,38,0.20) 220px, rgba(255,77,38,0.05) 285px, transparent 360px)",
            filter: "blur(38px)",
            transform: `translate(${sweepX * 0.7}px, ${sweepY * 0.7}px)`,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          opacity: reveal,
          background:
            "linear-gradient(180deg, rgba(17,25,54,0.04) 0%, rgba(17,25,54,0.52) 45%, #111936 78%)",
        }}
      />

      <AbsoluteFill
        style={{
          opacity: interpolate(progress, [0, 0.65, 1], [0.12, 0.24, 0.05]),
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 25%, rgba(3,8,25,0.48) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
