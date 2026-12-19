import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const COMPOSITION_ID = "TornPaperSpeechBoxV01";

export interface TornPaperSpeechBoxProps {
  badge?: string;
  headline?: string;
  subtext?: string;
  seed?: number;
}

interface Point {
  x: number;
  y: number;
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

function buildDeckleSpeechBubblePath(
  width: number,
  height: number,
  seed: number,
  tailWidth = 130,
  tailHeight = 96
): { outlinePath: string; tailPath: string } {
  const rand = createSeededRandom(seed);
  const segX = 36;
  const segY = 18;
  const top: Point[] = [];
  const right: Point[] = [];
  const bottom: Point[] = [];
  const left: Point[] = [];

  for (let i = 0; i <= segX; i++) {
    const t = i / segX;
    const x = t * width;
    const jitter = i === 0 || i === segX ? 0 : (rand() - 0.5) * 18;
    top.push({ x, y: jitter });
  }

  for (let i = 1; i < segY; i++) {
    const t = i / segY;
    const y = t * height;
    const jitter = (rand() - 0.5) * 16;
    right.push({ x: width + jitter, y });
  }

  for (let i = segX; i >= 0; i--) {
    const t = i / segX;
    const x = t * width;
    const jitter = i === 0 || i === segX ? 0 : (rand() - 0.5) * 18;
    bottom.push({ x, y: height + jitter });
  }

  for (let i = segY - 1; i > 0; i--) {
    const t = i / segY;
    const y = t * height;
    const jitter = (rand() - 0.5) * 16;
    left.push({ x: jitter, y });
  }

  const allPoints = [...top, ...right, ...bottom, ...left];
  const outlinePath =
    allPoints
      .map(
        (pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
      )
      .join(" ") + " Z";

  const tailStartX = width * 0.24;
  const tailTipX = tailStartX - tailWidth * 0.38;
  const tailEndX = tailStartX + tailWidth;
  const baseY = height - 4;
  const tipY = height + tailHeight;

  const tailPath = [
    `M ${tailStartX.toFixed(1)} ${baseY.toFixed(1)}`,
    `L ${tailTipX.toFixed(1)} ${tipY.toFixed(1)}`,
    `L ${tailEndX.toFixed(1)} ${baseY.toFixed(1)}`,
    "Z",
  ].join(" ");

  return { outlinePath, tailPath };
}

function buildScrapRectPath(
  width: number,
  height: number,
  seed: number
): string {
  const rand = createSeededRandom(seed);
  const stepsX = 24;
  const stepsY = 12;
  const pts: Point[] = [];

  for (let i = 0; i <= stepsX; i++) {
    const x = (i / stepsX) * width;
    const y = i === 0 || i === stepsX ? 0 : (rand() - 0.5) * 14;
    pts.push({ x, y });
  }
  for (let i = 1; i < stepsY; i++) {
    const x = width + (rand() - 0.5) * 12;
    const y = (i / stepsY) * height;
    pts.push({ x, y });
  }
  for (let i = stepsX; i >= 0; i--) {
    const x = (i / stepsX) * width;
    const y = height + (rand() - 0.5) * 14;
    pts.push({ x, y });
  }
  for (let i = stepsY - 1; i > 0; i--) {
    const x = (rand() - 0.5) * 12;
    const y = (i / stepsY) * height;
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

export const TornPaperSpeechBoxV01: React.FC<TornPaperSpeechBoxProps> = ({
  badge = "EDITOR'S NOTE",
  headline = "Worth saying out loud.",
  subtext = "Hand-torn callout frame engineered for clean 4K chroma keying.",
  seed = 4091,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardWidth = 1960;
  const cardHeight = 680;
  const svgWidth = cardWidth + 140;
  const svgHeight = cardHeight + 220;
  const offsetX = 70;
  const offsetY = 50;

  const geometry = useMemo(() => {
    const bubble = buildDeckleSpeechBubblePath(cardWidth, cardHeight, seed);
    const backing = buildScrapRectPath(cardWidth + 40, cardHeight + 24, seed + 77);
    const tape = buildScrapRectPath(340, 74, seed + 193);
    return { bubble, backing, tape };
  }, [seed]);

  const entrySpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.9 },
  });

  const backingSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 20, stiffness: 105, mass: 1.0 },
  });

  const exitProgress = interpolate(
    frame,
    [durationInFrames - 45, durationInFrames - 6],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const inkProgress = interpolate(frame, [14, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const tapeProgress = interpolate(frame, [10, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  const badgeOpacity = interpolate(frame, [26, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineOpacity = interpolate(frame, [34, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtextOpacity = interpolate(frame, [48, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const microBreath = Math.sin((frame / fps) * Math.PI * 1.1) * 0.18;

  const baseTranslateY =
    interpolate(entrySpring, [0, 1], [110, 0]) + exitProgress * -260;
  const baseScale =
    interpolate(entrySpring, [0, 1], [0.92, 1]) * (1 - exitProgress * 0.08);
  const baseRotate =
    interpolate(entrySpring, [0, 1], [-2.2, -0.4]) +
    microBreath +
    exitProgress * 4.5;
  const masterOpacity = interpolate(
    frame,
    [0, 6, durationInFrames - 10, durationInFrames],
    [0.98, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const backingTranslateX = interpolate(backingSpring, [0, 1], [-48, -18]);
  const backingTranslateY = interpolate(backingSpring, [0, 1], [36, 22]);
  const backingRotate = interpolate(backingSpring, [0, 1], [-4.2, -1.8]);

  const headlineY = interpolate(frame, [34, 58], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const subtextY = interpolate(frame, [48, 72], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const strokeDash = 5200;
  const strokeOffset = strokeDash * (1 - inkProgress);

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
          position: "relative",
          width: svgWidth,
          height: svgHeight,
          opacity: masterOpacity,
          transform: `translateY(${baseTranslateY}px) scale(${baseScale}) rotate(${baseRotate}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg
          width={svgWidth}
          height={svgHeight}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <defs>
            <pattern
              id="paperFiberPattern"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="4" cy="6" r="0.9" fill="#9A8872" opacity="0.16" />
              <circle cx="17" cy="14" r="1.1" fill="#7D6B58" opacity="0.12" />
              <path
                d="M 2 20 L 9 18"
                stroke="#8E7B65"
                strokeWidth="0.7"
                opacity="0.14"
              />
            </pattern>
          </defs>

          <g
            transform={`translate(${offsetX + backingTranslateX}, ${
              offsetY + backingTranslateY
            }) rotate(${backingRotate} ${cardWidth / 2} ${cardHeight / 2})`}
          >
            <path
              d={geometry.backing}
              fill="#C8A97E"
              stroke="#6E5338"
              strokeWidth="3"
              opacity={backingSpring}
            />
          </g>

          <g transform={`translate(${offsetX}, ${offsetY})`}>
            <path
              d={geometry.bubble.tailPath}
              fill="#F7F2E7"
              stroke="#241E1A"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d={geometry.bubble.outlinePath}
              fill="#F7F2E7"
              stroke="#241E1A"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d={geometry.bubble.outlinePath}
              fill="url(#paperFiberPattern)"
            />

            <path
              d={geometry.bubble.outlinePath}
              fill="none"
              stroke="#D95D39"
              strokeWidth="4"
              strokeDasharray={strokeDash}
              strokeDashoffset={strokeOffset}
              opacity={0.75}
            />
          </g>

          <g
            transform={`translate(${offsetX + 120}, ${
              offsetY - 38
            }) rotate(-11) scale(${interpolate(tapeProgress, [0, 1], [0.85, 1])})`}
            opacity={tapeProgress}
          >
            <path
              d={geometry.tape}
              fill="#E5B95C"
              fillOpacity={0.92}
              stroke="#9C7324"
              strokeWidth="2.5"
            />
          </g>
        </svg>

        <div
          style={{
            position: "absolute",
            left: offsetX + 110,
            top: offsetY + 86,
            width: cardWidth - 220,
            height: cardHeight - 160,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
            color: "#1F1A17",
            fontFamily: "Georgia, 'Times New Roman', serif",
          }}
        >
          <div
            style={{
              opacity: badgeOpacity,
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "10px 26px",
              borderRadius: 6,
              backgroundColor: "#D95D39",
              color: "#FFFDF9",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 3.5,
              textTransform: "uppercase",
            }}
          >
            {badge}
          </div>

          <div
            style={{
              opacity: headlineOpacity,
              transform: `translateY(${headlineY}px)`,
              fontSize: 108,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -1.5,
            }}
          >
            {headline}
          </div>

          <div
            style={{
              opacity: subtextOpacity,
              transform: `translateY(${subtextY}px)`,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 40,
              fontWeight: 500,
              lineHeight: 1.32,
              color: "#4B413A",
            }}
          >
            {subtext}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default TornPaperSpeechBoxV01;