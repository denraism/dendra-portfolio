"use client";

import { useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { makeBadgeImages, type BadgeContent } from "./badgeImages";

// three.js only loads in the browser, and only when this section mounts.
const Lanyard = dynamic(() => import("./Lanyard"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Interactive 3D ID badge on a strap: drag it around, tap to flip. Falls back to `fallback` without WebGL. */
export function LanyardBadge({ content, fallback }: { content: BadgeContent; fallback: ReactNode }) {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [images, setImages] = useState<{ front: string; back: string; strap: string } | null>(null);

  useEffect(() => {
    const ok = hasWebGL();
    setWebgl(ok);
    if (ok) makeBadgeImages(content).then(setImages);
    // content is static copy from /content; build the images once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (webgl === false) return <>{fallback}</>;

  return (
    <div className="relative h-[36rem] [mask-image:linear-gradient(to_bottom,transparent,#000_16%)] md:h-[44rem]">
      {images && (
        <Lanyard
          frontImage={images.front}
          backImage={images.back}
          strapImage={images.strap}
          cardColor="#1b1f1d"
          finish="matte"
          metal="silver"
          size={0.5}
          strapLength={0.46}
          strapWidth={0.62}
          cornerRadius={0.35}
          gravity={1}
          damping={0.55}
          breeze={0.35}
          anchor="center"
        />
      )}
      <p className="pointer-events-none absolute inset-x-0 bottom-1 text-center text-xs text-smoke">Drag the card. Tap to flip it.</p>
    </div>
  );
}
