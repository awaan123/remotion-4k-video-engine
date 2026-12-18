import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const ease = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

// One continuous centerline, authored from the tail toward the arrow tip.
const SHAFT =
  "M 365 770 C 560 820 700 720 805 555 C 910 390 1035 325 1165 342 C 1255 354 1320 315 1406 282";

export const Video: React.FC = () => {
  const frame = useCurrentFrame();

  // A clear, readable build: anchor -> shaft -> integrated arrowhead -> settle.
  const intro = ease(frame, 0, 12);
  const draw = ease(frame, 12, 126);
  const headIn = ease(frame, 112, 143);
  const settle = ease(frame, 143, 166);
  const outro = interpolate(frame, [276, 299], [1, 0], clamp);
  const opacity = intro * outro;
  const pulse = 0.5 + 0.5 * Math.sin((frame - 166) * Math.PI / 30);
  const headScale = interpolate(frame, [112, 145, 166], [0.78, 1.045, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.12)),
  });
  const anchorScale = interpolate(frame, [0, 17, 30], [0.65, 1.08, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.15)),
  });

  // Explicit dash segment length reveals from the path's first point to its last.
  const revealDash = `${Math.max(0.0001, draw)} 1`;

  return (
    <AbsoluteFill style={{backgroundColor: "#00FF00", overflow: "hidden"}}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid meet"
        style={{position: "absolute", inset: 0}}
      >
        <defs>
          <linearGradient id="shaftBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="48%" stopColor="#F8FDFF"/>
            <stop offset="100%" stopColor="#B8EFFF"/>
          </linearGradient>
          <linearGradient id="shaftRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4FFFF"/>
            <stop offset="100%" stopColor="#36BFEA"/>
          </linearGradient>
          <linearGradient id="headFace" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="100%" stopColor="#BDEEFF"/>
          </linearGradient>
        </defs>

        <g opacity={opacity}>
          {/* Layered, crisp shaft: dark keyline, luminous rim, satin face, fine highlight. */}
          <path d={SHAFT} fill="none" stroke="#064B61" strokeWidth="34"
            strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={revealDash} strokeDashoffset={0}/>
          <path d={SHAFT} fill="none" stroke="url(#shaftRim)" strokeWidth="27"
            strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={revealDash} strokeDashoffset={0}/>
          <path d={SHAFT} fill="none" stroke="url(#shaftBody)" strokeWidth="20"
            strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={revealDash} strokeDashoffset={0}/>
          <path d={SHAFT} fill="none" stroke="#FFFFFF" strokeWidth="2.5"
            strokeLinecap="round" opacity={0.92}
            pathLength={1} strokeDasharray={revealDash} strokeDashoffset={0}/>

          {/* Tail anchor gives the overlay a deliberate visual starting point. */}
          <g transform={`translate(365 770) scale(${anchorScale})`} opacity={intro}>
            <circle r="24" fill="none" stroke="#064B61" strokeWidth="8"/>
            <circle r="19" fill="none" stroke="#FFFFFF" strokeWidth="3"/>
            <circle r="7" fill="#FFFFFF"/>
            <circle r={34 + pulse * 7} fill="none" stroke="#DDF8FF"
              strokeWidth="2.5" opacity={0.62 * (1 - ease(frame, 34, 65))}/>
          </g>

          {/* Arrowhead points along the final tangent of the curved shaft (-18 degrees). */}
          <g
            transform={`translate(1520 245) rotate(-18) scale(${headScale})`}
            opacity={headIn}
          >
            <path d="M 0 0 L -128 -69 L -99 0 L -128 69 Z"
              fill="#064B61" stroke="#064B61" strokeWidth="12"
              strokeLinejoin="round"/>
            <path d="M -3 0 L -119 -61 L -92 0 L -119 61 Z"
              fill="url(#headFace)" stroke="url(#shaftRim)" strokeWidth="4.5"
              strokeLinejoin="round"/>
            <path d="M -103 -46 L -34 0 L -103 46"
              fill="none" stroke="#FFFFFF" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" opacity="0.95"/>
          </g>

          {/* Small terminal glint resolves the motion without a heavy glow effect. */}
          <g opacity={settle * (1 - ease(frame, 236, 260))}>
            <circle cx="1520" cy="245" r={18 + pulse * 5} fill="none"
              stroke="#FFFFFF" strokeWidth="2.5" opacity={0.55}/>
            <circle cx="1520" cy="245" r="4" fill="#FFFFFF"/>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
