import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

export const AnimatedSuccessCheckmarkV01: React.FC = () => {
  const frame = useCurrentFrame();
  const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

  // Premium champagne-metal and porcelain treatment; five seconds at 30 fps.
  const ringProgress = interpolate(frame, [7, 39], [0, 1], clamp);
  const checkProgress = interpolate(frame, [31, 53], [0, 1], clamp);
  const entrance = interpolate(frame, [0, 9, 20, 31], [0, 0.82, 1.045, 1], clamp);
  const exit = interpolate(frame, [137, 149], [1, 0], clamp);
  const opacity = interpolate(frame, [0, 7, 137, 149], [0, 1, 1, 0], clamp);
  const glint = interpolate(frame, [55, 76], [-230, 230], clamp);
  const ringLength = 2 * Math.PI * 164;
  const checkLength = 246;

  return (
    <AbsoluteFill style={{backgroundColor: "#00FF00"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" role="img" aria-label="Premium animated success checkmark">
        <defs>
          <linearGradient id="champagneMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4D6"/>
            <stop offset="22%" stopColor="#C99B4B"/>
            <stop offset="48%" stopColor="#FFF0C2"/>
            <stop offset="72%" stopColor="#A8752E"/>
            <stop offset="100%" stopColor="#F8DFA1"/>
          </linearGradient>
          <linearGradient id="porcelain" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="55%" stopColor="#F5F7FA"/>
            <stop offset="100%" stopColor="#DCE3EB"/>
          </linearGradient>
          <linearGradient id="checkGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8C77E"/>
            <stop offset="50%" stopColor="#A8752E"/>
            <stop offset="100%" stopColor="#F6DEA0"/>
          </linearGradient>
          <filter id="objectShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="10" result="blur"/>
            <feOffset dy="9" result="offset"/>
            <feComponentTransfer><feFuncA type="linear" slope="0.34"/></feComponentTransfer>
            <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <clipPath id="checkClip">
            <path d="M -83 2 L -27 58 L 91 -68" fill="none" stroke="white" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={checkLength} strokeDashoffset={checkLength * (1 - checkProgress)}/>
          </clipPath>
          <clipPath id="glintClip">
            <circle cx="0" cy="0" r="164"/>
          </clipPath>
        </defs>

        <g transform={`translate(960 540) scale(${entrance * exit})`} opacity={opacity} filter="url(#objectShadow)">
          {/* Outer precision-machined champagne rim */}
          <circle r="190" fill="none" stroke="#75501F" strokeWidth="5" opacity="0.8"/>
          <circle r="183" fill="none" stroke="url(#champagneMetal)" strokeWidth="13"/>
          <circle r="169" fill="none" stroke="#FFF5DD" strokeWidth="2" opacity="0.9"/>
          {/* Porcelain inner medallion */}
          <circle r="157" fill="url(#porcelain)" stroke="#FFFFFF" strokeWidth="3"/>
          <circle r="146" fill="none" stroke="#C7CDD5" strokeWidth="2" opacity="0.75"/>

          {/* Animated gold progress ring */}
          <circle
            r="164"
            fill="none"
            stroke="url(#champagneMetal)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={ringLength}
            strokeDashoffset={ringLength * (1 - ringProgress)}
            transform="rotate(-90)"
          />

          {/* Checkmark: dark-gold under-stroke and polished highlight */}
          <path
            d="M -83 2 L -27 58 L 91 -68"
            fill="none"
            stroke="#8A642B"
            strokeWidth="37"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={checkLength}
            strokeDashoffset={checkLength * (1 - checkProgress)}
          />
          <path
            d="M -83 2 L -27 58 L 91 -68"
            fill="none"
            stroke="url(#checkGold)"
            strokeWidth="27"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={checkLength}
            strokeDashoffset={checkLength * (1 - checkProgress)}
          />

          {/* Brief controlled metallic glint across the finished symbol */}
          <g clipPath="url(#glintClip)" opacity={interpolate(frame, [57, 64, 72, 80], [0, 0.8, 0.8, 0], clamp)}>
            <path d={`M ${glint - 45} -185 L ${glint + 25} -185 L ${glint - 115} 185 L ${glint - 185} 185 Z`} fill="#FFFFFF" opacity="0.62"/>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
