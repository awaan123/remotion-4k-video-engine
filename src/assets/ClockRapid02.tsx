import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";

const GREEN = "#00FF00";
const CX = 960;
const CY = 540;

const Dial: React.FC = () => {
  const indices = Array.from({length: 60}, (_, i) => {
    const a = (i * 6 * Math.PI) / 180;
    const major = i % 5 === 0;
    const r1 = major ? 365 : 382;
    return {i, x1: CX + Math.sin(a) * r1, y1: CY - Math.cos(a) * r1,
      x2: CX + Math.sin(a) * 405, y2: CY - Math.cos(a) * 405, major};
  });
  return <g>
    <circle cx={CX} cy={CY} r="448" fill="#202A30"/>
    <circle cx={CX} cy={CY} r="435" fill="#D8D5CC"/>
    <circle cx={CX} cy={CY} r="421" fill="#F3F0E8"/>
    <circle cx={CX} cy={CY} r="405" fill="none" stroke="#A8A49A" strokeWidth="2"/>
    <circle cx={CX} cy={CY} r="345" fill="none" stroke="#D5D0C4" strokeWidth="2"/>
    {indices.map(t => <line key={t.i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
      stroke="#26343A" strokeWidth={t.major ? 9 : 3} strokeLinecap="butt"/>)}
    {Array.from({length:12}, (_,i) => {
      const a = i * Math.PI / 6, r = 292;
      const x = CX + Math.sin(a)*r, y = CY - Math.cos(a)*r;
      return <g key={i}>
        <circle cx={x} cy={y} r="24" fill="#26343A"/>
        <circle cx={x} cy={y} r="5" fill="#F3F0E8"/>
      </g>;
    })}
    <circle cx={CX} cy={CY} r="8" fill="#B45B42"/>
  </g>;
};

const HourHand: React.FC = () => <path d="M0 24 L-17 -128 Q-18 -162 0 -181 Q18 -162 17 -128 Z" fill="#26343A"/>;
const MinuteHand: React.FC = () => <path d="M0 27 L-10 -240 Q-9 -282 0 -310 Q9 -282 10 -240 Z" fill="#26343A"/>;

export const ClockRapid02: React.FC = () => {
  const f = useCurrentFrame();
  const hour = f * 360 / 300;
  const minute = f * 4320 / 300;
  return <AbsoluteFill style={{backgroundColor:GREEN, overflow:"hidden"}}>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet">
      <Dial/>
      <g transform={`rotate(${hour} ${CX} ${CY}) translate(${CX} ${CY})`}><HourHand/></g>
      <g transform={`rotate(${minute} ${CX} ${CY}) translate(${CX} ${CY})`}><MinuteHand/></g>
      <circle cx={CX} cy={CY} r="27" fill="#202A30"/>
      <circle cx={CX} cy={CY} r="9" fill="#B45B42"/>
    </svg>
  </AbsoluteFill>;
};
