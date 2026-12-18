import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const ease = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});

const ARROW_PATH = "M 430 730 C 650 760 760 610 850 470 C 950 315 1110 270 1270 330 C 1370 368 1440 330 1510 245";

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = ease(frame, 18, 142);
  const head = ease(frame, 126, 158);
  const settle = ease(frame, 158, 184);
  const exit = interpolate(frame, [266, 299], [1, 0], clamp);
  const intro = ease(frame, 0, 18);
  const pulse = 0.5 + 0.5 * Math.sin((frame - 180) * Math.PI / 22);
  const tailScale = interpolate(frame, [0, 18, 28], [0.15, 1.22, 1], {...clamp, easing: Easing.out(Easing.back(1.8))});
  const arrowScale = interpolate(frame, [126, 158, 180], [0.72, 1.08, 1], {...clamp, easing: Easing.out(Easing.back(1.35))});
  const pathLength = 1;
  const visible = Math.max(0, Math.min(1, Math.min(intro, exit)));
  const headOpacity = Math.max(0, Math.min(1, head, exit));

  return (
    <AbsoluteFill style={{backgroundColor: "#00FF00", overflow: "hidden"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet"
        style={{position: "absolute", inset: 0}}>
        <defs>
          <linearGradient id="arrowMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="48%" stopColor="#DDF8FF"/>
            <stop offset="100%" stopColor="#73DFFF"/>
          </linearGradient>
          <filter id="arrowGlow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <g opacity={visible}>
          {/* restrained outer accent keeps the silhouette legible after keying */}
          <path d={ARROW_PATH} fill="none" stroke="#075B75" strokeWidth="30"
            strokeLinecap="round" strokeLinejoin="round" opacity="0.72"
            pathLength={pathLength} strokeDasharray={pathLength}
            strokeDashoffset={1 - draw}/>
          <path d={ARROW_PATH} fill="none" stroke="url(#arrowMetal)" strokeWidth="19"
            strokeLinecap="round" strokeLinejoin="round" filter="url(#arrowGlow)"
            pathLength={pathLength} strokeDasharray={pathLength}
            strokeDashoffset={1 - draw}/>
          <path d={ARROW_PATH} fill="none" stroke="#FFFFFF" strokeWidth="3.5"
            strokeLinecap="round" strokeLinejoin="round" opacity="0.9"
            pathLength={pathLength} strokeDasharray={pathLength}
            strokeDashoffset={1 - draw}/>

          {/* endpoint marker */}
          <g transform="translate(430 730) scale(1)" opacity={draw}>
            <circle r={24 * tailScale} fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.9"/>
            <circle r={8 * tailScale} fill="#FFFFFF"/>
            <circle r={37 * tailScale} fill="none" stroke="#B9F3FF" strokeWidth="2" opacity={0.65 * (1 - ease(frame, 22, 55))}/>
          </g>

          {/* custom arrowhead, revealed after the curved shaft is drawn */}
          <g transform={`translate(1510 245) rotate(-48) scale(${arrowScale})`} opacity={headOpacity}>
            <path d="M -92 -76 L 0 0 L -92 76" fill="none" stroke="#075B75"
              strokeWidth="34" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M -92 -76 L 0 0 L -92 76" fill="none" stroke="url(#arrowMetal)"
              strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" filter="url(#arrowGlow)"/>
            <path d="M -88 -75 L -3 0 L -88 75" fill="none" stroke="#FFFFFF"
              strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
          </g>

          {/* brief endpoint confirmation pulse, deliberately subtle */}
          <circle cx="1510" cy="245" r={18 + pulse * 8} fill="none"
            stroke="#FFFFFF" strokeWidth="2.5" opacity={0.5 * settle * (1 - ease(frame, 230, 260))}/>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
