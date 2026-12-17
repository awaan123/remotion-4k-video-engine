import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

/**
 * IRIDESCENT LIQUID DIMENSIONS
 * Original 20-second abstract motion background.
 * 4K / 30fps / 600 frames, no external assets or libraries.
 * Inspired by the broader dimensional, liquid and hyperreal motion-design
 * direction documented in Adobe Stock's creative trend guidance.
 */
export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = (frame / 600) * Math.PI * 2;
  const driftX = Math.sin(phase) * 34;
  const driftY = Math.cos(phase) * 24;
  const tilt = Math.sin(phase) * 2.2;
  const shimmer = 0.72 + 0.16 * Math.sin(phase * 2 + 0.8);
  const glow = interpolate(Math.sin(phase + 0.5), [-1, 1], [0.72, 1]);

  return (
    <AbsoluteFill style={{backgroundColor: "#080B18", overflow: "hidden"}}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        style={{position: "absolute", inset: 0}}
      >
        <defs>
          <radialGradient id="bg" cx="50%" cy="45%" r="75%">
            <stop offset="0%" stopColor="#20284A" />
            <stop offset="48%" stopColor="#10172E" />
            <stop offset="100%" stopColor="#050814" />
          </radialGradient>
          <linearGradient id="liquidA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5EF2E8" />
            <stop offset="18%" stopColor="#B6FFF5" />
            <stop offset="34%" stopColor="#788BFF" />
            <stop offset="51%" stopColor="#F5A4FF" />
            <stop offset="68%" stopColor="#FFDAA0" />
            <stop offset="84%" stopColor="#73E7E0" />
            <stop offset="100%" stopColor="#6478E8" />
          </linearGradient>
          <linearGradient id="liquidB" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#263B88" />
            <stop offset="20%" stopColor="#55E7E5" />
            <stop offset="39%" stopColor="#E5FCFF" />
            <stop offset="56%" stopColor="#D58BFF" />
            <stop offset="75%" stopColor="#FFB58C" />
            <stop offset="100%" stopColor="#553D9C" />
          </linearGradient>
          <linearGradient id="highlight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
            <stop offset="22%" stopColor="#DFFFFF" stopOpacity="0.62" />
            <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.05" />
            <stop offset="82%" stopColor="#080D25" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#02040D" stopOpacity="0.88" />
          </linearGradient>
          <radialGradient id="aura">
            <stop offset="0%" stopColor="#8B70FF" stopOpacity="0.24" />
            <stop offset="48%" stopColor="#36D8D0" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#080B18" stopOpacity="0" />
          </radialGradient>
          <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
          <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="18" result="blur" />
            <feOffset dy="22" dx="8" result="offset" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.55" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="liquidWarp" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.012" numOctaves="2" seed="8" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="13" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        <rect width="1920" height="1080" fill="url(#bg)" />
        <ellipse cx="960" cy="535" rx="860" ry="510" fill="url(#aura)" />

        <g transform={`translate(${driftX * 0.55} ${driftY * 0.7}) rotate(${tilt * 0.45} 960 540)`}>
          <path
            d="M -180 770 C 180 350 500 180 820 330 C 1080 455 1190 810 1500 720 C 1690 665 1830 440 2110 280"
            fill="none" stroke="#5D59D9" strokeWidth="230" strokeLinecap="round"
            opacity="0.26" filter="url(#softGlow)"
          />
          <path
            d="M -180 770 C 180 350 500 180 820 330 C 1080 455 1190 810 1500 720 C 1690 665 1830 440 2110 280"
            fill="none" stroke="url(#liquidA)" strokeWidth="178" strokeLinecap="round"
            filter="url(#shadow)"
          />
          <path
            d="M -180 770 C 180 350 500 180 820 330 C 1080 455 1190 810 1500 720 C 1690 665 1830 440 2110 280"
            fill="none" stroke="url(#highlight)" strokeWidth="178" strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M -150 728 C 190 320 505 150 825 294 C 1080 408 1200 758 1508 674 C 1710 620 1850 395 2090 245"
            fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"
            opacity={0.34 * shimmer}
          />
        </g>

        <g transform={`translate(${-driftX} ${-driftY}) rotate(${-tilt} 960 540)`}>
          <path
            d="M -220 250 C 170 590 470 900 790 740 C 1050 610 1120 260 1430 300 C 1660 330 1820 580 2130 790"
            fill="none" stroke="#F45CCB" strokeWidth="205" strokeLinecap="round"
            opacity="0.23" filter="url(#softGlow)"
          />
          <path
            d="M -220 250 C 170 590 470 900 790 740 C 1050 610 1120 260 1430 300 C 1660 330 1820 580 2130 790"
            fill="none" stroke="url(#liquidB)" strokeWidth="142" strokeLinecap="round"
            filter="url(#shadow)"
          />
          <path
            d="M -220 250 C 170 590 470 900 790 740 C 1050 610 1120 260 1430 300 C 1660 330 1820 580 2130 790"
            fill="none" stroke="url(#highlight)" strokeWidth="142" strokeLinecap="round"
            opacity="0.74"
          />
          <path
            d="M -185 218 C 190 550 485 850 800 698 C 1060 572 1130 226 1438 268 C 1670 298 1840 545 2100 750"
            fill="none" stroke="#F7FFFF" strokeWidth="4" strokeLinecap="round"
            opacity={0.3 * shimmer}
          />
        </g>

        <g transform={`translate(${driftX * 0.3} ${-driftY * 0.45}) rotate(${tilt * 0.6} 960 540)`} opacity="0.88">
          <path
            d="M 180 1080 C 430 820 600 540 900 520 C 1190 500 1390 760 1690 610 C 1830 540 1920 390 2040 230"
            fill="none" stroke="url(#liquidA)" strokeWidth="48" strokeLinecap="round"
            opacity="0.7" filter="url(#liquidWarp)"
          />
          <path
            d="M 180 1080 C 430 820 600 540 900 520 C 1190 500 1390 760 1690 610 C 1830 540 1920 390 2040 230"
            fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"
            opacity="0.56"
          />
        </g>

        <rect width="1920" height="1080" fill="#050817" opacity={0.12 * glow} />
        <rect width="1920" height="1080" fill="none" stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="2" />
      </svg>

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 36%, rgba(2,5,17,0.28) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
