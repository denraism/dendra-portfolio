"use client";

import { useEffect } from "react";

/**
 * Displacement map for a lens: red encodes horizontal shift, green vertical.
 * The centre is neutral (no shift); towards the rim pixels are pulled in
 * from the middle, which reads as glass bending light at its edge.
 */
function lensMap(neutralStop: number) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'>
<defs>
<linearGradient id='r' x1='0' x2='1' y1='0' y2='0'><stop offset='0' stop-color='#ff0000'/><stop offset='1' stop-color='#000000'/></linearGradient>
<linearGradient id='g' x1='0' x2='0' y1='0' y2='1'><stop offset='0' stop-color='#00ff00'/><stop offset='1' stop-color='#000000'/></linearGradient>
<radialGradient id='m' cx='0.5' cy='0.5' r='0.5'><stop offset='${neutralStop}' stop-color='#000'/><stop offset='1' stop-color='#fff'/></radialGradient>
<mask id='k'><rect width='256' height='256' fill='url(#m)'/></mask>
</defs>
<rect width='256' height='256' fill='#808000'/>
<g mask='url(#k)'><rect width='256' height='256' fill='url(#r)'/><rect width='256' height='256' fill='url(#g)' style='mix-blend-mode:screen'/></g>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const LENS_MAP = lensMap(0.35);
const RIM_MAP = lensMap(0.7);

/**
 * SVG filters referenced by `backdrop-filter: url(#…)`. Only Chromium
 * renders them, so the `data-refraction` flag turns them on there and
 * every other browser keeps the blur-only glass.
 */
export function GlassFilters() {
  useEffect(() => {
    const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands;
    const chromium = !!brands?.some((b) => /Chromium/i.test(b.brand));
    if (chromium) document.documentElement.dataset.refraction = "on";
  }, []);

  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        <filter id="lg-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href={LENS_MAP} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="70" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="lg-rim" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href={RIM_MAP} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="24" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
