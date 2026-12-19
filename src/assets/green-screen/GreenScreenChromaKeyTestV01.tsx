import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

/**
 * GreenScreenChromaKeyTestV01
 *
 * Technical sample for the one-file green-screen pipeline.
 * The background is a full-frame, perfectly uniform #00FF00 chroma field.
 * Foreground artwork is procedural SVG only: no images, fonts, APIs, or assets.
 *
 * Add future green-screen compositions as one .tsx file in this folder.
 * Default-export the component and optionally export durationInFrames, fps,
 * width, and height to override the registry defaults.
 */

export const durationInFrames = 300;
export const fps = 30;
export const width = 3840;
export const height = 2160;

const W = 1920;
const H = 1080;
const CENTER_X = 960;
const CENTER_Y = 540;
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

export const GreenScreenChromaKeyTestV01: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / durationInFrames;
  const orbitRotation = interpolate(frame, [0, durationInFrames], [-18, 342], {
    ...clamp,
    easing: Easing.linear,
  });
  const pulse = interpolate(frame, [0, 75, 150, 225, 300], [0.96, 1.035, 0.96, 1.035, 0.96], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  const orbitX = CENTER_X + Math.cos(progress * Math.PI * 2) * 344;
  const orbitY = CENTER_Y + Math.sin(progress * Math.PI * 2) * 154;
  const counterX = CENTER_X + Math.cos(progress * Math.PI * 2 + Math.PI) * 344;
  const counterY = CENTER_Y + Math.sin(progress * Math.PI * 2 + Math.PI) * 154;

  return (
    <AbsoluteFill style={{backgroundColor: "#00FF00", overflow: "hidden"}}>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="key-test-main-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF"/>
            <stop offset="0.48" stopColor="#DCE8F2"/>
            <stop offset="1" stopColor="#8CA4BE"/>
          </linearGradient>
          <linearGradient id="key-test-accent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFE3A7"/>
            <stop offset="0.52" stopColor="#F28A45"/>
            <stop offset="1" stopColor="#C84E38"/>
          </linearGradient>
          <radialGradient id="key-test-orb" cx="34%" cy="28%" r="72%">
            <stop offset="0" stopColor="#FFFFFF"/>
            <stop offset="0.25" stopColor="#BFEAFF"/>
            <stop offset="0.7" stopColor="#398EC9"/>
            <stop offset="1" stopColor="#174C82"/>
          </radialGradient>
          <radialGradient id="key-test-warm-orb" cx="30%" cy="25%" r="75%">
            <stop offset="0" stopColor="#FFF7DF"/>
            <stop offset="0.3" stopColor="#FFB36B"/>
            <stop offset="0.75" stopColor="#E36542"/>
            <stop offset="1" stopColor="#8D2F35"/>
          </radialGradient>
          <filter id="key-test-shadow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="11"/>
          </filter>
        </defs>

        {/* The green screen is deliberately not textured, shaded, or vignetted. */}
        <g transform={`translate(${CENTER_X} ${CENTER_Y}) scale(${pulse}) translate(-${CENTER_X} -${CENTER_Y})`}>
          {/* Rear ring: clean, broad silhouette for testing key edges. */}
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r="245"
            fill="none"
            stroke="#172B3D"
            strokeWidth="54"
            opacity="0.9"
          />
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r="245"
            fill="none"
            stroke="url(#key-test-main-ring)"
            strokeWidth="39"
          />
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r="184"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeDasharray="7 17"
            opacity="0.94"
          />

          {/* Rotating segmented accent orbit. */}
          <g transform={`rotate(${orbitRotation} ${CENTER_X} ${CENTER_Y})`}>
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r="324"
              fill="none"
              stroke="#612F31"
              strokeWidth="31"
              strokeLinecap="round"
              strokeDasharray="252 94 112 565"
              opacity="0.9"
            />
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r="324"
              fill="none"
              stroke="url(#key-test-accent)"
              strokeWidth="22"
              strokeLinecap="round"
              strokeDasharray="252 94 112 565"
            />
            <path
              d={`M ${CENTER_X - 380} ${CENTER_Y} A 380 380 0 0 1 ${CENTER_X} ${CENTER_Y - 380}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="3 17"
              opacity="0.95"
            />
          </g>

          {/* Moving foreground spheres; no motion blur is used to preserve crisp key edges. */}
          <g>
            <circle cx={orbitX} cy={orbitY} r="45" fill="#173A56" opacity="0.32" filter="url(#key-test-shadow)"/>
            <circle cx={orbitX} cy={orbitY} r="38" fill="url(#key-test-orb)" stroke="#FFFFFF" strokeWidth="5"/>
            <circle cx={counterX} cy={counterY} r="34" fill="url(#key-test-warm-orb)" stroke="#FFFFFF" strokeWidth="5"/>
          </g>

          {/* Central diamond and precision details. */}
          <g transform={`rotate(${orbitRotation * -0.5} ${CENTER_X} ${CENTER_Y})`}>
            <path
              d={`M ${CENTER_X} ${CENTER_Y - 92} L ${CENTER_X + 92} ${CENTER_Y} L ${CENTER_X} ${CENTER_Y + 92} L ${CENTER_X - 92} ${CENTER_Y} Z`}
              fill="#F28A45"
              stroke="#783A35"
              strokeWidth="13"
              strokeLinejoin="round"
            />
            <path
              d={`M ${CENTER_X} ${CENTER_Y - 59} L ${CENTER_X + 59} ${CENTER_Y} L ${CENTER_X} ${CENTER_Y + 59} L ${CENTER_X - 59} ${CENTER_Y} Z`}
              fill="#FFF8EA"
              opacity="0.96"
            />
            <circle cx={CENTER_X} cy={CENTER_Y} r="16" fill="#2D526B"/>
          </g>

          {/* Four high-contrast corner markers provide clear edge samples. */}
          <g fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="square" opacity="0.96">
            <path d="M 510 360 h 56 M 510 360 v 56"/>
            <path d="M 1410 360 h -56 M 1410 360 v 56"/>
            <path d="M 510 720 h 56 M 510 720 v -56"/>
            <path d="M 1410 720 h -56 M 1410 720 v -56"/>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export default GreenScreenChromaKeyTestV01;
