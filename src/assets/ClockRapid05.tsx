import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";

const GREEN = "#00FF00";
const CX = 960;
const CY = 540;

const DecoDial: React.FC = () => {
  const ticks=Array.from({length:60},(_,i)=>{
    const a=i*Math.PI/30, major=i%5===0;
    const r=major?365:384;
    return {i,x1:CX+Math.sin(a)*r,y1:CY-Math.cos(a)*r,
      x2:CX+Math.sin(a)*405,y2:CY-Math.cos(a)*405,major};
  });
  return <g>
    <circle cx={CX} cy={CY} r="448" fill="#29231E"/>
    <circle cx={CX} cy={CY} r="436" fill="#B18A4A"/>
    <circle cx={CX} cy={CY} r="424" fill="#3B3027"/>
    <circle cx={CX} cy={CY} r="408" fill="#F1E6CE"/>
    <circle cx={CX} cy={CY} r="398" fill="none" stroke="#A77B38" strokeWidth="5"/>
    <circle cx={CX} cy={CY} r="342" fill="none" stroke="#B18A4A" strokeWidth="3"/>
    <circle cx={CX} cy={CY} r="330" fill="none" stroke="#D4BD91" strokeWidth="2"/>
    {ticks.map(t=><line key={t.i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
      stroke="#4A3828" strokeWidth={t.major?7:2.5}/>)}
    {Array.from({length:12},(_,i)=>{
      const a=i*Math.PI/6,r=286;
      const x=CX+Math.sin(a)*r,y=CY-Math.cos(a)*r;
      const romans=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
      return <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="central"
        fontFamily="Georgia, serif" fontSize="48" fontWeight="600" fill="#4A3828">{romans[i]}</text>;
    })}
    {Array.from({length:4},(_,i)=>{
      const a=i*Math.PI/2,r=374;
      const x=CX+Math.sin(a)*r,y=CY-Math.cos(a)*r;
      return <path key={i} d={`M ${x} ${y-10} L ${x+7} ${y} L ${x} ${y+10} L ${x-7} ${y} Z`} fill="#A77B38"/>;
    })}
  </g>;
};

const HourHand: React.FC = () => <g>
  <path d="M0 28 L-16 -135 L0 -184 L16 -135 Z" fill="#4A3828"/>
  <path d="M0 -20 L0 -145" stroke="#D8BD87" strokeWidth="5"/>
</g>;
const MinuteHand: React.FC = () => <g>
  <path d="M0 30 L-10 -255 L0 -314 L10 -255 Z" fill="#4A3828"/>
  <path d="M0 -26 L0 -277" stroke="#D8BD87" strokeWidth="4"/>
</g>;

export const ClockRapid05: React.FC = () => {
  const f=useCurrentFrame();
  const hour=f*360/300;
  const minute=f*4320/300;
  return <AbsoluteFill style={{backgroundColor:GREEN,overflow:"hidden"}}>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet">
      <DecoDial/>
      <g transform={`rotate(${hour} ${CX} ${CY}) translate(${CX} ${CY})`}><HourHand/></g>
      <g transform={`rotate(${minute} ${CX} ${CY}) translate(${CX} ${CY})`}><MinuteHand/></g>
      <circle cx={CX} cy={CY} r="30" fill="#3B3027" stroke="#B18A4A" strokeWidth="5"/>
      <circle cx={CX} cy={CY} r="9" fill="#D8BD87"/>
    </svg>
  </AbsoluteFill>;
};
