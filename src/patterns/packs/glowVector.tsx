import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {GLOW_ASSETS} from "./glowData";
import {GLOW_SCENES} from "./glowScenes";

/** Serialises every vector asset to a standalone SVG string (transparent background, plain paths and gradients). */
export const vectorFiles = (): {name: string; svg: string}[] =>
  GLOW_ASSETS.filter((a) => a.kind === "vector").map((a) => {
    const px = a.o.art as number;
    const hpx = Math.round((a.h * px) / a.w);
    const body = renderToStaticMarkup(<>{GLOW_SCENES[a.scene](a, 0)}</>);
    return {
      name: a.id + ".svg",
      svg: '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + a.w + " " + a.h + '" width="' + px + '" height="' + hpx + '">' + body + "</svg>\n",
    };
  });
