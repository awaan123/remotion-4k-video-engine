import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

/**
 * PaperTextureMacroV01
 * Premium handmade cotton-rag paper swatch with deckled edges.
 * Transparent canvas; only the paper object and its soft contact shadow render.
 * All texture marks are deterministic vector geometry (no external images/assets).
 */
const W = 1920;
const H = 1080;
const FRAMES = 300;
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const smooth = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

const seeded = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return v - Math.floor(v);
};

// Fixed, repeatable fiber data: identical geometry on every render and machine.
const fibers = Array.from({length: 520}, (_, i) => {
  const x = 110 + seeded(i + 1) * 1700;
  const y = 90 + seeded(i + 701) * 900;
  const length = 3 + seeded(i + 1401) * 23;
  const angle = (seeded(i + 2101) - 0.5) * 1.05;
  const opacity = 0.045 + seeded(i + 2801) * 0.105;
  const tone = i % 3 === 0 ? "#8F806B" : i % 3 === 1 ? "#FFFFFF" : "#B7A994";
  return {x, y, length, angle, opacity, tone};
});

const edgeFibers = Array.from({length: 240}, (_, i) => {
  const side = i % 4;
  const t = seeded(i + 3901);
  const jitter = (seeded(i + 4301) - 0.5) * 18;
  if (side === 0) return {x: 150 + t * 1620, y: 100 + jitter, dx: (seeded(i + 4701) - .5) * 8, dy: -5 - seeded(i + 5101) * 12};
  if (side === 1) return {x: 1770 + jitter, y: 120 + t * 840, dx: 5 + seeded(i + 4701) * 12, dy: (seeded(i + 5101) - .5) * 8};
  if (side === 2) return {x: 150 + t * 1620, y: 980 + jitter, dx: (seeded(i + 4701) - .5) * 8, dy: 5 + seeded(i + 5101) * 12};
  return {x: 150 + jitter, y: 120 + t * 840, dx: -5 - seeded(i + 4701) * 12, dy: (seeded(i + 5101) - .5) * 8};
});

