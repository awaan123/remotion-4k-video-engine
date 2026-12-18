import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GREEN = "#00FF00";
const CX = 960;
const CY = 540;

const ClockFace: React.FC = () => {
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const angle = (i * 6 * Math.PI) / 180;
    const major = i % 5 === 0;
    const outer = 390;
    const inner = major ? 355 : 372;

    return {
      x1: CX + Math.sin(angle) * inner,
      y1: CY - Math.cos(angle) * inner,
      x2: CX + Math.sin(angle) * outer,
      y2: CY - Math.cos(angle) * outer,
      major,
    };
  });

  return (
    <g>
      <circle cx={CX} cy={CY} r="440" fill="#344453" />
      <circle cx={CX} cy={CY} r="420" fill="#667482" />
      <circle cx={CX} cy={CY} r="402" fill="#FFFFFF" />

      {ticks.map((tick, i) => (
        <line
          key={i}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="#17212B"
          strokeWidth={tick.major ? 5 : 2.5}
        />
      ))}

      {Array.from({ length: 12 }, (_, i) => {
        const number = i === 0 ? 12 : i;
        const angle = (i * 30 * Math.PI) / 180;
        const radius = 315;
        const x = CX + Math.sin(angle) * radius;
        const y = CY - Math.cos(angle) * radius;

        return (
          <text
            key={number}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="57"
            fontWeight="600"
            fontFamily="Arial, sans-serif"
            fill="#111820"
          >
            {number}
          </text>
        );
      })}
    </g>
  );
};

const HourHand: React.FC = () => (
  <path
    d="M -13 25 L -10 -155 Q 0 -190 10 -155 L 13 25 Z"
    fill="#111820"
  />
);

const MinuteHand: React.FC = () => (
  <path
    d="M -9 25 L -5 -270 Q 0 -295 5 -270 L 9 25 Z"
    fill="#111820"
  />
);

const SecondHand: React.FC = () => (
  <g>
    <path d="M -3 45 L -2 -345 L 2 -345 L 3 45 Z" fill="#D52B35" />
    <circle cx="0" cy="65" r="12" fill="#D52B35" />
  </g>
);

export const ClockRapid01: React.FC = () => {
  const frame = useCurrentFrame();

  // Exactly 10 seconds at 30 fps. Each hand completes
  // an integer number of turns over the 300-frame cycle.
  const hourRotation = (frame / 300) * 360;
  const minuteRotation = (frame / 300) * 4320;
  const secondRotation = (frame / 300) * 21600;

  return (
    <AbsoluteFill style={{ backgroundColor: GREEN, overflow: "hidden" }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid meet"
      >
        <ClockFace />

        <g transform={`rotate(${hourRotation} ${CX} ${CY})`}>
          <g transform={`translate(${CX} ${CY})`}>
            <HourHand />
          </g>
        </g>

        <g transform={`rotate(${minuteRotation} ${CX} ${CY})`}>
          <g transform={`translate(${CX} ${CY})`}>
            <MinuteHand />
          </g>
        </g>

        <g transform={`rotate(${secondRotation} ${CX} ${CY})`}>
          <g transform={`translate(${CX} ${CY})`}>
            <SecondHand />
          </g>
        </g>

        <circle cx={CX} cy={CY} r="24" fill="#17212B" />
        <circle cx={CX} cy={CY} r="9" fill="#D52B35" />
      </svg>
    </AbsoluteFill>
  );
};
