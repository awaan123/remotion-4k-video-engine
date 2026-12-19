import React from "react";
import {interpolate, useCurrentFrame} from "remotion";

const W = 3840;
const H = 2160;
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const starPath = (radius: number) => {
  const points = Array.from({length: 8}, (_, i) => {
    const angle = -Math.PI / 2 + (i * Math.PI) / 4;
    const r = i % 2 === 0 ? radius : radius * 0.2;
    return [Math.cos(angle) * r, Math.sin(angle) * r] as const;
  });
  return points.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`).join(" ") + " Z";
};

const stars = [
  {angle: -Math.PI / 4, distance: 300, radius: 78, color: "#00F0FF", delay: 20},
  {angle: Math.PI / 4, distance: 310, radius: 68, color: "#FF007F", delay: 22},
  {angle: (3 * Math.PI) / 4, distance: 290, radius: 88, color: "#FFFFFF", delay: 24},
  {angle: (5 * Math.PI) / 4, distance: 320, radius: 64, color: "#00F0FF", delay: 26},
];

export const config = {
  id: "DoodleSparkles",
  durationInFrames: 300,
  fps: 30,
  width: W,
  height: H,
};

const DoodleSparkles: React.FC = () => {
  const frame = useCurrentFrame();
  const burst = interpolate(frame, [10, 30], [0, 1], {...clamp});
  const fade = interpolate(frame, [220, 250], [1, 0], {...clamp});
  const step = Math.floor(frame / 2.5);
  const pulse = 1 + Math.sin(step * 0.75) * 0.035;
  const centerScale = interpolate(frame, [10, 20, 30], [0, 1.3, 1], {...clamp});
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{backgroundColor: "transparent"}}>
      <g transform="translate(1920 1080)" opacity={fade}>
        <g transform={`scale(${centerScale * pulse}) rotate(${Math.sin(step * 0.55) * 6})`}>
          <path d={starPath(160)} fill="#FFFFFF"/>
          <path d="M -34 -205 Q 0 -265 34 -205 Q 0 -145 -34 -205" fill="#00F0FF" opacity={0.9}/>
        </g>
        {stars.map((star, i) => {
          const local = interpolate(frame, [star.delay, star.delay + 23], [0, 1], {...clamp});
          const d = star.distance * local;
          const x = Math.cos(star.angle) * d;
          const y = Math.sin(star.angle) * d;
          const scale = local * (1 + Math.sin(step * 0.6 + i) * 0.04);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(step * 0.5 + i) * 6}) scale(${scale})`}>
              <path d={starPath(star.radius)} fill={star.color}/>
            </g>
          );
        })}
        <g fill="#FF007F">
          <circle cx="-230" cy="-35" r={12 * burst}/>
          <circle cx="220" cy="45" r={10 * burst}/>
          <circle cx="20" cy="250" r={14 * burst}/>
          <circle cx="-80" cy="-250" r={8 * burst}/>
        </g>
      </g>
    </svg>
  );
};

export default DoodleSparkles;
