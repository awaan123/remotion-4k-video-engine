import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)});

export const PointerCalloutV01: React.FC = () => {
  const f = useCurrentFrame();
  const line = ease(f, 8, 70);
  const panel = ease(f, 55, 91);
  const settle = ease(f, 90, 110);
  const fade = interpolate(f, [218, 239], [1, 0], clamp);
  const pulse = 0.5 + 0.5 * Math.sin((f - 112) * Math.PI / 22);
  const dash = `${Math.max(0.0001, line)} 1`;
  return (
    <AbsoluteFill style={{backgroundColor:"#00FF00", overflow:"hidden"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:"absolute", inset:0}}>
        <defs>
          <linearGradient id="pcLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF"/><stop offset="100%" stopColor="#A9E9FF"/>
          </linearGradient>
        </defs>
        <g opacity={fade}>
          <path d="M 520 665 C 650 610 745 500 845 420 L 1110 420" fill="none" stroke="#063F52" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={dash}/>
          <path d="M 520 665 C 650 610 745 500 845 420 L 1110 420" fill="none" stroke="url(#pcLine)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={dash}/>
          <g transform={`translate(520 665) scale(${interpolate(f,[0,18,32],[0.2,1.18,1],{...clamp,easing:Easing.out(Easing.back(1.2))})})`}>
            <circle r="31" fill="#063F52"/><circle r="23" fill="#FFFFFF"/><circle r="9" fill="#48BFEA"/>
            <circle r={43 + pulse*8} fill="none" stroke="#FFFFFF" strokeWidth="3" opacity={0.55*(1-ease(f,40,65))}/>
          </g>
          <g opacity={panel} transform={`translate(${interpolate(f,[55,91],[30,0],clamp)} 0)`}>
            <path d="M 1110 420 L 1148 420" stroke="#063F52" strokeWidth="25" strokeLinecap="round"/>
            <rect x="1155" y="360" width="350" height="120" rx="18" fill="none" stroke="#063F52" strokeWidth="10"/>
            <rect x="1165" y="370" width="330" height="100" rx="12" fill="none" stroke="#FFFFFF" strokeWidth="5"/>
            <path d="M 1200 405 H 1440 M 1200 435 H 1360" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity={0.9}/>
          </g>
          <circle cx="1110" cy="420" r={5 + settle*3} fill="#FFFFFF" opacity={settle}/>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
