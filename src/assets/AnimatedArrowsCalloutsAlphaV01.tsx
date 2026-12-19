import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

type Kind =
  | "CurvedArrow" | "StraightArrow" | "DoubleArrow" | "CircleTrace"
  | "BoxTrace" | "CornerFocus" | "LeaderCallout" | "NumberPin"
  | "Magnifier" | "TargetPulse" | "UnderlineSweep" | "DashedConnector"
  | "StepSequence" | "CheckPointer" | "Crosshair" | "RoundedHighlight"
  | "ChevronArrow" | "MeasureBracket" | "FocusRing" | "AnnotationPin";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)});

const palettes = [
  {ink: "#14213D", accent: "#38BDF8", light: "#FFFFFF"},
  {ink: "#202124", accent: "#F5B942", light: "#FFF8E8"},
  {ink: "#25133D", accent: "#C4A1FF", light: "#FFFFFF"},
  {ink: "#102A2A", accent: "#48D6B5", light: "#F0FFFA"},
  {ink: "#252525", accent: "#FF6B6B", light: "#FFFFFF"},
];

const OverlayArt: React.FC<{kind: Kind; palette?: number}> = ({kind, palette = 0}) => {
  const f = useCurrentFrame();
  const p = ease(f, 4, 68);
  const settle = ease(f, 65, 96);
  const fade = interpolate(f, [265, 299], [1, 0], clamp);
  const pulse = 0.5 + 0.5 * Math.sin((f - 100) * Math.PI / 24);
  const c = palettes[palette % palettes.length];
  const dash = `${Math.max(0.0001, p)} 1`;
  const stroke = (d: string, width = 16, color = c.accent, opacity = 1) => (
    <path d={d} fill="none" stroke={c.ink} strokeWidth={width + 12}
      strokeLinecap="round" strokeLinejoin="round" opacity={opacity}
      pathLength={1} strokeDasharray={dash}/>
  );
  const inner = (d: string, width = 9, color = c.accent, opacity = 1) => (
    <path d={d} fill="none" stroke={color} strokeWidth={width}
      strokeLinecap="round" strokeLinejoin="round" opacity={opacity}
      pathLength={1} strokeDasharray={dash}/>
  );
  const node = (x: number, y: number, r = 18) => (
    <g>
      <circle cx={x} cy={y} r={r + 8} fill={c.ink}/>
      <circle cx={x} cy={y} r={r} fill={c.light} stroke={c.accent} strokeWidth={7}/>
    </g>
  );

  let art: React.ReactNode = null;
  switch (kind) {
    case "CurvedArrow": {
      const d = "M 430 760 C 520 390 820 300 1190 390";
      art = <>{stroke(d, 22)}{inner(d, 12)}
        <path d="M 1150 300 L 1260 410 L 1110 455" fill="none" stroke={c.ink} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" opacity={settle}/>
        <path d="M 1150 300 L 1260 410 L 1110 455" fill="none" stroke={c.accent} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" opacity={settle}/>
        {node(430, 760, 14)}</>;
      break;
    }
    case "StraightArrow": {
      const d = "M 420 540 H 1430";
      art = <>{stroke(d, 24)}{inner(d, 13)}
        <path d="M 1320 420 L 1460 540 L 1320 660" fill="none" stroke={c.ink} strokeWidth="38" strokeLinecap="round" strokeLinejoin="round" opacity={settle}/>
        <path d="M 1320 420 L 1460 540 L 1320 660" fill="none" stroke={c.accent} strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" opacity={settle}/>
      </>;
      break;
    }
    case "DoubleArrow": {
      const d = "M 600 540 H 1320";
      art = <>{stroke(d, 22)}{inner(d, 12)}
        <path d="M 700 430 L 560 540 L 700 650 M 1220 430 L 1360 540 L 1220 650" fill="none" stroke={c.ink} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" opacity={settle}/>
        <path d="M 700 430 L 560 540 L 700 650 M 1220 430 L 1360 540 L 1220 650" fill="none" stroke={c.accent} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" opacity={settle}/>
      </>;
      break;
    }
    case "CircleTrace": {
      const d = "M 1190 330 C 1370 390 1435 520 1350 680 C 1265 835 1010 860 790 800 C 575 740 500 590 590 440 C 675 300 980 265 1190 330 Z";
      art = <>{stroke(d, 18)}{inner(d, 10)}
        <path d="M 1170 314 Q 1200 300 1230 320" stroke={c.light} strokeWidth="6" fill="none" strokeLinecap="round" opacity={settle}/></>;
      break;
    }
    case "BoxTrace": {
      art = <g opacity={fade}>
        <rect x="510" y="320" width="900" height="440" rx="30" fill="none" stroke={c.ink} strokeWidth="30" pathLength="1" strokeDasharray={dash}/>
        <rect x="510" y="320" width="900" height="440" rx="30" fill="none" stroke={c.accent} strokeWidth="14" pathLength="1" strokeDasharray={dash}/>
        <path d="M 560 370 H 820" stroke={c.light} strokeWidth="5" strokeLinecap="round" opacity={settle}/>
      </g>;
      break;
    }
    case "CornerFocus": {
      const len = 190 * p;
      const corners = [[510,310,1,1],[1410,310,-1,1],[510,770,1,-1],[1410,770,-1,-1]] as const;
      art = <>{corners.map(([x,y,sx,sy],i)=><g key={i} transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
        <path d={`M 0 ${len} L 0 0 L ${len} 0`} fill="none" stroke={c.ink} strokeWidth="28" strokeLinecap="square" strokeLinejoin="miter"/>
        <path d={`M 0 ${len} L 0 0 L ${len} 0`} fill="none" stroke={c.accent} strokeWidth="14" strokeLinecap="square" strokeLinejoin="miter"/>
      </g>)}
      <path d="M 760 290 H 1160 M 760 790 H 1160" stroke={c.light} strokeWidth="5" strokeDasharray="12 18" opacity={settle}/></>;
      break;
    }
    case "LeaderCallout": {
      const d = "M 470 730 C 640 650 700 470 900 470 L 1160 470";
      art = <>{stroke(d, 20)}{inner(d, 10)}
        <rect x="1150" y="365" width="390" height="210" rx="28" fill="none" stroke={c.ink} strokeWidth="25" opacity={settle}/>
        <rect x="1150" y="365" width="390" height="210" rx="28" fill="none" stroke={c.accent} strokeWidth="12" opacity={settle}/>
        <path d="M 1200 435 H 1480 M 1200 495 H 1400" stroke={c.light} strokeWidth="11" strokeLinecap="round" opacity={settle}/>
        {node(470,730,16)}</>;
      break;
    }
    case "NumberPin": {
      const d = "M 650 720 C 790 610 880 500 1040 420";
      art = <>{stroke(d, 18)}{inner(d, 9)}
        <circle cx="1120" cy="370" r="100" fill={c.ink} opacity={settle}/>
        <circle cx="1120" cy="370" r="82" fill={c.accent} opacity={settle}/>
        <text x="1120" y="402" textAnchor="middle" fontSize="92" fontWeight="800" fill={c.ink} opacity={settle}>01</text>
        {node(650,720,15)}</>;
      break;
    }
    case "Magnifier": {
      const scale = 0.85 + 0.15 * p;
      art = <g transform={`translate(960 520) scale(${scale}) translate(-960 -520)`}>
        <circle cx="900" cy="470" r="185" fill="none" stroke={c.ink} strokeWidth="42" opacity={settle}/>
        <circle cx="900" cy="470" r="185" fill="none" stroke={c.accent} strokeWidth="23" opacity={settle}/>
        <path d="M 1035 610 L 1240 815" stroke={c.ink} strokeWidth="58" strokeLinecap="round" opacity={settle}/>
        <path d="M 1035 610 L 1240 815" stroke={c.accent} strokeWidth="28" strokeLinecap="round" opacity={settle}/>
        <path d="M 900 385 V 555 M 815 470 H 985" stroke={c.light} strokeWidth="12" strokeLinecap="round" opacity={settle}/>
      </g>;
      break;
    }
    case "TargetPulse": {
      const r = 80 + pulse * 18;
      art = <g opacity={fade}>
        <circle cx="960" cy="540" r={r + 95 * p} fill="none" stroke={c.accent} strokeWidth="8" opacity={0.5}/>
        <circle cx="960" cy="540" r="125" fill="none" stroke={c.ink} strokeWidth="28"/>
        <circle cx="960" cy="540" r="125" fill="none" stroke={c.accent} strokeWidth="13"/>
        <circle cx="960" cy="540" r="34" fill={c.accent} stroke={c.ink} strokeWidth="12"/>
        <path d="M 960 320 V 420 M 960 660 V 760 M 740 540 H 840 M 1080 540 H 1180" stroke={c.light} strokeWidth="9" strokeLinecap="round" opacity={settle}/>
      </g>;
      break;
    }
    case "UnderlineSweep": {
      const d = "M 520 650 C 730 610 980 680 1390 600";
      art = <>{stroke(d, 22)}{inner(d, 12)}
        <path d="M 540 690 Q 940 740 1370 650" fill="none" stroke={c.light} strokeWidth="5" strokeLinecap="round" opacity={settle}/>
        <circle cx="520" cy="650" r="16" fill={c.accent} opacity={settle}/></>;
      break;
    }
    case "DashedConnector": {
      const d = "M 500 760 C 650 520 790 690 950 470 S 1240 300 1420 420";
      art = <g opacity={fade}>
        <path d={d} fill="none" stroke={c.ink} strokeWidth="24" strokeDasharray="3 32" strokeLinecap="round" pathLength="1" strokeDashoffset={1-p}/>
        <path d={d} fill="none" stroke={c.accent} strokeWidth="10" strokeDasharray="3 32" strokeLinecap="round" pathLength="1" strokeDashoffset={1-p}/>
        {node(500,760,17)}{node(950,470,17)}{node(1420,420,17)}
      </g>;
      break;
    }
    case "StepSequence": {
      const xs = [570,960,1350];
      art = <g opacity={fade}>
        <path d="M 570 540 H 1350" stroke={c.ink} strokeWidth="25" strokeLinecap="round" pathLength="1" strokeDasharray={dash}/>
        <path d="M 570 540 H 1350" stroke={c.accent} strokeWidth="11" strokeLinecap="round" pathLength="1" strokeDasharray={dash}/>
        {xs.map((x,i)=><g key={x} opacity={ease(f,20+i*18,55+i*18)}>
          <circle cx={x} cy="540" r="72" fill={c.ink}/>
          <circle cx={x} cy="540" r="57" fill={c.accent}/>
          <text x={x} y="568" textAnchor="middle" fontSize="76" fontWeight="800" fill={c.ink}>{i+1}</text>
        </g>)}
      </g>;
      break;
    }
    case "CheckPointer": {
      const d = "M 560 650 L 760 650 L 900 510 L 1190 510";
      art = <>{stroke(d, 20)}{inner(d, 10)}
        <circle cx="1290" cy="510" r="105" fill={c.ink} opacity={settle}/>
        <circle cx="1290" cy="510" r="82" fill={c.accent} opacity={settle}/>
        <path d="M 1245 510 L 1275 542 L 1340 465" fill="none" stroke={c.light} strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray={dash}/>
      </>;
      break;
    }
    case "Crosshair": {
      const rot = interpolate(f,[0,90,180,270,299],[0,45,90,135,180],clamp);
      art = <g transform={`rotate(${rot} 960 540)`} opacity={fade}>
        <circle cx="960" cy="540" r="210" fill="none" stroke={c.ink} strokeWidth="25" strokeDasharray="18 20"/>
        <circle cx="960" cy="540" r="160" fill="none" stroke={c.accent} strokeWidth="12"/>
        <path d="M 960 270 V 440 M 960 640 V 810 M 690 540 H 860 M 1060 540 H 1230" stroke={c.light} strokeWidth="12" strokeLinecap="round"/>
        <circle cx="960" cy="540" r="26" fill={c.accent} stroke={c.ink} strokeWidth="10"/>
      </g>;
      break;
    }
    case "RoundedHighlight": {
      const scale = interpolate(f,[0,24,54],[0.92,1.04,1],{...clamp,easing:Easing.out(Easing.back(1.1))});
      art = <g transform={`translate(960 540) scale(${scale}) translate(-960 -540)`}>
        <rect x="520" y="360" width="880" height="360" rx="180" fill="none" stroke={c.ink} strokeWidth="32" opacity={settle}/>
        <rect x="520" y="360" width="880" height="360" rx="180" fill="none" stroke={c.accent} strokeWidth="15" opacity={settle}/>
        <path d="M 660 540 H 1260" stroke={c.light} strokeWidth="5" strokeDasharray="5 18" opacity={settle}/>
      </g>;
      break;
    }
    case "ChevronArrow": {
      const d = "M 470 540 H 1340";
      art = <>{stroke(d, 22)}{inner(d, 11)}
        {[0,1,2].map((i)=><path key={i} d={`M ${1190+i*55} 430 L ${1300+i*55} 540 L ${1190+i*55} 650`} fill="none" stroke={i===2?c.accent:c.light} strokeWidth={i===2?18:10} strokeLinecap="round" strokeLinejoin="round" opacity={ease(f,25+i*10,70+i*10)}/>)}
      </>;
      break;
    }
    case "MeasureBracket": {
      const d = "M 560 430 V 650 M 1360 430 V 650 M 560 540 H 1360";
      art = <g opacity={fade}>
        <path d={d} fill="none" stroke={c.ink} strokeWidth="28" strokeLinecap="round" pathLength="1" strokeDasharray={dash}/>
        <path d={d} fill="none" stroke={c.accent} strokeWidth="12" strokeLinecap="round" pathLength="1" strokeDasharray={dash}/>
        <path d="M 560 540 L 650 485 M 560 540 L 650 595 M 1360 540 L 1270 485 M 1360 540 L 1270 595" fill="none" stroke={c.light} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity={settle}/>
        <rect x="850" y="470" width="220" height="140" rx="28" fill={c.ink} opacity={settle}/>
        <path d="M 900 540 H 1020" stroke={c.accent} strokeWidth="14" strokeLinecap="round" opacity={settle}/>
      </g>;
      break;
    }
    case "FocusRing": {
      const r = 230 + pulse * 10;
      art = <g opacity={fade}>
        <circle cx="960" cy="540" r={r} fill="none" stroke={c.ink} strokeWidth="34" strokeDasharray="24 16"/>
        <circle cx="960" cy="540" r={r} fill="none" stroke={c.accent} strokeWidth="13" strokeDasharray="24 16"/>
        <circle cx="960" cy="540" r="178" fill="none" stroke={c.light} strokeWidth="5" strokeDasharray="4 22" opacity={0.75}/>
        <path d="M 960 255 V 305 M 960 775 V 825" stroke={c.accent} strokeWidth="13" strokeLinecap="round"/>
      </g>;
      break;
    }
    case "AnnotationPin": {
      const d = "M 700 760 C 820 670 900 580 1040 440";
      art = <>{stroke(d, 18)}{inner(d, 9)}
        <path d="M 1120 270 C 1220 270 1290 345 1290 440 C 1290 555 1120 690 1120 690 C 1120 690 950 555 950 440 C 950 345 1020 270 1120 270 Z" fill={c.ink} opacity={settle}/>
        <path d="M 1120 300 C 1200 300 1260 360 1260 440 C 1260 525 1120 645 1120 645 C 1120 645 980 525 980 440 C 980 360 1040 300 1120 300 Z" fill={c.accent} opacity={settle}/>
        <circle cx="1120" cy="435" r="44" fill={c.light} opacity={settle}/>
        {node(700,760,14)}</>;
      break;
    }
  }

  return (
    <AbsoluteFill style={{backgroundColor: "transparent", overflow: "hidden"}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet"
        style={{position: "absolute", inset: 0}}>
        <g opacity={fade}>{art}</g>
      </svg>
    </AbsoluteFill>
  );
};

export const CurvedArrowAlphaV01: React.FC = () => <OverlayArt kind="CurvedArrow" palette={0}/>;
export const StraightArrowAlphaV01: React.FC = () => <OverlayArt kind="StraightArrow" palette={1}/>;
export const DoubleArrowAlphaV01: React.FC = () => <OverlayArt kind="DoubleArrow" palette={2}/>;
export const CircleTraceAlphaV01: React.FC = () => <OverlayArt kind="CircleTrace" palette={3}/>;
export const BoxTraceAlphaV01: React.FC = () => <OverlayArt kind="BoxTrace" palette={4}/>;
export const CornerFocusAlphaV01: React.FC = () => <OverlayArt kind="CornerFocus" palette={0}/>;
export const LeaderCalloutAlphaV01: React.FC = () => <OverlayArt kind="LeaderCallout" palette={1}/>;
export const NumberPinAlphaV01: React.FC = () => <OverlayArt kind="NumberPin" palette={2}/>;
export const MagnifierAlphaV01: React.FC = () => <OverlayArt kind="Magnifier" palette={3}/>;
export const TargetPulseAlphaV01: React.FC = () => <OverlayArt kind="TargetPulse" palette={4}/>;
export const UnderlineSweepAlphaV01: React.FC = () => <OverlayArt kind="UnderlineSweep" palette={0}/>;
export const DashedConnectorAlphaV01: React.FC = () => <OverlayArt kind="DashedConnector" palette={1}/>;
export const StepSequenceAlphaV01: React.FC = () => <OverlayArt kind="StepSequence" palette={2}/>;
export const CheckPointerAlphaV01: React.FC = () => <OverlayArt kind="CheckPointer" palette={3}/>;
export const CrosshairAlphaV01: React.FC = () => <OverlayArt kind="Crosshair" palette={4}/>;
export const RoundedHighlightAlphaV01: React.FC = () => <OverlayArt kind="RoundedHighlight" palette={0}/>;
export const ChevronArrowAlphaV01: React.FC = () => <OverlayArt kind="ChevronArrow" palette={1}/>;
export const MeasureBracketAlphaV01: React.FC = () => <OverlayArt kind="MeasureBracket" palette={2}/>;
export const FocusRingAlphaV01: React.FC = () => <OverlayArt kind="FocusRing" palette={3}/>;
export const AnnotationPinAlphaV01: React.FC = () => <OverlayArt kind="AnnotationPin" palette={4}/>;
