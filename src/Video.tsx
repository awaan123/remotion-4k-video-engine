import React from "react";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";

/**
 * PER-VIDEO FILE
 * Animated abstract gradient background for commercial footage backdrops.
 * Seamless 5-second loop; no text, logos, objects, or external assets.
 * Keep the exported component name "Video".
 */
export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = (frame / durationInFrames) * Math.PI * 2;

  const drift = (phase: number, radius: number) => ({
    x: Math.cos(t + phase) * radius,
    y: Math.sin(t + phase) * radius * 0.62,
  });

  const a = drift(0.2, 330);
  const b = drift(2.1, 390);
  const c = drift(4.0, 300);
  const d = drift(5.2, 360);
  const e = drift(3.0, 250);

  const blob = (
    color: string,
    x: number,
    y: number,
    size: number,
    opacity: number,
    blur: number,
  ): React.CSSProperties => ({
    position: "absolute",
    width: size,
    height: size,
    left: "50%",
    top: "50%",
    borderRadius: "50%",
    background: `radial-gradient(circle, ${color} 0%, ${color} 38%, transparent 72%)`,
    opacity,
    filter: `blur(${blur}px)`,
    transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
    willChange: "transform",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#11152B",
        overflow: "hidden",
        isolation: "isolate",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, #30345B 0%, #1B2140 48%, #10152B 100%)",
        }}
      />

      <div style={blob("#F04F9B", a.x - 480, a.y - 180, 1500, 0.78, 150)} />
      <div style={blob("#526BFF", b.x + 520, b.y - 280, 1700, 0.88, 170)} />
      <div style={blob("#18C9C2", c.x - 420, c.y + 400, 1450, 0.72, 155)} />
      <div style={blob("#FF9A55", d.x + 480, d.y + 340, 1350, 0.72, 155)} />
      <div style={blob("#9B65F5", e.x, e.y - 420, 1250, 0.62, 160)} />

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, transparent 12%, rgba(12,16,36,0.10) 58%, rgba(8,12,28,0.30) 100%)",
          mixBlendMode: "multiply",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.035), transparent 42%, rgba(255,255,255,0.025))",
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};
