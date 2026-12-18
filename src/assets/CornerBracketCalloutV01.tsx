import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {extrapolateLeft:"clamp" as const, extrapolateRight:"clamp" as const};
const ease = (f:number,a:number,b:number) => interpolate(f,[a,b],[0,1],{...clamp,easing:Easing.bezier(0.22,1,0.36,1)});

export const CornerBracketCalloutV01: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = ease(f, 5, 78);
  const settle = ease(f, 78, 105);
  const fade = interpolate(f,[218,239],[1,0],clamp);
  const breathe = 0.5 + 0.5*Math.sin((f-110)*Math.PI/30);
  const len = 150*reveal;
  const inset = 1 + settle*2 + breathe*1.5;
  const corners = [
    [520,300,1,1],[1400,300,-1,1],[520,780,1,-1],[1400,780,-1,-1]
  ] as const;
  return (
    <AbsoluteFill style={{backgroundColor:"#00FF00",overflow:"hidden"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:"absolute",inset:0}}>
        <g opacity={fade}>
          {corners.map(([x,y,sx,sy],i)=>(
            <g key={i} transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
              <path d={`M 0 ${len} L 0 0 L ${len} 0`} fill="none" stroke="#063F52" strokeWidth="24" strokeLinecap="square" strokeLinejoin="miter"/>
              <path d={`M 0 ${len} L 0 0 L ${len} 0`} fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="square" strokeLinejoin="miter"/>
              <path d={`M 24 ${len-14} L 24 24 L ${len-14} 24`} fill="none" stroke="#BDEEFF" strokeWidth="3" opacity="0.95"/>
            </g>
          ))}
          <path d="M 930 286 V 312 M 990 286 V 312 M 930 794 V 820 M 990 794 V 820" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity={settle}/>
          <path d="M 492 525 H 520 M 1400 525 H 1428" stroke="#FFFFFF" strokeWidth={3+inset} opacity={0.65*settle}/>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
