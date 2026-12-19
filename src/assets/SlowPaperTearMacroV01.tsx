import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const W = 1920;
const H = 1080;
const LEFT = 205;
const RIGHT = 1715;
const TOP = 150;
const MID = 540;
const BOTTOM = 930;
const TEAR_TAPER = 235;
const SAMPLE_COUNT = 96;

type Point = {x: number; y: number};
type SurfaceFiber = {x: number; y: number; dx: number; dy: number; tone: string; opacity: number; width: number};
type EdgeFiber = {x: number; dx: number; length: number; tone: string; opacity: number; width: number};

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const smooth01 = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
};
const seeded = (n: number) => {
  const value = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return value - Math.floor(value);
};
const fmt = (value: number) => value.toFixed(2);
const pathPoints = (points: Point[], move = true) =>
  points.map((point, index) => `${index === 0 && move ? "M" : "L"} ${fmt(point.x)} ${fmt(point.y)}`).join(" ");

const topEdge: Point[] = Array.from({length: SAMPLE_COUNT + 1}, (_, i) => {
  const t = i / SAMPLE_COUNT;
  return {
    x: LEFT + (RIGHT - LEFT) * t,
    y: TOP + Math.sin(i * 0.43) * 2.3 + (seeded(i + 11) - 0.5) * 5.2,
  };
});
const bottomEdge: Point[] = Array.from({length: SAMPLE_COUNT + 1}, (_, i) => {
  const t = i / SAMPLE_COUNT;
  return {
    x: RIGHT - (RIGHT - LEFT) * t,
    y: BOTTOM + Math.sin(i * 0.39) * 2.2 + (seeded(i + 311) - 0.5) * 5.4,
  };
});

const verticalEdge = (x: number, y1: number, y2: number, seedOffset: number): Point[] =>
  Array.from({length: 25}, (_, i) => {
    const t = i / 24;
    const endpoint = i === 0 || i === 24;
    return {
      x: endpoint ? x : x + Math.sin(i * 0.61 + seedOffset) * 1.4 + (seeded(i + seedOffset) - 0.5) * 2.2,
      y: y1 + (y2 - y1) * t,
    };
  });

const surfaceFibers: SurfaceFiber[] = Array.from({length: 760}, (_, i) => ({
  x: LEFT + 24 + seeded(i + 101) * (RIGHT - LEFT - 48),
  y: TOP + 24 + seeded(i + 1101) * (BOTTOM - TOP - 48),
  dx: 2.2 + seeded(i + 2101) * 18,
  dy: (seeded(i + 3101) - 0.5) * 3.8,
  tone: i % 4 === 0 ? "#FFFFFF" : i % 4 === 1 ? "#8D806F" : i % 4 === 2 ? "#B9AA96" : "#E6DDCF",
  opacity: 0.045 + seeded(i + 4101) * 0.105,
  width: 0.45 + seeded(i + 5101) * 0.9,
}));

const edgeFibers: EdgeFiber[] = Array.from({length: 260}, (_, i) => ({
  x: LEFT + 3 + seeded(i + 6101) * (RIGHT - LEFT - 6),
  dx: (seeded(i + 7101) - 0.5) * 7.5,
  length: 3.5 + seeded(i + 8101) * 15,
  tone: i % 3 === 0 ? "#FFFDF7" : i % 3 === 1 ? "#A99B86" : "#D8CDBB",
  opacity: 0.28 + seeded(i + 9101) * 0.58,
  width: 0.55 + seeded(i + 10101) * 1.35,
}));

const tensionThreads = Array.from({length: 82}, (_, i) => ({
  x: LEFT + 12 + seeded(i + 11101) * (RIGHT - LEFT - 24),
  dx: (seeded(i + 12101) - 0.5) * 8,
  opacity: 0.18 + seeded(i + 13101) * 0.48,
  tone: i % 2 === 0 ? "#FFFFFF" : "#9F927F",
  width: 0.55 + seeded(i + 14101) * 0.9,
}));

