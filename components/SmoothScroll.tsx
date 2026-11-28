"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

type Ctx = { scrollTo: (target: string | number) => void };

const ScrollCtx = createContext<Ctx>({ scrollTo: () => {} });

export const useSmoothScroll = () => useContext(ScrollCtx);

/** Offset so anchored sections clear the floating nav. */
const NAV_OFFSET = -24;

/** Lenis on the window, plus a scrollTo that every link can use. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ lerp: 0.09, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    setLenis(instance);
    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (lenis) {
        lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : NAV_OFFSET, duration: 1.5 });
        return;
      }
      if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
      else document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [lenis],
  );

  const value = useMemo(() => ({ scrollTo }), [scrollTo]);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollCtx.Provider value={value}>{children}</ScrollCtx.Provider>
    </MotionConfig>
  );
}
