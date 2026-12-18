import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {extrapolateLeft:"clamp" as const, extrapolateRight:"clamp" as const};
const ease = (f:number,a:number,b:number) => interpolate(f,[a,b],[0,1],{...clamp,easing:Easing.bezier(0.22,1,0.36,1)});

export const DoubleArrowCompareV01: React.FC = () => {
  const f = useCurrentFrame();
  const draw = ease(f,8,84);
  const head = ease(f,70,104);
  const fade = interpolate(f,[218,239],[1,0],clamp);
  const pulse = 0.5+0.5*Math.sin((f-115)*Math.PI/26);
  const dash = `${Math.max(0.0001,draw)} 1`;
  return (
    <AbsoluteFill style={{backgroundColor:"#00FF00",overflow:"hidden"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:"absolute",inset:0}}>
        <defs>
          <linearGradient id="daWhite" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF"/><stop offset="100%" stopColor="#B8EDFF"/>
          </linearGradient>
        </defs>
        <g opacity={fade}>
          <path d="M 960 455 H 520" fill="none" stroke="#063F52" strokeWidth="31" strokeLinecap="round" pathLength={1} strokeDasharray={dash}/>
          <path d="M 960 455 H 520" fill="none" stroke="url(#daWhite)" strokeWidth="20" strokeLinecap="round" pathLength={1} strokeDasharray={dash}/>
          <path d="M 960 625 H 1400" fill="none" stroke="#063F52" strokeWidth="31" strokeLinecap="round" pathLength={1} strokeDasharray={dash}/>
          <path d="M 960 625 H 1400" fill="none" stroke="url(#daWhite)" strokeWidth="20" strokeLinecap="round" pathLength={1} strokeDasharray={dash}/>
          <g opacity={head}>
            <path d="M 520 455 L 615 390 L 615 520 Z" fill="#063F52"/>
            <path d="M 520 455 L 604 399 L 604 511 Z" fill="url(#daWhite)"/>
            <path d="M 1400 625 L 1305 560 L 1305 690 Z" fill="#063F52"/>
            <path d="M 1400 625 L 1316 569 L 1316 681 Z" fill="url(#daWhite)"/>
          </g>
          <g opacity={head}>
            <circle cx="960" cy="455" r={12+pulse*5} fill="none" stroke="#FFFFFF" strokeWidth="4"/>
            <circle cx="960" cy="625" r={12+pulse*5} fill="none" stroke="#FFFFFF" strokeWidth="4"/>
            <path d="M 960 480 V 600" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="7 12" opacity="0.7"/>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
