import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

const W = 3840;
const H = 2160;
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

export const config = {
  id: "WhiteChalkArrow",
  durationInFrames: 300,
  fps: 30,
  width: W,
  height: H,
};

const WhiteChalkArrow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const draw = interpolate(frame, [10, 50], [0, 1], {...clamp});
  const head = spring({frame: frame - 45, fps, config: {damping: 10, stiffness: 180}});
  const fade = interpolate(frame, [245, 280], [1, 0], {...clamp});
  const eraseProgress = draw * fade;
  const reveal = interpolate(frame, [10, 14], [0, 1], {...clamp});
  const jitter = frame >= 65 && frame <= 245 ? Math.floor(frame / 2.5) : 0;
  const rough = Math.sin(jitter * 1.9) * 2.2;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{backgroundColor: "transparent"}}>
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" opacity={reveal * fade}>
        <path d={`M 800 1500 Q 1600 ${600 + rough} 2400 700`} pathLength={1} strokeWidth={14} strokeDasharray={1} strokeDashoffset={1 - eraseProgress} opacity={0.92}/>
        <path d="M 800 1500 Q 1600 600 2400 700" pathLength={1} strokeWidth={5} strokeDasharray={1} strokeDashoffset={1 - eraseProgress} opacity={0.42}/>
        <g transform={`translate(2400 700) rotate(7) scale(${head})`} strokeWidth={10}>
          <path d="M -150 -105 L 0 0 L -160 85" />
          <path d="M -126 -115 L 8 4" opacity={0.45}/>
        </g>
      </g>
    </svg>
  );
};

export default WhiteChalkArrow;
