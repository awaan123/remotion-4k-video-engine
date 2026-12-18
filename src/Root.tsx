import React from "react";
import {Composition} from "remotion";
import {Video} from "./Video";
import {AnimatedSuccessCheckmarkV01} from "./assets/AnimatedSuccessCheckmarkV01";
import {LuxuryPedestalRevealV01} from "./assets/LuxuryPedestalRevealV01";
import {LuxurySaleEmblemV01} from "./assets/LuxurySaleEmblemV01";
import {RightDirectionalArrowLoop} from "./assets/RightDirectionalArrowLoop";
import {ClockRapid01} from "./assets/ClockRapid01";
import {ClockRapid04} from "./assets/ClockRapid04";
import {ClockRapid02} from "./assets/ClockRapid02";
import {ClockRapid03} from "./assets/ClockRapid03";
import {ClockRapid05} from "./assets/ClockRapid05";
import {CircleHighlightV01} from "./assets/CircleHighlightV01";
import {PointerCalloutV01} from "./assets/PointerCalloutV01";
import {CornerBracketCalloutV01} from "./assets/CornerBracketCalloutV01";
import {DoubleArrowCompareV01} from "./assets/DoubleArrowCompareV01";
import {
  CloudFlow01,
  DreamCloud01,
  StormRise01,
  PuffyPop01,
  WispyDrift01,
} from "./assets/CloudMotionCollectionV01";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="AnimatedSuccessCheckmarkV01" component={AnimatedSuccessCheckmarkV01} durationInFrames={150} fps={30} width={3840} height={2160} />
      <Composition id="LuxuryPedestalRevealV01" component={LuxuryPedestalRevealV01} durationInFrames={180} fps={30} width={3840} height={2160} />
      <Composition id="LuxurySaleEmblemV01" component={LuxurySaleEmblemV01} durationInFrames={180} fps={30} width={3840} height={2160} />
      <Composition id="Main" component={Video} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="RightDirectionalArrowLoop" component={RightDirectionalArrowLoop} durationInFrames={150} fps={30} width={3840} height={2160} />
      <Composition id="ClockRapid01" component={ClockRapid01} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="ClockRapid04" component={ClockRapid04} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="ClockRapid02" component={ClockRapid02} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="ClockRapid03" component={ClockRapid03} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="ClockRapid05" component={ClockRapid05} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="PointerCalloutV01" component={PointerCalloutV01} durationInFrames={240} fps={30} width={3840} height={2160} />
      <Composition id="CornerBracketCalloutV01" component={CornerBracketCalloutV01} durationInFrames={240} fps={30} width={3840} height={2160} />
      <Composition id="DoubleArrowCompareV01" component={DoubleArrowCompareV01} durationInFrames={240} fps={30} width={3840} height={2160} />
      <Composition id="CircleHighlightV01" component={CircleHighlightV01} durationInFrames={240} fps={30} width={3840} height={2160} />

      <Composition id="CloudFlow01" component={CloudFlow01} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="DreamCloud01" component={DreamCloud01} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="StormRise01" component={StormRise01} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="PuffyPop01" component={PuffyPop01} durationInFrames={300} fps={30} width={3840} height={2160} />
      <Composition id="WispyDrift01" component={WispyDrift01} durationInFrames={300} fps={30} width={3840} height={2160} />
    </>
  );
};
