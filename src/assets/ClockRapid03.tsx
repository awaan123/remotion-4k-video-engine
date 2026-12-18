import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";

const GREEN = "#00FF00";
const CX = 960;
const CY = 540;

const TechnicalDial: React.FC = () => {
  const ticks = Array.from({length:60}, (_,i) => {
    const a = i * Math.PI / 30;
    const major = i % 5 === 0;
    const r1 = major ? 350 : 378;
    return {i,x1:CX+Math.sin(a)*r1,y1:CY-Math.cos(a)*r1,
      x2:CX+Math.sin(a)*402,y2:CY-Math.cos(a)*402,major};
  });
  return <g>
    <circle cx={CX} cy={CY} r="448" fill="#111820"/>
    <circle cx={CX} cy={CY} r="434" fill="#48545D"/>
    <circle cx={CX} cy={CY} r="419" fill="#17232C"/>
    <circle cx={CX} cy={CY} r="400" fill="#E8ECEB"/>
    <circle cx={CX} cy={CY} r="388" fill="none" stroke="#9CA9AA" strokeWidth="3"/>
    <circle cx={CX} cy={CY} r="330" fill="none" stroke="#B8C2C1" strokeWidth="2" strokeDasharray="4 9"/>
    {ticks.map(t=><line key={t.i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
      stroke={t.major?"#15232C":"#718087"} strokeWidth={t.major?8:3}/>)}
    {Array.from({length:12},(_,i)=>{
      const a=i*Math.PI/6, r=278;
      const x=CX+Math.sin(a)*r, y=CY-Math.cos(a)*r;
      const label=i===0?"12":String(i);
      return <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="central"
        fontFamily="Arial, sans-serif" fontSize="56" fontWeight="700" fill="#15232C">{label}</text>;
    })}
    <path d={`M ${CX-36} ${CY+365} L ${CX+36} ${CY+365}`} stroke="#D15A45" strokeWidth="8"/>
  </g>;
};

const HourHand: React.FC = () => <g>
  <path d="M0 28 L-15 -145 L0 -184 L15 -145 Z" fill="#15232C"/>
  <path d="M0 -18 L0 -150" stroke="#D9E0DF" strokeWidth="5"/>
</g>;
const MinuteHand: React.FC = () => <g>
  <path d="M0 30 L-9 -265 L0 -316 L9 -265 Z" fill="#15232C"/>
  <path d="M0 -30 L0 -278" stroke="#D9E0DF" strokeWidth="4"/>
</g>;

export const ClockRapid03: React.FC = () => {
  const f=useCurrentFrame();
  const hour=f*360/300;
  const minute=f*4320/300;
  return <AbsoluteFill style={{backgroundColor:GREEN,overflow:"hidden"}}>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet">
      <TechnicalDial/>
      <g transform={`rotate(${hour} ${CX} ${CY}) translate(${CX} ${CY})`}><HourHand/></g>
      <g transform={`rotate(${minute} ${CX} ${CY}) translate(${CX} ${CY})`}><MinuteHand/></g>
      <circle cx={CX} cy={CY} r="31" fill="#111820"/>
      <circle cx={CX} cy={CY} r="11" fill="#D15A45"/>
    </svg>
  </AbsoluteFill>;
};
