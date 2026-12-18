import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const ease = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

/**
 * Luxury Product Pedestal Reveal
 * 6 seconds / 180 frames / 30 fps.
 * Designed as a clean green-screen compositing element.
 */
export const LuxuryPedestalRevealV01: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = ease(frame, 0, 34);
  const rise = interpolate(frame, [8, 52, 70, 88], [118, 0, -5, 0], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const settle = interpolate(frame, [52, 70, 88], [0.94, 1.025, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.12)),
  });
  const rotation = interpolate(frame, [20, 164], [-5, 5], clamp);
  const ringRotation = interpolate(frame, [12, 168], [-18, 342], clamp);
  const glintX = interpolate(frame, [76, 122], [-540, 540], clamp);
  const glintOpacity = interpolate(frame, [72, 82, 112, 124], [0, 0.9, 0.9, 0], clamp);
  const outro = interpolate(frame, [164, 179], [1, 0], clamp);
  const opacity = entrance * outro;

  return (
    <AbsoluteFill style={{backgroundColor: "#00FF00", overflow: "hidden"}}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid meet"
        style={{position: "absolute", inset: 0}}
      >
        <defs>
          <linearGradient id="pedestalChampagne" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF5D9"/>
            <stop offset="13%" stopColor="#D9B56F"/>
            <stop offset="29%" stopColor="#8B602A"/>
            <stop offset="46%" stopColor="#F8E4AC"/>
            <stop offset="63%" stopColor="#B9853D"/>
            <stop offset="82%" stopColor="#70471E"/>
            <stop offset="100%" stopColor="#E8C987"/>
          </linearGradient>
          <linearGradient id="pedestalSide" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#76501F"/>
            <stop offset="16%" stopColor="#D6B16A"/>
            <stop offset="34%" stopColor="#FFF0C6"/>
            <stop offset="53%" stopColor="#A87532"/>
            <stop offset="73%" stopColor="#F4D99C"/>
            <stop offset="100%" stopColor="#6F491F"/>
          </linearGradient>
          <linearGradient id="pedestalTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF8E8"/>
            <stop offset="22%" stopColor="#E8D3A5"/>
            <stop offset="58%" stopColor="#C49A56"/>
            <stop offset="100%" stopColor="#8A602B"/>
          </linearGradient>
          <linearGradient id="innerTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF5"/>
            <stop offset="42%" stopColor="#E8D7B2"/>
            <stop offset="100%" stopColor="#B88A45"/>
          </linearGradient>
          <linearGradient id="brightRim" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="35%" stopColor="#F7E7BC"/>
            <stop offset="70%" stopColor="#B9853E"/>
            <stop offset="100%" stopColor="#FFF0C9"/>
          </linearGradient>
          <linearGradient id="glintGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0"/>
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.95"/>
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"/>
          </linearGradient>
          <filter id="pedestalShadow" x="-35%" y="-55%" width="170%" height="220%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="22" result="blur"/>
            <feOffset dy="24" result="offset"/>
            <feComponentTransfer in="offset" result="shadow">
              <feFuncA type="linear" slope="0.38"/>
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <clipPath id="pedestalTopClip">
            <ellipse cx="0" cy="0" rx="382" ry="94"/>
          </clipPath>
        </defs>

        <g opacity={opacity} transform={`translate(960 ${630 + rise}) scale(${settle}) rotate(${rotation})`} filter="url(#pedestalShadow)">
          {/* Grounded lower plinth: elliptical top and tapered metallic side. */}
          <path d="M -342 126 C -342 177 -189 218 0 218 C 189 218 342 177 342 126 L 342 174 C 342 229 189 270 0 270 C -189 270 -342 229 -342 174 Z"
            fill="url(#pedestalSide)" stroke="#795321" strokeWidth="4"/>
          <ellipse cx="0" cy="174" rx="342" ry="96" fill="url(#pedestalChampagne)" stroke="#FFF0C7" strokeWidth="5"/>
          <ellipse cx="0" cy="174" rx="319" ry="83" fill="none" stroke="#80551F" strokeWidth="3" opacity="0.75"/>
          <ellipse cx="0" cy="174" rx="300" ry="76" fill="none" stroke="#FFF5DD" strokeWidth="2" opacity="0.85"/>

          {/* Main raised drum. */}
          <path d="M -292 -34 C -292 14 -161 53 0 53 C 161 53 292 14 292 -34 L 292 132 C 292 180 161 219 0 219 C -161 219 -292 180 -292 132 Z"
            fill="url(#pedestalSide)" stroke="#7B5424" strokeWidth="4"/>
          <path d="M -292 -34 C -292 14 -161 53 0 53 C 161 53 292 14 292 -34"
            fill="none" stroke="#FFF0C8" strokeWidth="5" opacity="0.9"/>
          <path d="M -278 9 C -278 53 -153 88 0 88 C 153 88 278 53 278 9"
            fill="none" stroke="#6F491E" strokeWidth="3" opacity="0.55"/>

          {/* Fine horizontal machining lines on the front-facing side. */}
          <path d="M -284 78 C -147 130 147 130 284 78" fill="none" stroke="#FFF0C8" strokeWidth="2.5" opacity="0.58"/>
          <path d="M -287 112 C -145 165 145 165 287 112" fill="none" stroke="#6D471D" strokeWidth="2" opacity="0.45"/>

          {/* Rotating concentric top rings; central area intentionally remains empty. */}
          <g transform={`rotate(${ringRotation})`}>
            <ellipse cx="0" cy="-36" rx="382" ry="94" fill="url(#pedestalChampagne)" stroke="#6F4A20" strokeWidth="5"/>
            <ellipse cx="0" cy="-36" rx="365" ry="83" fill="url(#pedestalTop)" stroke="#FFF3D2" strokeWidth="4"/>
            <ellipse cx="0" cy="-36" rx="326" ry="70" fill="none" stroke="url(#brightRim)" strokeWidth="8"/>
            <ellipse cx="0" cy="-36" rx="294" ry="61" fill="none" stroke="#8B612B" strokeWidth="3" opacity="0.72"/>
            <ellipse cx="0" cy="-36" rx="266" ry="54" fill="none" stroke="#FFF7E5" strokeWidth="2" opacity="0.92"/>

            {/* Radial precision marks around the outer ring. */}
            {Array.from({length: 48}, (_, i) => (
              <line
                key={i}
                x1="0"
                y1="-119"
                x2="0"
                y2={i % 4 === 0 ? "-105" : "-111"}
                stroke={i % 4 === 0 ? "#70491F" : "#FFF3D2"}
                strokeWidth={i % 4 === 0 ? 3 : 1.8}
                opacity="0.8"
                transform={`rotate(${i * 7.5})`}
              />
            ))}
          </g>

          {/* Top surface overlays the ring hub and provides a clean compositing stage. */}
          <ellipse cx="0" cy="-36" rx="244" ry="49" fill="url(#innerTop)" stroke="#FFF5DB" strokeWidth="4"/>
          <ellipse cx="0" cy="-36" rx="226" ry="42" fill="none" stroke="#9A713A" strokeWidth="2" opacity="0.6"/>
          <ellipse cx="0" cy="-36" rx="210" ry="36" fill="none" stroke="#FFF9EA" strokeWidth="2" opacity="0.8"/>

          {/* Controlled traveling reflection across the top metalwork. */}
          <g clipPath="url(#pedestalTopClip)" opacity={glintOpacity}>
            <path d={`M ${glintX - 120} -150 L ${glintX + 10} -150 L ${glintX - 180} 90 L ${glintX - 310} 90 Z`}
              fill="url(#glintGradient)" opacity="0.78"/>
          </g>

          {/* Bright, restrained front lip. */}
          <path d="M -330 158 C -190 211 190 211 330 158"
            fill="none" stroke="#FFF0C8" strokeWidth="4" opacity="0.9"/>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