const decklePath = () => {
  const points: string[] = [];
  const count = 72;
  for (let i = 0; i < count; i++) {
    const x = 150 + (1620 * i) / (count - 1);
    const y = 105 + (seeded(i + 6001) - .5) * 17 + Math.sin(i * .63) * 3.5;
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  for (let i = 0; i < count; i++) {
    const y = 105 + (870 * i) / (count - 1);
    const x = 1770 + (seeded(i + 6101) - .5) * 17 + Math.sin(i * .71) * 3.5;
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  for (let i = 0; i < count; i++) {
    const x = 1770 - (1620 * i) / (count - 1);
    const y = 975 + (seeded(i + 6201) - .5) * 17 + Math.sin(i * .59) * 3.5;
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  for (let i = 0; i < count; i++) {
    const y = 975 - (870 * i) / (count - 1);
    const x = 150 + (seeded(i + 6301) - .5) * 17 + Math.sin(i * .67) * 3.5;
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M ${points.join(" L ")} Z`;
};

const PAPER_PATH = decklePath();

export const PaperTextureMacroV01: React.FC = () => {
  const frame = useCurrentFrame();
  const intro = smooth(frame, 0, 42);
  const outro = interpolate(frame, [270, 299], [1, 0], clamp);
  const reveal = Math.min(intro, outro);
  const settle = interpolate(frame, [0, 42, 90, 210, 270], [24, 0, 0, 0, -5], {
    ...clamp,
    easing: Easing.bezier(0.42, 0, 0.58, 1),
  });
  const rotate = interpolate(frame, [0, 42, 100, 220, 270], [-0.8, 0.12, 0, 0, -0.08], clamp);
  const lightSweep = interpolate(frame, [30, 150, 270], [-520, 520, 1480], {
    ...clamp,
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const microDrift = Math.sin((frame / FRAMES) * Math.PI * 2) * 1.15;

  return (
    <AbsoluteFill style={{backgroundColor: "transparent", overflow: "hidden"}}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="rag-paper-base" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFEFA"/>
            <stop offset=".34" stopColor="#F7F2E8"/>
            <stop offset=".72" stopColor="#F0E9DC"/>
            <stop offset="1" stopColor="#E6DDCE"/>
          </linearGradient>
          <linearGradient id="rag-paper-edge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".95"/>
            <stop offset=".5" stopColor="#E9E0D2" stopOpacity=".18"/>
            <stop offset="1" stopColor="#B9AA95" stopOpacity=".42"/>
          </linearGradient>
          <linearGradient id="rag-light-sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0"/>
            <stop offset=".45" stopColor="#FFFFFF" stopOpacity="0"/>
            <stop offset=".52" stopColor="#FFFFFF" stopOpacity=".34"/>
            <stop offset=".62" stopColor="#FFFFFF" stopOpacity=".08"/>
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0"/>
          </linearGradient>
          <pattern id="rag-fine-grain" width="29" height="29" patternUnits="userSpaceOnUse">
            <path d="M3 7 l5 -1 M17 19 l7 -2 M9 27 l3 -1 M23 5 l2 -1" stroke="#8E806D" strokeWidth="1.1" opacity=".14"/>
            <circle cx="13" cy="11" r=".8" fill="#A99B87" opacity=".16"/>
            <circle cx="25" cy="25" r=".65" fill="#FFFFFF" opacity=".8"/>
          </pattern>
          <filter id="rag-contact-shadow" x="-20%" y="-25%" width="140%" height="155%">
            <feGaussianBlur stdDeviation="22"/>
          </filter>
          <filter id="rag-edge-softness" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="1.2"/>
          </filter>
          <clipPath id="rag-paper-clip">
            <path d={PAPER_PATH}/>
          </clipPath>
        </defs>

        <g opacity={reveal} transform={`translate(0 ${settle + microDrift}) rotate(${rotate} 960 540)`}>
          {/* Soft contact shadow is intentionally subtle; alpha remains outside the object. */}
          <path d={PAPER_PATH} transform="translate(0 24)" fill="#4B4032" opacity=".16" filter="url(#rag-contact-shadow)"/>
          <path d={PAPER_PATH} fill="url(#rag-paper-base)" stroke="#D8CDBD" strokeWidth="3.2" strokeLinejoin="round"/>
          <path d={PAPER_PATH} fill="url(#rag-paper-edge)" opacity=".52"/>

          <g clipPath="url(#rag-paper-clip)">
            {/* Fine, non-repeating-looking fibers with deterministic placement. */}
            {fibers.map((fiber, i) => (
              <path key={i}
                d={`M ${fiber.x.toFixed(1)} ${fiber.y.toFixed(1)} l ${(Math.cos(fiber.angle) * fiber.length).toFixed(1)} ${(Math.sin(fiber.angle) * fiber.length).toFixed(1)}`}
                stroke={fiber.tone} strokeWidth={i % 7 === 0 ? 1.8 : 1.05}
                strokeLinecap="round" opacity={fiber.opacity}/>
            ))}
            <rect x="120" y="80" width="1680" height="920" fill="url(#rag-fine-grain)" opacity=".82"/>
            {/* Soft tonal variation makes the surface read as fibrous cotton paper. */}
            <path d="M230 240 C510 150 760 300 1010 220 S1510 190 1690 310"
              fill="none" stroke="#FFFFFF" strokeWidth="95" opacity=".075" filter="url(#rag-edge-softness)"/>
            <path d="M210 790 C520 690 770 860 1060 790 S1500 760 1710 835"
              fill="none" stroke="#B6A68F" strokeWidth="72" opacity=".055" filter="url(#rag-edge-softness)"/>
            {/* Slow grazing-light pass: restrained enough not to look like a transition preset. */}
            <rect x={lightSweep - 650} y="80" width="650" height="920" fill="url(#rag-light-sweep)" opacity=".7"/>
          </g>

          {/* Fine deckled fibers extending beyond the torn perimeter. */}
          <g stroke="#D6CBBB" strokeWidth="1.5" strokeLinecap="round" opacity=".72">
            {edgeFibers.map((edge, i) => (
              <path key={i} d={`M ${edge.x.toFixed(1)} ${edge.y.toFixed(1)} l ${edge.dx.toFixed(1)} ${edge.dy.toFixed(1)}`}/>
            ))}
          </g>
          <path d={PAPER_PATH} fill="none" stroke="#FFFFFF" strokeWidth="1.4" opacity=".72"/>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
