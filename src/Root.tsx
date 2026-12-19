import React from "react";
import {Composition} from "remotion";
import {Video} from "./Video";
import {GreenScreenAutoRegistry} from "./assets/GreenScreenAutoRegistry";
import {UniversalProjectRegistry} from "./UniversalProjectRegistry";
import {CellularVolcanicPatternV01} from "./assets/CellularVolcanicPatternV01";
import {LayeredAmberTopographicWavesV01} from "./assets/LayeredAmberTopographicWavesV01";
import {ObsidianAngularInterferenceV01} from "./assets/ObsidianAngularInterferenceV01";
import {GraphiteRadialReliefPatternV01} from "./assets/GraphiteRadialReliefPatternV01";
import {CopperOrganicBranchingPatternV01} from "./assets/CopperOrganicBranchingPatternV01";
import {GarnetFlowingRibbonPatternV01} from "./assets/GarnetFlowingRibbonPatternV01";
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
import {CloudFlow01, DreamCloud01, StormRise01, PuffyPop01, WispyDrift01} from "./assets/CloudMotionCollectionV01";
import {PaperTextureMacroV01} from "./assets/PaperTextureMacroV01";
import {SlowPaperTearMacroV01} from "./assets/SlowPaperTearMacroV01";
import {
  TornPaperRevealV01, PaperPeelRevealV01, CrumpledPaperDropV01, LayeredPaperStackV01,
  CutoutLetterAssemblyV01, PaperStampPressV01, StickerPeelPopV01, PaperFoldUnfoldV01,
} from "./assets/PaperTornCutoutCollectionV01";
import {
  CurvedArrowAlphaV01, StraightArrowAlphaV01, DoubleArrowAlphaV01, CircleTraceAlphaV01,
  BoxTraceAlphaV01, CornerFocusAlphaV01, LeaderCalloutAlphaV01, NumberPinAlphaV01,
  MagnifierAlphaV01, TargetPulseAlphaV01, UnderlineSweepAlphaV01, DashedConnectorAlphaV01,
  StepSequenceAlphaV01, CheckPointerAlphaV01, CrosshairAlphaV01, RoundedHighlightAlphaV01,
  ChevronArrowAlphaV01, MeasureBracketAlphaV01, FocusRingAlphaV01, AnnotationPinAlphaV01,
} from "./assets/AnimatedArrowsCalloutsAlphaV01";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="AnimatedSuccessCheckmarkV01" component={AnimatedSuccessCheckmarkV01} durationInFrames={150} fps={30} width={3840} height={2160} />
      <Composition id="LuxuryPedestalRevealV01" component={LuxuryPedestalRevealV01} durationInFrames={180} fps={30} width={3840} height={2160} />
      <Composition id="LuxurySaleEmblemV01" component={LuxurySaleEmblemV01} durationInFrames={180} fps={30} width={3840} height={2160} />
      <Composition id="CellularVolcanicPatternV01" component={CellularVolcanicPatternV01} durationInFrames={450} fps={30} width={3840} height={2160} />
      <Composition id="LayeredAmberTopographicWavesV01" component={LayeredAmberTopographicWavesV01} durationInFrames={450} fps={30} width={3840} height={2160} />
      <Composition id="ObsidianAngularInterferenceV01" component={ObsidianAngularInterferenceV01} durationInFrames={450} fps={30} width={3840} height={2160} />
      <Composition id="GraphiteRadialReliefPatternV01" component={GraphiteRadialReliefPatternV01} durationInFrames={450} fps={30} width={3840} height={2160} />
      <Composition id="CopperOrganicBranchingPatternV01" component={CopperOrganicBranchingPatternV01} durationInFrames={450} fps={30} width={3840} height={2160} />
      <Composition id="GarnetFlowingRibbonPatternV01" component={GarnetFlowingRibbonPatternV01} durationInFrames={450} fps={30} width={3840} height={2160} />
      <Composition id="Main" component={Video} durationInFrames={300} fps={30} width={3840} height={2160} />
      <GreenScreenAutoRegistry />
      <UniversalProjectRegistry />
      <Composition id="SlowPaperTearMacroV01" component={SlowPaperTearMacroV01} durationInFrames={300} fps={30} width={3840} height={2160} />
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
      {[
        ["PaperTextureMacroV01", PaperTextureMacroV01],
        ["TornPaperRevealV01", TornPaperRevealV01],
        ["PaperPeelRevealV01", PaperPeelRevealV01],
        ["CrumpledPaperDropV01", CrumpledPaperDropV01],
        ["LayeredPaperStackV01", LayeredPaperStackV01],
        ["CutoutLetterAssemblyV01", CutoutLetterAssemblyV01],
        ["PaperStampPressV01", PaperStampPressV01],
        ["StickerPeelPopV01", StickerPeelPopV01],
        ["PaperFoldUnfoldV01", PaperFoldUnfoldV01],
        ["CurvedArrowAlphaV01", CurvedArrowAlphaV01],
        ["StraightArrowAlphaV01", StraightArrowAlphaV01],
        ["DoubleArrowAlphaV01", DoubleArrowAlphaV01],
        ["CircleTraceAlphaV01", CircleTraceAlphaV01],
        ["BoxTraceAlphaV01", BoxTraceAlphaV01],
        ["CornerFocusAlphaV01", CornerFocusAlphaV01],
        ["LeaderCalloutAlphaV01", LeaderCalloutAlphaV01],
        ["NumberPinAlphaV01", NumberPinAlphaV01],
        ["MagnifierAlphaV01", MagnifierAlphaV01],
        ["TargetPulseAlphaV01", TargetPulseAlphaV01],
        ["UnderlineSweepAlphaV01", UnderlineSweepAlphaV01],
        ["DashedConnectorAlphaV01", DashedConnectorAlphaV01],
        ["StepSequenceAlphaV01", StepSequenceAlphaV01],
        ["CheckPointerAlphaV01", CheckPointerAlphaV01],
        ["CrosshairAlphaV01", CrosshairAlphaV01],
        ["RoundedHighlightAlphaV01", RoundedHighlightAlphaV01],
        ["ChevronArrowAlphaV01", ChevronArrowAlphaV01],
        ["MeasureBracketAlphaV01", MeasureBracketAlphaV01],
        ["FocusRingAlphaV01", FocusRingAlphaV01],
        ["AnnotationPinAlphaV01", AnnotationPinAlphaV01],
      ].map(([id, component]) => (
        <Composition key={id as string} id={id as string} component={component as React.FC}
          durationInFrames={300} fps={30} width={3840} height={2160} />
      ))}
    </>
  );
};
