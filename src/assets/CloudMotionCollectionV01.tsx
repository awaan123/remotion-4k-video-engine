import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)});
const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{backgroundColor: "#00FF00", overflow: "hidden"}}>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet" style={{position: "absolute", inset: 0}}>{children}</svg>
  </AbsoluteFill>
);
const CloudPath = "M 110 590 C 110 520 165 470 238 478 C 254 392 340 346 420 383 C 465 278 592 250 665 335 C 733 257 860 277 892 372 C 986 341 1078 397 1084 486 C 1174 487 1235 550 1218 627 C 1202 696 1147 729 1068 729 L 265 729 C 169 729 110 674 110 590 Z";

// 01: layered cinematic cloud bank with parallax drift and internal tonal depth.
export const CloudFlow01: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 300], [-115, 105]);
  const y = Math.sin(f / 48) * 12;
  const reveal = ease(f, 0, 38);
  return <Stage>
    <defs>
      <linearGradient id="cf-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF"/><stop offset="48%" stopColor="#D9E5EF"/><stop offset="100%" stopColor="#7891A7"/></linearGradient>
      <linearGradient id="cf-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F8FCFF"/><stop offset="55%" stopColor="#D5E2EC"/><stop offset="100%" stopColor="#8CA5B9"/></linearGradient>
    </defs>
    <g opacity={reveal}>
      <g transform={"translate(" + (x * 0.38) + " " + (y - 28) + ") scale(1.35)"}>
        <path d={CloudPath} fill="url(#cf-a)" opacity="0.78"/>
        <path d="M180 590 C300 490 390 520 475 555 C580 435 710 435 790 530 C900 450 1020 475 1100 570 L1100 740 L180 740 Z" fill="#718BA4" opacity="0.28"/>
      </g>
      <g transform={"translate(" + x + " " + y + ") scale(1.22)"}>
        <path d={CloudPath} fill="url(#cf-b)"/>
        <path d="M220 570 C300 465 400 455 480 510 M560 365 C635 310 715 330 755 385 M850 405 C925 360 1005 395 1035 455" fill="none" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" opacity="0.58"/>
        <path d="M220 635 C400 690 850 700 1110 625" fill="none" stroke="#647F98" strokeWidth="24" strokeLinecap="round" opacity="0.18"/>
      </g>
    </g>
  </Stage>;
};

// 02: dreamy cloudlets with soft lavender-blue underside and independent floating motion.
export const DreamCloud01: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 43) * 25;
  const b = Math.cos(f / 57) * 20;
  const c = Math.sin(f / 68 + 1.2) * 18;
  const op = ease(f, 0, 30);
  return <Stage>
    <defs>
      <linearGradient id="dc" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF"/><stop offset="60%" stopColor="#F4F3FF"/><stop offset="100%" stopColor="#C9D0EF"/></linearGradient>
      <linearGradient id="dc2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF"/><stop offset="100%" stopColor="#D8E7FA"/></linearGradient>
    </defs>
    <g opacity={op}>
      <g transform={"translate(" + (a - 30) + " " + (-b) + ") scale(0.86)"}>
        <path d={CloudPath} fill="url(#dc)"/>
        <path d="M240 520 C300 430 400 425 465 470 M560 390 C635 325 730 345 765 410 M850 425 C930 380 1010 420 1040 480" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" opacity="0.8"/>
      </g>
      <g transform={"translate(" + (b + 340) + " " + (c + 130) + ") scale(0.53)"} opacity="0.94">
        <path d={CloudPath} fill="url(#dc2)"/>
      </g>
      <g transform={"translate(" + (c + 1000) + " " + (-a * 0.55 + 45) + ") scale(0.39)"} opacity="0.83">
        <path d={CloudPath} fill="url(#dc)"/>
      </g>
    </g>
  </Stage>;
};

// 03: rising storm tower, slate layers and two brief lightning accents.
export const StormRise01: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [0, 210], [205, -8], {...clamp, easing: Easing.out(Easing.cubic)});
  const op = ease(f, 0, 42);
  const flash = ((f >= 128 && f <= 135) || (f >= 218 && f <= 223)) ? (f % 2 ? 0.62 : 1) : 0;
  return <Stage>
    <defs>
      <linearGradient id="sr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#AEBBC8"/><stop offset="34%" stopColor="#58697D"/><stop offset="100%" stopColor="#1C293A"/></linearGradient>
      <linearGradient id="sr2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#75869A"/><stop offset="100%" stopColor="#263548"/></linearGradient>
    </defs>
    <g opacity={op} transform={"translate(0 " + rise + ")"}>
      <path d="M270 825 C175 760 210 655 300 630 C280 530 380 460 470 505 C500 390 615 350 700 420 C745 280 900 250 980 370 C1070 290 1200 330 1230 440 C1350 400 1450 470 1440 575 C1550 575 1610 665 1570 750 C1530 820 1450 850 1370 850 L410 850 C340 850 300 845 270 825 Z" fill="url(#sr)"/>
      <path d="M310 735 C390 650 465 665 525 690 C585 600 665 585 730 630 C810 530 920 525 990 600 C1080 535 1180 570 1220 650 C1320 620 1400 670 1420 735 C1320 820 1200 835 1080 835 L470 835 C390 825 345 790 310 735 Z" fill="url(#sr2)" opacity="0.95"/>
      <path d="M500 510 C550 435 610 440 660 475 M780 400 C830 335 910 345 955 400 M1080 430 C1130 390 1180 410 1205 455" fill="none" stroke="#E3EDF5" strokeWidth="12" strokeLinecap="round" opacity="0.34"/>
    </g>
    <g opacity={flash}>
      <path d="M1005 470 L935 610 L1000 600 L948 750 L1080 565 L1015 580 L1060 470 Z" fill="#F7FCFF" stroke="#C8E8FF" strokeWidth="7" strokeLinejoin="round"/>
    </g>
  </Stage>;
};

