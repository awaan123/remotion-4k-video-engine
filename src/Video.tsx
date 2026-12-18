import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const easeOut = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});

const SHAFT = "M 420 755 C 590 790 710 690 805 535 C 900 380 1030 315 1160 325 C 1280 334 1360 290 1455 260";

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = easeOut(frame, 12, 126);
  const headReveal = easeOut(frame, 118, 145);
  const settle = easeOut(frame, 145, 170);
  const exit = interpolate(frame, [270, 299], [1, 0], clamp);
  const pulse = 0.5 + 0.5 * Math.sin((frame - 170) * Math.PI / 24);
  const headScale = interpolate(frame, [118, 148, 170], [0.72, 1.08, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.25)),
  });
  const tailScale = interpolate(frame, [0, 16, 30], [0.2, 1.12, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.5)),
  });
  const opacity = Math.min(easeOut(frame, 0, 10), exit);

  return (
    <AbsoluteFill style={{backgroundColor: "#00FF00", overflow: "hidden"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet"
        style={{position: "absolute", inset: 0}}>
        <defs>
          <linearGradient id="arrowFace" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="52%" stopColor="#F4FCFF"/>
            <stop offset="100%" stopColor="#BCEEFF"/>
          </linearGradient>
          <linearGradient id="arrowEdge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8FFFF"/>
            <stop offset="100%" stopColor="#54CFF5"/>
          </linearGradient>
          <filter id="softEdge" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <g opacity={opacity}>
          {/* The shaft is drawn from its tail toward the arrowhead. */}
          <path d={SHAFT} fill="none" stroke="#07566C" strokeWidth="29"
            strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}/>
          <path d={SHAFT} fill="none" stroke="url(#arrowEdge)" strokeWidth="22"
            strokeLinecap="round" strokeLinejoin="round" filter="url(#softEdge)"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}/>
          <path d={SHAFT} fill="none" stroke="url(#arrowFace)" strokeWidth="15"
            strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}/>
          <path d={SHAFT} fill="none" stroke="#FFFFFF" strokeWidth="2.5"
            strokeLinecap="round" opacity={0.9}
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}/>

          {/* Endpoint marker at the beginning of the trajectory. */}
          <g transform={`translate(420 755) scale(${tailScale})`} opacity={draw}>
            <circle r="25" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.95"/>
            <circle r="8" fill="#FFFFFF"/>
            <circle r={34 + pulse * 8} fill="none" stroke="#C9F5FF"
              strokeWidth="2" opacity={0.55 * (1 - easeOut(frame, 35, 62))}/>
          </g>

          {/* Filled arrowhead aligned to the shaft's final tangent (approximately -30 degrees). */}
          <g transform={`translate(1455 260) rotate(-30) scale(${headScale})`}
            opacity={headReveal}>
            <path d="M 4 0 L -112 -62 L -88 0 L -112 62 Z"
              fill="#07566C" stroke="#07566C" strokeWidth="13"
              strokeLinejoin="round"/>
            <path d="M 4 0 L -106 -55 L -82 0 L -106 55 Z"
              fill="url(#arrowFace)" stroke="url(#arrowEdge)" strokeWidth="5"
              strokeLinejoin="round"/>
            <path d="M -91 -43 L -25 0 L -91 43"
              fill="none" stroke="#FFFFFF" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
          </g>

          {/* Restrained confirmation pulse around the tip. */}
          <circle cx="1455" cy="260" r={20 + pulse * 7} fill="none"
            stroke="#FFFFFF" strokeWidth="2.5"
            opacity={0.38 * settle * (1 - easeOut(frame, 225, 255))}/>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
