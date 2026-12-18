import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const revealEase = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

// Original, intentionally imperfect editorial oval. The small changes in curvature
// keep it from reading as a mechanically perfect UI ring.
const RING =
  "M 1202 354 C 1266 391 1301 449 1307 511 C 1315 592 1261 674 1178 716 C 1093 761 971 779 858 760 C 744 741 650 697 611 627 C 571 555 589 466 646 405 C 710 336 829 302 941 304 C 1045 306 1134 326 1202 354 Z";

const ACCENT =
  "M 1159 328 C 1181 335 1200 345 1218 357";

export const CircleHighlightV01: React.FC = () => {
  const frame = useCurrentFrame();

  const intro = revealEase(frame, 0, 10);
  const draw = revealEase(frame, 12, 112);
  const accentDraw = revealEase(frame, 99, 123);
  const resolve = revealEase(frame, 112, 137);
  const fade = interpolate(frame, [220, 239], [1, 0], clamp);
  const overallOpacity = intro * fade;

  const tipProgress = draw;
  const tipScale = interpolate(frame, [10, 20, 32, 112], [0, 1.18, 1, 0.72], {
    ...clamp,
    easing: Easing.out(Easing.back(1.1)),
  });
  const settlePulse = 0.5 + 0.5 * Math.sin((frame - 140) * Math.PI / 24);
  const ringDash = `${Math.max(0.0001, draw)} 1`;
  const accentDash = `${Math.max(0.0001, accentDraw)} 1`;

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
          <linearGradient id="markerWhite" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="100%" stopColor="#EAF8FF"/>
          </linearGradient>
        </defs>

        <g opacity={overallOpacity}>
          {/* A dark keyline preserves edge definition when keyed over bright footage. */}
          <path d={RING} fill="none" stroke="#073E50" strokeWidth="27"
            strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={ringDash} strokeDashoffset={0}/>
          {/* Broad marker body with a restrained satin-white center. */}
          <path d={RING} fill="none" stroke="url(#markerWhite)" strokeWidth="18"
            strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={ringDash} strokeDashoffset={0}/>
          <path d={RING} fill="none" stroke="#FFFFFF" strokeWidth="3"
            strokeLinecap="round" strokeLinejoin="round" opacity={0.9}
            pathLength={1} strokeDasharray={ringDash} strokeDashoffset={0}/>

          {/* A short, finer finishing flick makes this an editorial highlight, not a UI ring. */}
          <path d={ACCENT} fill="none" stroke="#BDEEFF" strokeWidth="8"
            strokeLinecap="round" opacity={0.92}
            pathLength={1} strokeDasharray={accentDash} strokeDashoffset={0}/>

          {/* Moving nib marks the live end of the drawing stroke, then settles away. */}
          <g opacity={draw * (1 - revealEase(frame, 108, 130))}
            transform={`translate(1202 354) scale(${tipScale})`}>
            <circle r="10" fill="#FFFFFF"/>
            <circle r="17" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.75"/>
          </g>

          {/* Quiet completion pulse: brief and contained inside the highlighted area. */}
          <ellipse cx="960" cy="540" rx={292 + settlePulse * 5}
            ry={226 + settlePulse * 4} fill="none" stroke="#FFFFFF"
            strokeWidth="2" opacity={0.2 * resolve * (1 - revealEase(frame, 185, 210))}/>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
