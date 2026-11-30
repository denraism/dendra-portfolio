"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { EASE } from "@/components/motion";

type Glyph = {
  char: string;
  /** Position in % of the hero, desktop and phone. */
  pos: { left: string; top: string };
  posSm: { left: string; top: string } | null;
  size: string;
  /** Start / end rotation (deg) of the slow idle float: x, y, z. */
  from: [number, number, number];
  to: [number, number, number];
  duration: number;
  /** How strongly it follows the mouse and the scroll (bigger = closer). */
  depth: number;
};

const GLYPHS: Glyph[] = [
  { char: "{", pos: { left: "1.5%", top: "27%" }, posSm: { left: "3%", top: "33%" }, size: "clamp(7rem,15vw,16rem)", from: [-10, 20, -8], to: [8, 34, 2], duration: 13, depth: 1 },
  { char: "/", pos: { left: "22%", top: "53%" }, posSm: null, size: "clamp(6rem,11vw,12rem)", from: [8, -24, 14], to: [-8, -10, 6], duration: 15, depth: 0.6 },
  { char: "#", pos: { left: "60%", top: "58%" }, posSm: { left: "70%", top: "45%" }, size: "clamp(6rem,10vw,11rem)", from: [16, 18, -6], to: [4, 32, 6], duration: 12, depth: 1.25 },
  { char: ">", pos: { left: "87%", top: "41%" }, posSm: null, size: "clamp(6.5rem,12vw,13rem)", from: [-12, -30, -10], to: [4, -14, -2], duration: 17, depth: 0.8 },
];

const LAYERS = 16;

/** One symbol, extruded in real CSS 3D: stacked copies receding in Z plus a lit front face. */
function Extruded({ g }: { g: Glyph }) {
  return (
    <span
      className="glyph-spin"
      style={
        {
          fontSize: g.size,
          "--rx0": `${g.from[0]}deg`,
          "--ry0": `${g.from[1]}deg`,
          "--rz0": `${g.from[2]}deg`,
          "--rx1": `${g.to[0]}deg`,
          "--ry1": `${g.to[1]}deg`,
          "--rz1": `${g.to[2]}deg`,
          "--dur": `${g.duration}s`,
        } as React.CSSProperties
      }
    >
      {Array.from({ length: LAYERS }, (_, i) => (
        <span
          key={i}
          className="glyph-layer"
          style={{
            transform: `translateZ(${-(i + 1) * 1.6}px)`,
            color: `rgb(${30 + i * 2} ${34 + i * 2} ${32 + i * 2})`,
          }}
        >
          {g.char}
        </span>
      ))}
      <span className="glyph-face">{g.char}</span>
    </span>
  );
}

function Placed({
  g,
  index,
  mx,
  my,
  scrollY,
}: {
  g: Glyph;
  index: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  scrollY: MotionValue<number>;
}) {
  // Mouse parallax and a scroll lift, both scaled by depth.
  const x = useTransform(mx, (v) => v * 26 * g.depth);
  const yMouse = useTransform(my, (v) => v * 20 * g.depth);
  const yScroll = useTransform(scrollY, [0, 900], [0, -320 * g.depth]);
  const y = useTransform(() => yMouse.get() + yScroll.get());

  return (
    <motion.div
      style={{ x, y, left: g.pos.left, top: g.pos.top, "--sm-left": g.posSm?.left, "--sm-top": g.posSm?.top } as never}
      className={`glyph absolute ${g.posSm ? "max-md:left-(--sm-left)! max-md:top-(--sm-top)!" : "max-md:hidden"}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.85 + index * 0.12 }}
        className="[transform-style:preserve-3d]"
      >
        <Extruded g={g} />
      </motion.div>
    </motion.div>
  );
}

/** Floating 3D code symbols around the masthead; they react to the mouse and lift away on scroll. */
export function CodeGlyphs({ area }: { area: React.RefObject<HTMLElement | null> }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 450, 750], [1, 0.6, 0]);

  useEffect(() => {
    const el = area.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      rawX.set((e.clientX - r.left) / r.width - 0.5);
      rawY.set((e.clientY - r.top) / r.height - 0.5);
    };
    const reset = () => {
      rawX.set(0);
      rawY.set(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, [area, rawX, rawY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none absolute inset-0 z-[5] [perspective:1000px]"
    >
      {GLYPHS.map((g, i) => (
        <Placed key={g.char} g={g} index={i} mx={mx} my={my} scrollY={scrollY} />
      ))}
    </motion.div>
  );
}
