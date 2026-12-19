import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)});
const fadeOut = (f: number) => interpolate(f, [270, 299], [1, 0], clamp);
const paper = "#F4F0E7";
const paperShade = "#D8D0C2";
const ink = "#22252B";
const accent = "#E85D45";

const RoughSheet: React.FC<{x?: number; y?: number; w?: number; h?: number; opacity?: number}> = ({
  x=0, y=0, w=900, h=500, opacity=1,
}) => (
  <g transform={`translate(${x} ${y})`} opacity={opacity}>
    <path d={`M 18 12 L ${w*.18} 5 L ${w*.34} 13 L ${w*.51} 4 L ${w*.69} 12 L ${w*.86} 5 L ${w-12} 16 L ${w-4} ${h*.22} L ${w-13} ${h*.39} L ${w-5} ${h*.58} L ${w-14} ${h*.77} L ${w-7} ${h-15} L ${w*.82} ${h-5} L ${w*.63} ${h-13} L ${w*.44} ${h-4} L ${w*.25} ${h-12} L 12 ${h-5} L 5 ${h*.78} L 13 ${h*.58} L 4 ${h*.37} L 13 ${h*.19} Z`}
      fill={paper} stroke={paperShade} strokeWidth="5" strokeLinejoin="round"/>
    <path d={`M 35 36 Q ${w*.5} 20 ${w-38} 38`} fill="none" stroke="#FFFFFF" strokeWidth="7" opacity=".72"/>
    <path d={`M 28 ${h-35} Q ${w*.48} ${h-18} ${w-30} ${h-38}`} fill="none" stroke={paperShade} strokeWidth="4" opacity=".55"/>
  </g>
);

const Stage: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity=1}) => (
  <AbsoluteFill style={{backgroundColor: "transparent", overflow: "hidden", opacity}}>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="paperFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF"/><stop offset=".55" stopColor="#F4F0E7"/><stop offset="1" stopColor="#DCD4C7"/>
        </linearGradient>
        <filter id="paperShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="13"/>
        </filter>
        <pattern id="paperGrain" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M 2 8 l 8 -2 M 19 23 l 9 -1 M 7 31 l 4 -1" stroke="#9D9487" strokeWidth="1.5" opacity=".12"/>
        </pattern>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);

export const TornPaperRevealV01: React.FC = () => {
  const f=useCurrentFrame(), p=ease(f,8,86), out=fadeOut(f);
  const width=1600*p;
  return <Stage opacity={out}>
    <g transform={`translate(${960-width/2} 280)`}>
      <rect x="0" y="18" width={width} height="520" fill="#000000" opacity=".18" filter="url(#paperShadow)"/>
      <g transform={`scale(${Math.max(.001,p)} 1)`}>
        <RoughSheet w={1600} h={520}/>
        <rect x="15" y="18" width="1570" height="480" fill="url(#paperGrain)" opacity=".9"/>
        <path d="M 95 120 H 900 M 95 205 H 1320 M 95 290 H 1130" stroke="#C8C0B4" strokeWidth="12" strokeLinecap="round" opacity=".6"/>
      </g>
    </g>
  </Stage>;
};

export const PaperPeelRevealV01: React.FC = () => {
  const f=useCurrentFrame(), p=ease(f,12,95), out=fadeOut(f);
  const curl=interpolate(p,[0,.55,1],[0,150,34],clamp);
  return <Stage opacity={out}>
    <g transform="translate(520 260)">
      <rect x="0" y="0" width="880" height="560" rx="5" fill="#000" opacity=".18" filter="url(#paperShadow)"/>
      <path d="M 0 0 H 880 V 560 H 0 Z" fill="url(#paperFace)" opacity={p}/>
      <path d={`M 0 0 H 880 V 560 H 0 Z`} fill="url(#paperGrain)" opacity={p}/>
      <g transform={`translate(880 0) rotate(${-curl} 0 0)`} opacity={p}>
        <path d="M 0 0 Q -210 125 -320 280 Q -180 430 0 560 Z" fill="#C9C0B3" stroke="#B8AE9F" strokeWidth="5"/>
        <path d="M 0 0 Q -100 160 -250 280 Q -110 420 0 560 Z" fill="#FFFFFF" opacity=".72"/>
      </g>
      <path d="M 90 115 H 700 M 90 180 H 600 M 90 245 H 760" stroke="#B9B1A5" strokeWidth="12" strokeLinecap="round" opacity={p*.6}/>
    </g>
  </Stage>;
};

