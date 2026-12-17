import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

/**
 * PER-VIDEO FILE
 * Replace this file with the complete Remotion composition for each new idea.
 * Keep the exported component name "Video".
 * The permanent engine fixes output at 3840x2160, 30 fps.
 */
export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / 149;
  const titleOpacity = interpolate(frame, [8, 28, 112, 140], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [8, 34], [70, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbX = interpolate(frame, [0, 149], [-260, 420]);
  const orbRotate = interpolate(frame, [0, 149], [0, 210]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070B18",
        color: "#F5F7FF",
        fontFamily: "Arial, Helvetica, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, #172B54 0%, #0B142B 44%, #070B18 78%)",
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.2,
          backgroundImage:
            "linear-gradient(rgba(130,170,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(130,170,255,.18) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          transform: `perspective(900px) rotateX(58deg) scale(1.8) translateY(18%) translateX(${progress * -90}px)`,
          transformOrigin: "center bottom",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          borderRadius: "50%",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) translateX(${orbX}px) rotate(${orbRotate}deg)`,
          border: "2px solid rgba(94,160,255,.22)",
          boxShadow: "0 0 120px rgba(50,120,255,.13), inset 0 0 100px rgba(50,120,255,.08)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) translateX(${orbX * -0.42}px)`,
          background: "radial-gradient(circle at 35% 30%, rgba(76,150,255,.24), rgba(31,73,150,.04) 62%, transparent 72%)",
          filter: "blur(12px)",
        }}
      />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 30,
            letterSpacing: 15,
            fontWeight: 700,
            color: "#8EBBFF",
            marginBottom: 38,
          }}
        >
          REMOTION CLOUD ENGINE
        </div>
        <div
          style={{
            fontSize: 150,
            lineHeight: 1.04,
            letterSpacing: -5,
            fontWeight: 800,
            textShadow: "0 10px 70px rgba(55,130,255,.28)",
          }}
        >
          4K RENDER TEST
        </div>
        <div
          style={{
            marginTop: 38,
            fontSize: 34,
            letterSpacing: 5,
            color: "rgba(225,235,255,.68)",
          }}
        >
          3840 × 2160  ·  30 FPS  ·  H.264
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          bottom: 90,
          height: 2,
          background: "rgba(160,190,255,.18)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: "linear-gradient(90deg, #4B8DFF, #8DD9FF)",
            boxShadow: "0 0 18px rgba(90,160,255,.8)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
