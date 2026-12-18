import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const smooth = Easing.inOut(Easing.cubic);
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const pulse = (frame: number, start: number) => {
  const opacity = interpolate(frame, [start, start + 3, start + 8, start + 13], [0.2, 1, 1, 0.2], {...clamp, easing: smooth});
  const scale = interpolate(frame, [start, start + 3, start + 8, start + 13], [1, 1.12, 1.12, 1], {...clamp, easing: smooth});
  const x = interpolate(frame, [start, start + 3, start + 8, start + 13], [0, 15, 15, 0], {...clamp, easing: smooth});
  return {opacity, scale, x};
};

const Chevron: React.FC<{frame: number; start: number; x: number}> = ({frame, start, x}) => {
  const p = pulse(frame, start);
  return (
    <g transform={`translate(${x + p.x} 0) scale(${p.scale})`} opacity={p.opacity}>
      <path
        d="M -38 -104 L 48 0 L -38 104"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="48"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#cyanGlow)"
      />
    </g>
  );
};

export const RightDirectionalArrowLoop: React.FC = () => {
  const frame = useCurrentFrame();
  // 60-frame seamless loop. The final frame returns to the exact resting pose.
  const phaseFrame = frame % 60;
  return (
    <AbsoluteFill style={{backgroundColor: "transparent"}}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid meet"
        style={{overflow: "visible"}}
      >
        <defs>
          <filter id="cyanGlow" x="-80%" y="-80%" width="260%" height="260%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="13" result="blur"/>
            <feFlood floodColor="#20DFFF" floodOpacity="0.72" result="cyan"/>
            <feComposite in="cyan" in2="blur" operator="in" result="glow"/>
            <feMerge>
              <feMergeNode in="glow"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g transform="translate(960 540)">
          <Chevron frame={phaseFrame} start={7} x={-190}/>
          <Chevron frame={phaseFrame} start={17} x={0}/>
          <Chevron frame={phaseFrame} start={27} x={190}/>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
