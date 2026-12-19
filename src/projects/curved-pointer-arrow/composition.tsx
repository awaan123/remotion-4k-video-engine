import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

const W = 3840;
const H = 2160;
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

export const config = {
  id: "CurvedPointerArrow",
  durationInFrames: 300,
  fps: 30,
  width: W,
  height: H,
};

const CurvedPointerArrow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const draw = interpolate(frame, [15, 55], [0, 1], {...clamp});
  const pop = spring({frame: frame - 50, fps, config: {damping: 8, stiffness: 170}});
  const hold = frame >= 70 && frame <= 235;
  const step = Math.floor(frame / 2.5);
  const dx = hold ? Math.sin(step * 1.8) * 5 : 0;
  const dy = hold ? Math.cos(step * 1.5) * 5 : 0;
  const exit = interpolate(frame, [235, 270], [1, 0], {...clamp});
  const rotation = interpolate(frame, [235, 270], [0, 15], {...clamp});
  const scale = frame < 235 ? 1 : exit;
  const path = "M 1420 900 A 500 500 0 0 0 1920 1400";
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{backgroundColor: "transparent"}}>
      <g transform={`translate(${dx} ${dy}) translate(1920 900) rotate(${rotation}) scale(${scale}) translate(-1920 -900)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={path} pathLength={1} stroke="#1A1A1A" strokeWidth={26} strokeDasharray={1} strokeDashoffset={1 - draw}/>
        <path d={path} pathLength={1} stroke="#FFCC00" strokeWidth={18} strokeDasharray={1} strokeDashoffset={1 - draw}/>
        <g transform={`translate(1920 1400) rotate(90) scale(${Math.min(pop * 1.2, 1.2)})`}>
          <path d="M -115 -85 L 0 0 L -115 85" stroke="#1A1A1A" strokeWidth={30}/>
          <path d="M -115 -85 L 0 0 L -115 85" stroke="#FFCC00" strokeWidth={18}/>
        </g>
      </g>
    </svg>
  );
};

export default CurvedPointerArrow;
