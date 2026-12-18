import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GREEN = "#00FF00";
const CX = 960;
const CY = 540;

const AviationDial: React.FC = () => {
  const marks = Array.from({ length: 60 }, (_, i) => {
    const angle = (i * 6 * Math.PI) / 180;
    const major = i % 5 === 0;
    const outer = 397;
    const inner = major ? 354 : 379;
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
      {/* Layered instrument-style bezel */}
      <circle cx={CX} cy={CY} r="446" fill="#263744" />
      <circle cx={CX} cy={CY} r="435" fill="#8B969D" />
      <circle cx={CX} cy={CY} r="424" fill="#354957" />
      <circle cx={CX} cy={CY} r="408" fill="#F7F8F5" />
      <circle cx={CX} cy={CY} r="399" fill="none" stroke="#B6C0C3" strokeWidth="3" />
      <circle cx={CX} cy={CY} r="337" fill="none" stroke="#D9DFDF" strokeWidth="2" />

      {marks.map((mark, i) => (
        <line
          key={i}
          x1={mark.x1}
          y1={mark.y1}
          x2={mark.x2}
          y2={mark.y2}
          stroke={mark.major ? "#1B2B35" : "#687780"}
          strokeWidth={mark.major ? 8 : 3}
          strokeLinecap="square"
        />
      ))}

      {/* Four cardinal numerals create a restrained instrument dial */}
      {[0, 3, 6, 9].map((slot) => {
        const label = slot === 0 ? "12" : String(slot);
        const angle = (slot * 30 * Math.PI) / 180;
        const radius = 292;
        return (
          <text
            key={label}
            x={CX + Math.sin(angle) * radius}
            y={CY - Math.cos(angle) * radius}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="76"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
            fill="#1B2B35"
          >
            {label}
          </text>
        );
      })}

      {/* Small luminous index blocks */}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x = CX + Math.sin(angle) * 369;
        const y = CY - Math.cos(angle) * 369;
        return <circle key={i} cx={x} cy={y} r="5" fill="#C34A3D" />;
      })}
    </g>
  );
};

const HourHand: React.FC = () => (
  <g>
    <path d="M -18 30 L -13 -155 Q 0 -192 13 -155 L 18 30 Z" fill="#263744" />
    <path d="M -5 -30 L -4 -146 Q 0 -163 4 -146 L 5 -30 Z" fill="#E9EFF0" />
  </g>
);

const MinuteHand: React.FC = () => (
  <g>
    <path d="M -13 32 L -8 -265 Q 0 -307 8 -265 L 13 32 Z" fill="#263744" />
    <path d="M -4 -48 L -3 -254 Q 0 -274 3 -254 L 4 -48 Z" fill="#E9EFF0" />
  </g>
);

export const ClockRapid04: React.FC = () => {
  const frame = useCurrentFrame();
  const hourRotation = (frame / 300) * 360;
  const minuteRotation = (frame / 300) * 4320;

  return (
    <AbsoluteFill style={{ backgroundColor: GREEN, overflow: "hidden" }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid meet"
      >
        <AviationDial />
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
        <circle cx={CX} cy={CY} r="29" fill="#263744" />
        <circle cx={CX} cy={CY} r="12" fill="#C34A3D" />
        <circle cx={CX} cy={CY} r="4" fill="#F7F8F5" />
      </svg>
    </AbsoluteFill>
  );
};