// 04: playful dimensional cloud with rounded lobes, clear contour and buoyant motion.
export const PuffyPop01: React.FC = () => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 15) * 12;
  const s = interpolate(f, [0, 18, 34], [0.82, 1.045, 1], {...clamp, easing: Easing.out(Easing.back(1.1))});
  const r = Math.sin(f / 47) * 1.2;
  return <Stage>
    <defs>
      <linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF"/><stop offset="58%" stopColor="#F2FAFF"/><stop offset="100%" stopColor="#A7D6F3"/></linearGradient>
      <linearGradient id="ppside" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#B7E7FF"/><stop offset="100%" stopColor="#4F91C0"/></linearGradient>
    </defs>
    <g transform={"translate(0 " + bob + ") translate(960 560) rotate(" + r + ") scale(" + s + ") translate(-960 -560)"}>
      <path d="M475 690 C385 690 325 625 325 540 C325 455 390 390 475 390 C500 285 595 220 695 248 C750 145 890 140 960 245 C1045 180 1170 220 1195 325 C1295 310 1375 385 1375 485 C1455 510 1490 600 1450 670 C1415 725 1365 750 1295 750 L475 750 C405 750 365 725 340 685 Z" fill="url(#ppside)" stroke="#276A98" strokeWidth="18" strokeLinejoin="round"/>
      <path d="M455 650 C375 650 335 595 342 525 C350 455 405 415 475 418 C495 320 585 275 675 295 C735 200 860 195 925 288 C1005 225 1115 255 1148 352 C1245 335 1325 395 1325 485 C1405 510 1435 585 1400 645 C1370 690 1325 708 1270 708 L475 708 C420 708 385 685 360 650 Z" fill="url(#pp)" stroke="#FFFFFF" strokeWidth="9" strokeLinejoin="round"/>
      <path d="M500 345 C550 280 620 275 670 305 M770 270 C820 230 880 245 910 285 M1035 310 C1080 280 1135 305 1150 350" fill="none" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" opacity="0.9"/>
    </g>
  </Stage>;
};

// 05: flowing high-altitude wisps. Separate ribbons travel in opposing lanes.
export const WispyDrift01: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 300;
  const x = interpolate(f, [0, 300], [-180, 180]);
  const p = t * Math.PI * 2;
  const op = ease(f, 0, 24);
  return <Stage>
    <defs>
      <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.04"/><stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.9"/><stop offset="68%" stopColor="#DCEBFA" stopOpacity="0.72"/><stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.03"/></linearGradient>
    </defs>
    <g opacity={op}>
      <g transform={"translate(" + (x * 0.72) + " " + (Math.sin(p) * 24) + ")"}>
        <path d="M-150 480 C170 330 330 650 620 495 C900 346 1040 390 1260 500 C1450 596 1640 495 2070 365" fill="none" stroke="url(#wd)" strokeWidth="76" strokeLinecap="round"/>
        <path d="M-120 515 C170 402 350 675 638 528 C900 395 1080 423 1280 526 C1510 644 1700 540 2070 425" fill="none" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" opacity="0.42"/>
      </g>
      <g transform={"translate(" + (-x * 0.46) + " " + (Math.cos(p + 1) * 32) + ")"}>
        <path d="M-100 675 C240 535 420 770 730 660 C1010 560 1200 600 1430 682 C1640 755 1800 660 2040 585" fill="none" stroke="url(#wd)" strokeWidth="48" strokeLinecap="round" opacity="0.68"/>
        <path d="M-100 700 C250 580 420 800 730 690 C1030 586 1220 630 1430 710 C1650 785 1810 700 2040 615" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
      </g>
      <g transform={"translate(" + (x * 0.3) + " " + (Math.sin(p + 2) * 18 - 90) + ")"}>
        <path d="M-120 440 C180 345 390 485 620 405 C870 320 1030 350 1260 440 C1510 540 1730 430 2050 330" fill="none" stroke="#FFFFFF" strokeWidth="23" strokeLinecap="round" opacity="0.38"/>
      </g>
    </g>
  </Stage>;
};