const tearNoise = (x: number) => {
  const index = Math.floor((x - LEFT) / 15);
  return Math.sin(x * 0.052) * 2.8 + (seeded(index + 15101) - 0.5) * 7.2;
};

export const SlowPaperTearMacroV01: React.FC = () => {
  const frame = useCurrentFrame();

  const tearFront = interpolate(frame, [22, 232], [LEFT - 185, RIGHT + TEAR_TAPER + 55], {
    ...clamp,
    easing: Easing.bezier(0.36, 0.02, 0.2, 1),
  });
  const tearProgress = interpolate(frame, [22, 232], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.36, 0.02, 0.2, 1),
  });
  const gapPeak = interpolate(frame, [35, 225, 258], [0, 58, 70], {
    ...clamp,
    easing: Easing.bezier(0.2, 0.65, 0.25, 1),
  });

  const activeAt = (x: number) => smooth01((tearFront - x) / TEAR_TAPER);
  const upperAt = (x: number) => {
    const active = activeAt(x);
    const gap = gapPeak * active;
    return MID - gap / 2 + tearNoise(x) * active;
  };
  const lowerAt = (x: number) => {
    const active = activeAt(x);
    const gap = gapPeak * active;
    return MID + gap / 2 + tearNoise(x) * active;
  };

  const tearUpper: Point[] = Array.from({length: SAMPLE_COUNT + 1}, (_, i) => {
    const x = LEFT + ((RIGHT - LEFT) * i) / SAMPLE_COUNT;
    return {x, y: upperAt(x)};
  });
  const tearLower: Point[] = Array.from({length: SAMPLE_COUNT + 1}, (_, i) => {
    const x = LEFT + ((RIGHT - LEFT) * i) / SAMPLE_COUNT;
    return {x, y: lowerAt(x)};
  });

  const upperLeft = upperAt(LEFT);
  const upperRight = upperAt(RIGHT);
  const lowerLeft = lowerAt(LEFT);
  const lowerRight = lowerAt(RIGHT);
  const rightUpper = verticalEdge(RIGHT, topEdge[SAMPLE_COUNT].y, upperRight, 3);
  const rightLower = verticalEdge(RIGHT, lowerRight, bottomEdge[0].y, 7);
  const leftUpper = verticalEdge(LEFT, upperLeft, topEdge[0].y, 11);
  const leftLower = verticalEdge(LEFT, bottomEdge[SAMPLE_COUNT].y, lowerLeft, 15);

  const upperPath = [
    pathPoints(topEdge),
    pathPoints(rightUpper.slice(1), false),
    pathPoints([...tearUpper].reverse().slice(1), false),
    pathPoints(leftUpper.slice(1), false),
    "Z",
  ].join(" ");
  const lowerPath = [
    pathPoints(tearLower),
    pathPoints(rightLower.slice(1), false),
    pathPoints(bottomEdge.slice(1), false),
    pathPoints(leftLower.slice(1), false),
    "Z",
  ].join(" ");

  const upperTearLine = pathPoints(tearUpper);
  const lowerTearLine = pathPoints(tearLower);
  const outerLines = [
    pathPoints(topEdge),
    pathPoints(rightUpper),
    pathPoints(rightLower),
    pathPoints(bottomEdge),
    pathPoints(leftUpper),
    pathPoints(leftLower),
  ];

  const paperOpacity = interpolate(frame, [0, 10], [0.985, 1], clamp);
  const paperLight = interpolate(frame, [80, 155, 255], [0.05, 0.18, 0.07], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: "transparent", overflow: "hidden"}}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="slow-tear-paper-base" x1="0.05" y1="0.05" x2="0.95" y2="0.98">
            <stop offset="0" stopColor="#FFFEFA"/>
            <stop offset="0.34" stopColor="#F7F2E9"/>
            <stop offset="0.72" stopColor="#F0E9DC"/>
            <stop offset="1" stopColor="#E6DDCF"/>
          </linearGradient>
          <linearGradient id="slow-tear-paper-fiber" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.88"/>
            <stop offset="0.48" stopColor="#E7DDCF" stopOpacity="0.15"/>
            <stop offset="1" stopColor="#A99A84" stopOpacity="0.44"/>
          </linearGradient>
          <linearGradient id="slow-tear-edge-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8E806D" stopOpacity="0.38"/>
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.18"/>
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.82"/>
          </linearGradient>
          <linearGradient id="slow-tear-surface-light" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0"/>
            <stop offset="0.42" stopColor="#FFFFFF" stopOpacity="0"/>
            <stop offset="0.53" stopColor="#FFFFFF" stopOpacity="0.42"/>
            <stop offset="0.65" stopColor="#FFFFFF" stopOpacity="0.08"/>
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0"/>
          </linearGradient>
          <pattern id="slow-tear-fine-grain" width="37" height="37" patternUnits="userSpaceOnUse">
            <path d="M3 8 l7 -1 M18 25 l8 -2 M29 7 l4 -1 M7 33 l4 -1" stroke="#8F816F" strokeWidth="0.9" opacity="0.16"/>
            <circle cx="14" cy="14" r="0.75" fill="#A99A85" opacity="0.2"/>
            <circle cx="31" cy="29" r="0.65" fill="#FFFFFF" opacity="0.9"/>
          </pattern>
          <filter id="slow-tear-shadow" x="-18%" y="-28%" width="136%" height="160%">
            <feGaussianBlur stdDeviation="16"/>
          </filter>
          <filter id="slow-tear-edge-blur" x="-10%" y="-30%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="3.2"/>
          </filter>
          <clipPath id="slow-tear-upper-clip">
            <path d={upperPath}/>
          </clipPath>
          <clipPath id="slow-tear-lower-clip">
            <path d={lowerPath}/>
          </clipPath>
        </defs>

        <g opacity={paperOpacity}>
          {/* Soft contact shadows remain translucent outside the paper silhouette. */}
          <path d={upperPath} transform="translate(0 18)" fill="#554A3B" opacity="0.2" filter="url(#slow-tear-shadow)"/>
          <path d={lowerPath} transform="translate(0 18)" fill="#554A3B" opacity="0.2" filter="url(#slow-tear-shadow)"/>

          <path d={upperPath} fill="url(#slow-tear-paper-base)"/>
          <path d={lowerPath} fill="url(#slow-tear-paper-base)"/>
          <path d={upperPath} fill="url(#slow-tear-paper-fiber)" opacity="0.28"/>
          <path d={lowerPath} fill="url(#slow-tear-paper-fiber)" opacity="0.28"/>

          <g clipPath="url(#slow-tear-upper-clip)">
            <rect x={LEFT} y={TOP} width={RIGHT - LEFT} height={BOTTOM - TOP} fill="url(#slow-tear-fine-grain)" opacity="0.8"/>
            {surfaceFibers.map((fiber, i) => (
              <path key={`u-${i}`}
                d={`M ${fmt(fiber.x)} ${fmt(fiber.y)} l ${fmt(fiber.dx)} ${fmt(fiber.dy)}`}
                stroke={fiber.tone} strokeWidth={fiber.width} strokeLinecap="round" opacity={fiber.opacity}/>
            ))}
            <path d="M250 310 C560 235 790 330 1050 278 S1480 250 1670 330"
              fill="none" stroke="#FFFFFF" strokeWidth="82" opacity="0.075" filter="url(#slow-tear-edge-blur)"/>
            <path d="M245 420 C560 365 800 462 1120 405 S1480 390 1670 455"
              fill="none" stroke="#A89A86" strokeWidth="48" opacity="0.045" filter="url(#slow-tear-edge-blur)"/>
            <rect x={LEFT} y={TOP} width={RIGHT - LEFT} height={BOTTOM - TOP}
              fill="url(#slow-tear-surface-light)" opacity={paperLight}/>
          </g>

          <g clipPath="url(#slow-tear-lower-clip)">
            <rect x={LEFT} y={TOP} width={RIGHT - LEFT} height={BOTTOM - TOP} fill="url(#slow-tear-fine-grain)" opacity="0.8"/>
            {surfaceFibers.map((fiber, i) => (
              <path key={`l-${i}`}
                d={`M ${fmt(fiber.x)} ${fmt(fiber.y)} l ${fmt(fiber.dx)} ${fmt(fiber.dy)}`}
                stroke={fiber.tone} strokeWidth={fiber.width} strokeLinecap="round" opacity={fiber.opacity}/>
            ))}
            <path d="M250 690 C560 620 810 735 1070 680 S1480 660 1670 735"
              fill="none" stroke="#FFFFFF" strokeWidth="74" opacity="0.06" filter="url(#slow-tear-edge-blur)"/>
            <rect x={LEFT} y={MID} width={RIGHT - LEFT} height={BOTTOM - MID}
              fill="url(#slow-tear-surface-light)" opacity={paperLight * 0.68}/>
          </g>

          {/* Outer deckled silhouette and the two newly exposed torn-paper edges. */}
          <g fill="none" stroke="#D2C7B7" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round" opacity="0.86">
            {outerLines.map((d, i) => <path key={i} d={d}/>)}
          </g>
          <g fill="none" stroke="url(#slow-tear-edge-shade)" strokeWidth="3.2" strokeLinecap="round"
            opacity={interpolate(frame, [22, 88], [0, 0.9], clamp)}>
            <path d={upperTearLine}/>
            <path d={lowerTearLine}/>
          </g>
          <g fill="none" stroke="#FFFFFF" strokeWidth="1.1" strokeLinecap="round"
            opacity={interpolate(frame, [28, 96], [0, 0.68], clamp)}>
            <path d={upperTearLine}/>
            <path d={lowerTearLine}/>
          </g>

          {/* Fine cotton and pulp filaments protrude from both torn edges. */}
          <g fill="none" strokeLinecap="round">
            {edgeFibers.map((fiber, i) => {
              const active = activeAt(fiber.x);
              const gap = gapPeak * active;
              if (gap < 4.5) return null;
              const length = Math.min(fiber.length, gap * 0.34);
              const y = upperAt(fiber.x);
              return (
                <path key={`top-fiber-${i}`}
                  d={`M ${fmt(fiber.x)} ${fmt(y)} C ${fmt(fiber.x + fiber.dx * 0.3)} ${fmt(y + length * 0.28)} ${fmt(fiber.x + fiber.dx * 0.65)} ${fmt(y + length * 0.72)} ${fmt(fiber.x + fiber.dx)} ${fmt(y + length)}`}
                  stroke={fiber.tone} strokeWidth={fiber.width} opacity={fiber.opacity * active}/>
              );
            })}
            {edgeFibers.map((fiber, i) => {
              const active = activeAt(fiber.x);
              const gap = gapPeak * active;
              if (gap < 4.5) return null;
              const length = Math.min(fiber.length * 0.86, gap * 0.32);
              const y = lowerAt(fiber.x);
              return (
                <path key={`bottom-fiber-${i}`}
                  d={`M ${fmt(fiber.x)} ${fmt(y)} C ${fmt(fiber.x - fiber.dx * 0.3)} ${fmt(y - length * 0.28)} ${fmt(fiber.x - fiber.dx * 0.65)} ${fmt(y - length * 0.72)} ${fmt(fiber.x - fiber.dx)} ${fmt(y - length)}`}
                  stroke={fiber.tone} strokeWidth={fiber.width * 0.9} opacity={fiber.opacity * active * 0.92}/>
              );
            })}
          </g>

          {/* A few stretched threads remain visible only at the moving tear front. */}
          <g fill="none" strokeLinecap="round">
            {tensionThreads.map((thread, i) => {
              const active = activeAt(thread.x);
              if (active < 0.08 || active > 0.9) return null;
              return (
                <path key={i}
                  d={`M ${fmt(thread.x)} ${fmt(upperAt(thread.x))} Q ${fmt(thread.x + thread.dx)} ${fmt(MID)} ${fmt(thread.x)} ${fmt(lowerAt(thread.x))}`}
                  stroke={thread.tone} strokeWidth={thread.width}
                  opacity={thread.opacity * (1 - active) * 0.82}/>
              );
            })}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
