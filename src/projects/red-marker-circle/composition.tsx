import React from "react";
import {interpolate, useCurrentFrame} from "remotion";

const W = 3840;
const H = 2160;
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const makeLoop = (frame: number, phase: number, rx: number, ry: number) => {
  const step = Math.floor(frame / 2.5);
  const points = Array.from({length: 97}, (_, i) => {
    const a = (i / 96) * Math.PI * 2;
    const jitterX = Math.sin(step * 1.7 + i * 0.43 + phase) * 3.5;
    const jitterY = Math.cos(step * 2.1 + i * 0.37 + phase) * 3.5;
    const x = 1920 + Math.cos(a) * rx + jitterX;
    const y = 1080 + Math.sin(a) * ry + jitterY;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
  });
  return points.join(" ");
};

export const config = {
  id: "RedMarkerCircle",
  durationInFrames: 300,
  fps: 30,
  width: W,
  height: H,
};

const RedMarkerCircle: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [15, 60], [0, 1], {...clamp});
  const tail = interpolate(frame, [45, 80], [0, 1], {...clamp});
  const erase = interpolate(frame, [250, 285], [1, 0], {...clamp});
  const primaryProgress = draw * erase;
  const tailProgress = tail * erase;
  const visible = interpolate(frame, [15, 20, 280, 285], [0, 1, 1, 0], {...clamp});
  const pathA = makeLoop(frame, 0, 450, 280);
  const pathB = makeLoop(frame, 2.4, 442, 273);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{backgroundColor: "transparent"}}>
      <g fill="none" stroke="#E63946" strokeLinecap="round" strokeLinejoin="round" opacity={visible}>
        <path d={pathA} pathLength={1} strokeWidth={12} strokeDasharray={1} strokeDashoffset={1 - primaryProgress} opacity={0.9}/>
        <path d={pathB} pathLength={1} strokeWidth={7} strokeDasharray={1} strokeDashoffset={1 - tailProgress} opacity={0.62}/>
      </g>
    </svg>
  );
};

export default RedMarkerCircle;
