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

const makeSealPath = (outer: number, inner: number, points: number) => {
  const coords = Array.from({length: points * 2}, (_, i) => {
    const angle = (Math.PI * 2 * i) / (points * 2) - Math.PI / 2;
    const radius = i % 2 === 0 ? outer : inner;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  });
  return coords.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`).join(" ") + " Z";
};

/**
 * Luxury Sale Emblem Reveal V01
 * 6 seconds / 180 frames / 30 fps / 4K.
 * Premium champagne-gold promotional seal on pure green screen.
 */
export const LuxurySaleEmblemV01: React.FC = () => {
  const frame = useCurrentFrame();
  const entrance = ease(frame, 0, 34);
  const expand = ease(frame, 22, 70);
  const textReveal = ease(frame, 62, 91);
  const settle = interpolate(frame, [0, 42, 66, 88], [0.24, 1.06, 0.985, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.18)),
  });
  const tilt = interpolate(frame, [0, 68, 112, 179], [-16, 2, 0, 0], clamp);
  const outerRotation = interpolate(frame, [22, 179], [-24, 8], clamp);
  const innerRotation = interpolate(frame, [28, 179], [18, -5], clamp);
  const glintX = interpolate(frame, [88, 130], [-760, 760], clamp);
  const glintOpacity = interpolate(frame, [84, 94, 122, 134], [0, 0.9, 0.9, 0], clamp);
  const sparkle = interpolate(frame, [102, 112, 126, 138], [0, 1, 0.75, 0], clamp);
  const outro = interpolate(frame, [168, 179], [1, 0], clamp);
  const opacity = entrance * outro;
  const sealPath = makeSealPath(390, 360, 36);

  return (
    <AbsoluteFill style={{backgroundColor: "#00FF00", overflow: "hidden"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet"
        style={{position: "absolute", inset: 0}}>
        <defs>
          <linearGradient id="saleGoldOuter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF8E6"/>
            <stop offset="12%" stopColor="#D8B66F"/>
            <stop offset="25%" stopColor="#80551F"/>
            <stop offset="39%" stopColor="#F8E6B8"/>
            <stop offset="53%" stopColor="#A87532"/>
            <stop offset="68%" stopColor="#FFF0C8"/>
            <stop offset="82%" stopColor="#76501F"/>
            <stop offset="100%" stopColor="#E7C783"/>
          </linearGradient>
          <linearGradient id="saleGoldFace" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF9E9"/>
            <stop offset="18%" stopColor="#EBD39B"/>
            <stop offset="43%" stopColor="#C79B52"/>
            <stop offset="66%" stopColor="#F5E2B3"/>
            <stop offset="100%" stopColor="#95672C"/>
          </linearGradient>
          <linearGradient id="saleGoldDark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#70491C"/>
            <stop offset="18%" stopColor="#D4AE68"/>
            <stop offset="35%" stopColor="#FFF1C9"/>
            <stop offset="52%" stopColor="#A87532"/>
            <stop offset="72%" stopColor="#F7E2B0"/>
            <stop offset="100%" stopColor="#79501F"/>
          </linearGradient>
          <linearGradient id="saleTextGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF4"/>
            <stop offset="34%" stopColor="#F7E7BD"/>
            <stop offset="58%" stopColor="#C69A50"/>
            <stop offset="100%" stopColor="#81551F"/>
          </linearGradient>
          <linearGradient id="saleGlint" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0"/>
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.98"/>
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"/>
          </linearGradient>
          <filter id="saleDepth" x="-35%" y="-35%" width="170%" height="180%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="15" result="blur"/>
            <feOffset dy="19" result="offset"/>
            <feComponentTransfer in="offset" result="shadow">
              <feFuncA type="linear" slope="0.34"/>
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <clipPath id="saleFaceClip">
            <circle cx="0" cy="0" r="300"/>
          </clipPath>
        </defs>

        <g transform="translate(960 535)" opacity={opacity} filter="url(#saleDepth)">
          <g transform={`rotate(${tilt}) scale(${settle})`}>
            {/* Rear dimensional backing and scalloped silhouette. */}
            <path d={sealPath} transform="translate(0 24)" fill="#694316" stroke="#593811" strokeWidth="12"/>
            <path d={sealPath} fill="url(#saleGoldOuter)" stroke="#FFF0C5" strokeWidth="7"/>
            <path d={sealPath} transform="scale(0.945)" fill="none" stroke="#78501F" strokeWidth="8" opacity="0.9"/>
            <path d={sealPath} transform="scale(0.91)" fill="none" stroke="#FFF7DF" strokeWidth="4" opacity="0.95"/>

            {/* Radial engraved rays, kept behind the central face. */}
            <g transform={`rotate(${outerRotation})`} opacity={0.78 * expand}>
              {Array.from({length: 72}, (_, i) => (
                <line key={i} x1="0" y1="-365" x2="0" y2={i % 3 === 0 ? "-329" : "-342"}
                  stroke={i % 3 === 0 ? "#79501E" : "#FFF4D6"} strokeWidth={i % 3 === 0 ? 4 : 2}
                  transform={`rotate(${i * 5})`}/>
              ))}
            </g>

            {/* Raised circular medallion with machined concentric rims. */}
            <circle r="306" cy="10" fill="#70491D" stroke="#5F3D17" strokeWidth="8"/>
            <circle r="302" fill="url(#saleGoldDark)" stroke="#FFF4D7" strokeWidth="7"/>
            <circle r="284" fill="url(#saleGoldFace)" stroke="#8C6129" strokeWidth="5"/>
            <circle r="267" fill="none" stroke="#FFF8E5" strokeWidth="3" opacity="0.95"/>
            <circle r="252" fill="none" stroke="#855A24" strokeWidth="3" opacity="0.72"/>
            <circle r="239" fill="none" stroke="#FFF4D3" strokeWidth="2" opacity="0.8"/>

            {/* Fine radial engraving on the face perimeter. */}
            <g transform={`rotate(${innerRotation})`} opacity="0.82">
              {Array.from({length: 60}, (_, i) => (
                <line key={i} x1="0" y1="-260" x2="0" y2={i % 5 === 0 ? "-239" : "-247"}
                  stroke={i % 5 === 0 ? "#79501F" : "#FFF7E3"} strokeWidth={i % 5 === 0 ? 3 : 1.6}
                  transform={`rotate(${i * 6})`}/>
              ))}
            </g>

            {/* Center medallion face and restrained engraved inner border. */}
            <circle r="218" fill="url(#saleGoldFace)" stroke="#8C612B" strokeWidth="5"/>
            <circle r="205" fill="none" stroke="#FFF6DC" strokeWidth="3"/>
            <circle r="196" fill="none" stroke="#9A6B2E" strokeWidth="2" opacity="0.75"/>

            {/* Main SALE lettering: custom high-contrast serif treatment. */}
            <g opacity={textReveal} transform={`translate(0 16) scale(${0.78 + textReveal * 0.22})`}>
              <text x="0" y="30" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif"
                fontSize="154" fontWeight="700" letterSpacing="9" fill="#70491D" opacity="0.75"
                transform="translate(0 7)">SALE</text>
              <text x="0" y="30" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif"
                fontSize="154" fontWeight="700" letterSpacing="9" fill="url(#saleTextGold)"
                stroke="#FFF4D4" strokeWidth="2" paintOrder="stroke">SALE</text>
              <path d="M -142 78 Q 0 99 142 78" fill="none" stroke="#8B6028" strokeWidth="3" opacity="0.7"/>
              <path d="M -112 94 Q 0 108 112 94" fill="none" stroke="#FFF5D9" strokeWidth="2" opacity="0.85"/>
            </g>

            {/* Decorative four-point accents, appearing only during the highlight beat. */}
            <g opacity={sparkle} fill="#FFF8E5">
              <path d="M -332 -174 Q -316 -174 -310 -150 Q -304 -174 -288 -174 Q -304 -180 -310 -202 Q -316 -180 -332 -174Z"/>
              <path d="M 288 -190 Q 302 -190 308 -170 Q 314 -190 328 -190 Q 314 -196 308 -216 Q 302 -196 288 -190Z"/>
              <path d="M -300 188 Q -286 188 -280 208 Q -274 188 -260 188 Q -274 182 -280 162 Q -286 182 -300 188Z"/>
              <path d="M 286 184 Q 300 184 306 204 Q 312 184 326 184 Q 312 178 306 158 Q 300 178 286 184Z"/>
            </g>

            {/* Narrow traveling reflection clipped to the central metal face. */}
            <g clipPath="url(#saleFaceClip)" opacity={glintOpacity}>
              <path d={`M ${glintX - 120} -360 L ${glintX + 35} -360 L ${glintX - 210} 360 L ${glintX - 365} 360 Z`}
                fill="url(#saleGlint)" opacity="0.72"/>
            </g>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
