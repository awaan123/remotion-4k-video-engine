import React from "react";
import {interpolate, useCurrentFrame} from "remotion";

const W = 3840;
const H = 2160;
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const makeStroke = (y: number, seed: number) => {
  return Array.from({length: 21}, (_, i) => {
    const x = 1000 + (1840 * i) / 20;
    const offset = Math.sin(i * 2.31 + seed) * 4 + Math.cos(i * 0.77 + seed) * 1.8;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${(y + offset).toFixed(1)}`;
  }).join(" ");
};

export const config = {
  id: "FeltMarkerUnderline",
  durationInFrames: 300,
  fps: 30,
  width: W,
  height: H,
};

const FeltMarkerUnderline: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [20, 45], [0, 1], {...clamp});
  const p2 = interpolate(frame, [30, 55], [0, 1], {...clamp});
  const wipe = interpolate(frame, [240, 270], [1, 0], {...clamp});
  const step = Math.floor(frame / 3);
  const jitter = Math.sin(step * 1.3) * 2;
  const strokeA = makeStroke(1110 + jitter, 1.2);
  const strokeB = makeStroke(1160 - jitter, 3.7);
  const strokeC = makeStroke(1135 + jitter * 0.5, 8.1);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{backgroundColor: "transparent"}}>
      <defs>
        <clipPath id="marker-wipe">
          <rect x="0" y="0" width={W * wipe} height={H}/>
        </clipPath>
      </defs>
      <g clipPath="url(#marker-wipe)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={strokeA} pathLength={1} stroke="#FFD166" strokeWidth={24} strokeDasharray={1} strokeDashoffset={1 - p1} opacity={0.4}/>
        <path d={strokeC} pathLength={1} stroke="#FFD166" strokeWidth={17} strokeDasharray={1} strokeDashoffset={1 - p1} opacity={0.6}/>
        <path d={strokeB} pathLength={1} stroke="#FFD166" strokeWidth={20} strokeDasharray={1} strokeDashoffset={1 - p2} opacity={0.9}/>
      </g>
    </svg>
  );
};

export default FeltMarkerUnderline;