export const CrumpledPaperDropV01: React.FC = () => {
  const f=useCurrentFrame(), p=ease(f,4,68), out=fadeOut(f);
  const y=interpolate(f,[0,70,110,145],[ -520,80,0,0],{...clamp,easing:Easing.bounce});
  const rot=interpolate(f,[0,80,125],[ -18,9,0],clamp);
  const scale=interpolate(f,[0,70,120],[.62,1.04,1],clamp);
  return <Stage opacity={out}>
    <g transform={`translate(960 ${520+y}) rotate(${rot}) scale(${scale}) translate(-960 -520)`} opacity={p}>
      <path d="M 490 290 L 750 210 L 970 280 L 1190 220 L 1400 390 L 1330 700 L 1120 820 L 900 760 L 650 830 L 470 610 Z" fill="#000" opacity=".18" filter="url(#paperShadow)"/>
      <path d="M 490 260 L 750 180 L 970 250 L 1190 190 L 1400 360 L 1330 670 L 1120 790 L 900 730 L 650 800 L 470 580 Z" fill="url(#paperFace)" stroke="#D5CCBE" strokeWidth="8"/>
      <path d="M 490 260 L 900 730 L 750 180 M 970 250 L 900 730 L 1190 190 M 1400 360 L 900 730 L 1330 670 M 470 580 L 900 730 L 650 800" fill="none" stroke="#C8BFB2" strokeWidth="9" opacity=".8"/>
      <path d="M 750 180 L 900 730 L 1190 190" fill="none" stroke="#FFFFFF" strokeWidth="12" opacity=".8"/>
    </g>
  </Stage>;
};

export const LayeredPaperStackV01: React.FC = () => {
  const f=useCurrentFrame(), out=fadeOut(f);
  const p=[ease(f,5,42),ease(f,18,58),ease(f,31,74),ease(f,44,90)];
  const layers=[{x:570,y:270,r:-9,c:"#D8E3E8"},{x:620,y:300,r:-3,c:"#E9DCCB"},{x:670,y:330,r:4,c:"#F4F0E7"},{x:720,y:360,r:10,c:"#E8D9D4"}];
  return <Stage opacity={out}>
    {layers.map((a,i)=><g key={i} transform={`translate(${a.x} ${a.y+90*(1-p[i])}) rotate(${a.r})`} opacity={p[i]}>
      <rect x="12" y="18" width="700" height="400" fill="#000" opacity=".18" filter="url(#paperShadow)"/>
      <rect width="700" height="400" fill={a.c} stroke="#BDB5A9" strokeWidth="4"/>
      <path d="M 45 60 H 540 M 45 115 H 620 M 45 170 H 480" stroke="#A9A196" strokeWidth="10" strokeLinecap="round" opacity=".48"/>
      <path d="M 0 0 H 700 V 400 H 0 Z" fill="url(#paperGrain)"/>
    </g>)}
  </Stage>;
};

export const CutoutLetterAssemblyV01: React.FC = () => {
  const f=useCurrentFrame(), out=fadeOut(f);
  const letters=["C","R","E","A","T","E"];
  const colors=["#E85D45","#F2C14E","#6C9A8B","#7698B3","#B38CB4","#D28B55"];
  return <Stage opacity={out}>
    {letters.map((letter,i)=>{
      const p=ease(f,8+i*9,48+i*9);
      const y=interpolate(f,[8+i*9,45+i*9],[ -230,0],{...clamp,easing:Easing.bounce});
      const r=interpolate(f,[8+i*9,48+i*9],[i%2?12:-12,0],clamp);
      return <g key={letter} transform={`translate(${430+i*180} ${450+y}) rotate(${r} 70 80)`} opacity={p}>
        <rect x="8" y="10" width="140" height="160" fill="#000" opacity=".2" filter="url(#paperShadow)"/>
        <rect width="140" height="160" fill={colors[i]} stroke="#FFFFFF" strokeWidth="5"/>
        <text x="70" y="112" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="bold" fontSize="92" fill="#202124">{letter}</text>
      </g>;
    })}
  </Stage>;
};

