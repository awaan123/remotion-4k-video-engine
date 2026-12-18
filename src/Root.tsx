import React from "react";
import {Composition} from "remotion";
import {Video} from "./Video";
import {CircleHighlightV01} from "./assets/CircleHighlightV01";
import {PointerCalloutV01} from "./assets/PointerCalloutV01";
import {CornerBracketCalloutV01} from "./assets/CornerBracketCalloutV01";
import {DoubleArrowCompareV01} from "./assets/DoubleArrowCompareV01";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={Video}
        durationInFrames={300}
        fps={30}
        width={3840}
        height={2160}
      />
      <Composition
        id="PointerCalloutV01"
        component={PointerCalloutV01}
        durationInFrames={240}
        fps={30}
        width={3840}
        height={2160}
      />
      <Composition
        id="CornerBracketCalloutV01"
        component={CornerBracketCalloutV01}
        durationInFrames={240}
        fps={30}
        width={3840}
        height={2160}
      />
      <Composition
        id="DoubleArrowCompareV01"
        component={DoubleArrowCompareV01}
        durationInFrames={240}
        fps={30}
        width={3840}
        height={2160}
      />
      <Composition
        id="CircleHighlightV01"
        component={CircleHighlightV01}
        durationInFrames={240}
        fps={30}
        width={3840}
        height={2160}
      />
    </>
  );
};
