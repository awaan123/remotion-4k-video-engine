import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const COMPOSITION_ID = "CrumpledCraftTextureV01";

export interface CrumpledCraftTextureProps {
  seed?: number;
  stopStepFrames?: number;
}

interface Point {
  x: number;
  y: number;
}

interface CreaseFacet {
  points: string;
  fill: string;
  opacity: number;
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildDeckleSheetPath(
  width: number,
  height: number,
  seed: number
): string {
  const rand = createSeededRandom(seed);
  const cols = 44;
  const rows = 24;
  const pts: Point[] = [];

  for (let i = 0; i <= cols; i++) {
    const x = (i / cols) * width;
    const y = i === 0 || i === cols ? 0 : (rand() - 0.5) * 26;
    pts.push({ x, y });
  }
  for (let j = 1; j < rows; j++) {
    const x = width + (rand() - 0.5) * 24;
    const y = (j / rows) * height;
    pts.push({ x, y });
  }
  for (let i = cols; i >= 0; i--) {
    const x = (i / cols) * width;
    const y = height + (rand() - 0.5) * 26;
    pts.push({ x, y });
  }
  for (let j = rows - 1; j > 0; j--) {
    const x = (rand() - 0.5) * 24;
    const y = (j / rows) * height;
    pts.push({ x, y });
  }

  return (
    pts
      .map(
        (pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
      )
      .join(" ") + " Z"
  );
}

function buildWrinkleFacets(
  width: number,
  height: number,
  seed: number
): CreaseFacet[] {
  const rand = createSeededRandom(seed);
  const cols = 14;
  const rows = 8;
  const grid: Point[][] = [];

  for (let r = 0; r <= rows; r++) {
    const row: Point[] = [];
    for (let c = 0; c <= cols; c++) {
      const baseX = (c / cols) * width;
      const baseY = (r / rows) * height;
      const jitterX =
        c === 0 || c === cols ? 0 : (rand() - 0.5) * (width / cols) * 0.65;
      const jitterY =
        r === 0 || r === rows ? 0 : (rand() - 0.5) * (height / rows) * 0.65;
      row.push({ x: baseX + jitterX, y: baseY + jitterY });
    }
    grid.push(row);
  }

  const palette = [
    "#181513",
    "#231E1B",
    "#2E2722",
    "#3A312A",
    "#1F1B18",
  ];

  const facets: CreaseFacet[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const p00 = grid[r][c];
      const p10 = grid[r][c + 1];
      const p11 = grid[r + 1][c + 1];
      const p01 = grid[r + 1][c];

      const shadeA = palette[Math.floor(rand() * palette.length)];
      const shadeB = palette[Math.floor(rand() * palette.length)];

      facets.push({
        points: `${p00.x.toFixed(1)},${p00.y.toFixed(1)} ${p10.x.toFixed(
          1
        )},${p10.y.toFixed(1)} ${p11.x.toFixed(1)},${p11.y.toFixed(1)}`,
        fill: shadeA,
        opacity: 0.42 + rand() * 0.34,
      });

      facets.push({
        points: `${p00.x.toFixed(1)},${p00.y.toFixed(1)} ${p11.x.toFixed(
          1
        )},${p11.y.toFixed(1)} ${p01.x.toFixed(1)},${p01.y.toFixed(1)}`,
        fill: shadeB,
        opacity: 0.42 + rand() * 0.34,
      });
    }
  }

  return facets;
}

export const CrumpledCraftTextureV01: React.FC<CrumpledCraftTextureProps> = ({
  seed = 8421,
  stopStepFrames = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const step = Math.max(1, stopStepFrames);
  const steppedFrame = Math.floor(frame / step) * step;
  const stopIndex = Math.floor(frame / step);

  const sheetWidth = 3360;
  const sheetHeight = 1800;
  const padX = 80;
  const padY = 80;
  const viewW = sheetWidth + padX * 2;
  const viewH = sheetHeight + padY * 2;

  const phaseSeed = seed + (stopIndex % 16) * 97;

  const geometry = useMemo(() => {
    const outerPath = buildDeckleSheetPath(sheetWidth, sheetHeight, seed);
    const facets = buildWrinkleFacets(sheetWidth, sheetHeight, phaseSeed);
    return { outerPath, facets };
  }, [seed, phaseSeed]);

  const entrySpring = spring({
    frame: steppedFrame,
    fps,
    config: { damping: 22, stiffness: 110, mass: 1.1 },
  });

  const exitProgress = interpolate(
    frame,
    [durationInFrames - 45, durationInFrames - 4],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const microAngle = Math.sin(stopIndex * 0.65) * 0.55;
  const microShiftX = Math.cos(stopIndex * 0.45) * 10;
  const microShiftY = Math.sin(stopIndex * 0.52) * 8;

  const scale =
    interpolate(entrySpring, [0, 1], [0.9, 1]) * (1 - exitProgress * 0.12);
  const rotate =
    interpolate(entrySpring, [0, 1], [-1.8, 0]) +
    microAngle +
    exitProgress * 2.4;
  const opacity = interpolate(
    frame,
    [0, 6, durationInFrames - 10, durationInFrames],
    [0.98, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#00FF00",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          opacity,
          transform: `translate(${microShiftX}px, ${
            microShiftY - exitProgress * 180
          }px) scale(${scale}) rotate(${rotate}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg
          width={viewW}
          height={viewH}
          viewBox={`0 0 ${viewW} ${viewH}`}
          style={{ overflow: "visible" }}
        >
          <defs>
            <clipPath id="craftSheetClip">
              <path d={geometry.outerPath} />
            </clipPath>
            <pattern
              id="craftGrain"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="6" cy="9" r="1.1" fill="#6D5E52" opacity="0.22" />
              <circle cx="21" cy="19" r="0.9" fill="#0E0C0B" opacity="0.35" />
              <path
                d="M 3 25 L 13 22"
                stroke="#857466"
                strokeWidth="0.8"
                opacity="0.18"
              />
            </pattern>
          </defs>

          <g transform={`translate(${padX}, ${padY})`}>
            <path d={geometry.outerPath} fill="#1A1614" />

            <g clipPath="url(#craftSheetClip)">
              {geometry.facets.map((facet, idx) => (
                <polygon
                  key={idx}
                  points={facet.points}
                  fill={facet.fill}
                  opacity={facet.opacity}
                />
              ))}
              <rect
                x={0}
                y={0}
                width={sheetWidth}
                height={sheetHeight}
                fill="url(#craftGrain)"
              />
            </g>

            <path
              d={geometry.outerPath}
              fill="none"
              stroke="#5A4E44"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export default CrumpledCraftTextureV01;