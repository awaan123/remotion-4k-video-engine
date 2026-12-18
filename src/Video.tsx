import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const smooth = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

const ribbonPath = (frame: number, offset: number, amplitude: number, phase: number) => {
  const t = frame / 600;
  const wave = (n: number) => Math.sin(t * Math.PI * 2 + phase + n) * amplitude;
  const y0 = 720 + offset + wave(0);
  const y1 = 280 + offset + wave(1.1);
  const y2 = 810 + offset + wave(2.2);
  const y3 = 340 + offset + wave(3.3);
  return `M -260 ${y0}
    C 120 ${y0 - 360 + wave(0.5)}, 360 ${y1 - 180 + wave(1.4)}, 700 ${y1}
    C 1010 ${y1 + 190 + wave(2.0)}, 1080 ${y2 - 220 + wave(2.7)}, 1370 ${y2}
    C 1640 ${y2 + 160 + wave(3.5)}, 1780 ${y3 + 100 + wave(4.2)}, 2180 ${y3}`;
};

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 600;
  const opening = smooth(frame, 0, 115);
  const crossing = smooth(frame, 145, 330);
  const resolve = smooth(frame, 390, 575);
  const cameraScale = interpolate(frame, [0, 180, 390, 599], [1.12, 1.0, 1.16, 0.94], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const cameraX = interpolate(frame, [0, 180, 390, 599], [-42, 24, -32, 12], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const cameraY = interpolate(frame, [0, 180, 390, 599], [18, -24, 34, -8], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const turn = Math.sin(t * Math.PI * 2) * 3.2 + interpolate(frame, [0, 300, 599], [-2, 2, -1]);
  const sheen = (frame * 1.8) % 2200;
  const pulse = 0.72 + 0.18 * Math.sin(t * Math.PI * 4);

  const ribbons = [
    {id: "ribbonOne", offset: -130, amp: 115, phase: 0.2, width: 172, color: "url(#spectrumA)", opacity: 0.98},
    {id: "ribbonTwo", offset: 70, amp: 145, phase: 2.1, width: 132, color: "url(#spectrumB)", opacity: 0.94},
    {id: "ribbonThree", offset: 245, amp: 92, phase: 4.0, width: 78, color: "url(#spectrumC)", opacity: 0.9},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: "#050817", overflow: "hidden"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"
        style={{position: "absolute", inset: 0}}>
        <defs>
          <radialGradient id="deepSpace" cx="48%" cy="48%" r="76%">
            <stop offset="0%" stopColor="#26345B"/>
            <stop offset="48%" stopColor="#111A35"/>
            <stop offset="100%" stopColor="#030611"/>
          </radialGradient>
          <linearGradient id="spectrumA" x1="0%" y1="0%" x2="100%" y2="35%">
            <stop offset="0%" stopColor="#24D8D0"/>
            <stop offset="22%" stopColor="#B9FFF4"/>
            <stop offset="42%" stopColor="#6E8BFF"/>
            <stop offset="62%" stopColor="#E7A1FF"/>
            <stop offset="82%" stopColor="#FFC58F"/>
            <stop offset="100%" stopColor="#55DCD5"/>
          </linearGradient>
          <linearGradient id="spectrumB" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3C4FAD"/>
            <stop offset="25%" stopColor="#5AE5E2"/>
            <stop offset="48%" stopColor="#F0FFFF"/>
            <stop offset="70%" stopColor="#D78DFF"/>
            <stop offset="100%" stopColor="#FFB58B"/>
          </linearGradient>
          <linearGradient id="spectrumC" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7A72FF"/>
            <stop offset="38%" stopColor="#D8B6FF"/>
            <stop offset="68%" stopColor="#F7F5FF"/>
            <stop offset="100%" stopColor="#4ADBD5"/>
          </linearGradient>
          <linearGradient id="edgeLight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95"/>
            <stop offset="18%" stopColor="#E8FFFF" stopOpacity="0.58"/>
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.06"/>
            <stop offset="76%" stopColor="#11172F" stopOpacity="0.35"/>
            <stop offset="100%" stopColor="#02040D" stopOpacity="0.92"/>
          </linearGradient>
          <radialGradient id="aura">
            <stop offset="0%" stopColor="#6F75FF" stopOpacity="0.34"/>
            <stop offset="55%" stopColor="#2CD9D0" stopOpacity="0.10"/>
            <stop offset="100%" stopColor="#050817" stopOpacity="0"/>
          </radialGradient>
          <filter id="bloom" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="24"/>
          </filter>
          <filter id="depthShadow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="16" result="blur"/>
            <feOffset in="blur" dx="10" dy="26" result="offset"/>
            <feComponentTransfer in="offset" result="shadow">
              <feFuncA type="linear" slope="0.58"/>
            </feComponentTransfer>
            <feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="movingSheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0"/>
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.0"/>
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.5"/>
            <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0"/>
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"/>
          </linearGradient>
        </defs>

        <rect width="1920" height="1080" fill="url(#deepSpace)"/>
        <ellipse cx={960 + Math.sin(t * 6.28) * 90} cy={530 + Math.cos(t * 6.28) * 35}
          rx={790 + 100 * crossing} ry={470 + 50 * opening} fill="url(#aura)" opacity={pulse}/>

        <g transform={`translate(${cameraX} ${cameraY}) scale(${cameraScale}) rotate(${turn} 960 540)`}>
          {ribbons.map((r, index) => {
            const d = ribbonPath(frame, r.offset + (index === 1 ? -90 * crossing : 65 * resolve), r.amp, r.phase);
            const lift = index === 0 ? -1 : index === 1 ? 1 : -0.5;
            return (
              <g key={r.id} opacity={r.opacity}>
                <path d={d} fill="none" stroke={r.color} strokeWidth={r.width + 38}
                  strokeLinecap="round" opacity="0.22" filter="url(#bloom)"/>
                <path d={d} fill="none" stroke={r.color} strokeWidth={r.width}
                  strokeLinecap="round" filter="url(#depthShadow)"/>
                <path d={d} fill="none" stroke="url(#edgeLight)" strokeWidth={r.width}
                  strokeLinecap="round" opacity="0.72"/>
                <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={Math.max(2, r.width * 0.026)}
                  strokeLinecap="round" opacity={0.34 + 0.16 * pulse}
                  transform={`translate(0 ${lift * 8})`}/>
                <path d={d} fill="none" stroke="url(#movingSheen)" strokeWidth={r.width * 0.72}
                  strokeLinecap="round" opacity="0.32"
                  strokeDasharray="560 1800" strokeDashoffset={-sheen + index * 440}/>
              </g>
            );
          })}
          <path d={ribbonPath(frame, -10, 180, 1.2)} fill="none" stroke="#8CFBF2"
            strokeWidth="5" strokeLinecap="round" opacity={0.34 * (0.5 + crossing * 0.5)}
            strokeDasharray="300 2400" strokeDashoffset={-frame * 7}/>
        </g>

        <g opacity={0.38 + 0.22 * resolve}>
          <circle cx={interpolate(frame, [0, 599], [1480, 480])} cy={interpolate(frame, [0, 599], [180, 860])}
            r={3 + 2 * pulse} fill="#DFFFFF"/>
          <circle cx={interpolate(frame, [0, 599], [380, 1540])} cy={interpolate(frame, [0, 599], [850, 220])}
            r={2.5} fill="#E7C7FF"/>
        </g>

        <rect width="1920" height="1080" fill="#020611" opacity={0.08 + 0.05 * Math.sin(t * 6.28)}/>
        <rect width="1920" height="1080" fill="none" stroke="#FFFFFF" strokeOpacity="0.045" strokeWidth="2"/>
      </svg>
      <AbsoluteFill style={{
        background: "radial-gradient(ellipse at center, transparent 35%, rgba(1,4,15,0.34) 100%)",
        pointerEvents: "none",
      }}/>
    </AbsoluteFill>
  );
};