export const PaperStampPressV01: React.FC = () => {
  const f=useCurrentFrame(), out=fadeOut(f);
  const press=ease(f,55,82);
  const y=interpolate(f,[0,48,65,85],[ -260,-260,18,0],{...clamp,easing:Easing.bounce});
  const scale=interpolate(f,[55,72,90],[1.18,.94,1],clamp);
  return <Stage opacity={out}>
    <g transform={`translate(960 ${y+500}) scale(${scale}) translate(-960 -500)`}>
      <rect x="620" y="350" width="680" height="390" fill="url(#paperFace)" stroke="#D4CCBF" strokeWidth="7"/>
      <rect x="620" y="350" width="680" height="390" fill="url(#paperGrain)"/>
      <g transform={`translate(960 540) scale(${.7+.3*press}) translate(-960 -540)`} opacity={press}>
        <circle cx="960" cy="540" r="135" fill="none" stroke={accent} strokeWidth="18"/>
        <circle cx="960" cy="540" r="112" fill="none" stroke={accent} strokeWidth="5" strokeDasharray="8 12"/>
        <text x="960" y="560" textAnchor="middle" fontSize="64" fontWeight="900" letterSpacing="8" fill={accent}>APPROVED</text>
      </g>
      <g transform={`translate(960 ${-y*.15})`}>
        <rect x="900" y="120" width="120" height="260" rx="22" fill="#343943"/>
        <rect x="875" y="335" width="170" height="55" rx="14" fill="#E85D45"/>
      </g>
    </g>
  </Stage>;
};

export const StickerPeelPopV01: React.FC = () => {
  const f=useCurrentFrame(), out=fadeOut(f), p=ease(f,8,70);
  const lift=interpolate(f,[0,55,90,120],[150,0,-24,0],{...clamp,easing:Easing.out(Easing.back(1.35))});
  const rot=interpolate(f,[0,65,110],[18,-8,0],clamp);
  return <Stage opacity={out}>
    <g transform={`translate(960 ${520+lift}) rotate(${rot}) translate(-960 -520)`} opacity={p}>
      <path d="M 960 240 C 1140 240 1280 375 1280 540 C 1280 720 1135 850 960 850 C 780 850 640 710 640 540 C 640 365 780 240 960 240 Z" fill="#000" opacity=".2" filter="url(#paperShadow)"/>
      <path d="M 960 220 C 1140 220 1280 360 1280 530 C 1280 710 1135 840 960 840 C 780 840 640 700 640 530 C 640 350 780 220 960 220 Z" fill="#F2C14E" stroke="#FFFFFF" strokeWidth="16" strokeDasharray="18 10"/>
      <path d="M 1090 240 Q 1290 270 1260 465 Q 1170 410 1090 240 Z" fill="#FFF4CF" stroke="#D8A83C" strokeWidth="6" opacity=".95"/>
      <text x="960" y="565" textAnchor="middle" fontSize="100" fontWeight="900" fill="#242424">NEW</text>
      <text x="960" y="650" textAnchor="middle" fontSize="34" fontWeight="700" letterSpacing="9" fill="#5B4A28">PAPER STICKER</text>
    </g>
  </Stage>;
};

export const PaperFoldUnfoldV01: React.FC = () => {
  const f=useCurrentFrame(), out=fadeOut(f), p=ease(f,8,90);
  const fold=interpolate(f,[0,90,150],[.04,1,1],{...clamp,easing:Easing.bezier(0.2,0.8,0.2,1)});
  return <Stage opacity={out}>
    <g transform="translate(560 270)" opacity={p}>
      <rect x="0" y="0" width="800" height="540" fill="#000" opacity=".18" filter="url(#paperShadow)"/>
      <rect x="0" y="0" width="800" height="540" fill="url(#paperFace)" stroke="#CFC6B8" strokeWidth="5"/>
      <path d={`M 400 0 L 400 540`} stroke="#B8AEA0" strokeWidth="5" strokeDasharray="12 12"/>
      <g transform={`translate(400 0) scaleX(${fold})`}>
        <path d="M 0 0 L 400 0 L 400 540 L 0 540 Z" fill="#E5DCCE" stroke="#BEB4A6" strokeWidth="5"/>
        <path d="M 40 70 H 350 M 40 135 H 300 M 40 200 H 350" stroke="#B4AA9D" strokeWidth="12" strokeLinecap="round"/>
      </g>
    </g>
  </Stage>;
};
