"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { hero } from "@/content/profile";
import { site } from "@/content/site";
import { EASE } from "@/components/motion";
import { GlassButton } from "@/components/glass/GlassButton";
import { CodeGlyphs } from "./CodeGlyphs";

const NAME = "Dendra";

/** Glass lens that trails the pointer (mouse) or can be dragged (touch). */
function Lens({ area }: { area: React.RefObject<HTMLElement | null> }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 20, mass: 0.6 });
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setTouch(coarse);

    const rest = () => {
      const r = el.getBoundingClientRect();
      x.set(r.width * (r.width < 768 ? 0.84 : 0.76));
      y.set(r.height * (r.width < 768 ? 0.36 : 0.3));
    };
    rest();
    sx.jump(x.get());
    sy.jump(y.get());
    if (coarse) return;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", rest);
    window.addEventListener("resize", rest);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", rest);
      window.removeEventListener("resize", rest);
    };
  }, [area, x, y, sx, sy]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ left: sx, top: sy }}
      initial={{ scale: 0.4, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.2, ease: EASE, delay: 1.1 }}
      drag={touch}
      dragConstraints={area}
      dragMomentum={false}
      className={`lens absolute z-30 size-[clamp(6rem,17vw,15rem)] -translate-x-1/2 -translate-y-1/2 ${
        touch ? "pointer-events-auto touch-none" : "pointer-events-none"
      }`}
    />
  );
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 900], [0, 180]);
  const portraitY = useTransform(scrollY, [0, 900], [0, 60]);
  const textY = useTransform(scrollY, [0, 900], [0, -60]);

  return (
    <section ref={section} id="top" aria-label="Introduction" className="relative h-[100svh] min-h-[38rem] overflow-hidden">
      {/* Restrained ambient light behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[42%] left-[36%] size-[70vmax] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(63_203_142/0.16)_0%,rgb(63_203_142/0.05)_35%,transparent_62%)] [animation:drift_18s_ease-in-out_infinite_alternate]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[8%] right-[-10%] size-[40vmax] rounded-full bg-[radial-gradient(circle,rgb(233_234_229/0.05),transparent_65%)]"
      />

      {/* Masthead, cover-style at the top */}
      <motion.h1
        style={{ y: nameY }}
        aria-label={`${NAME}, ${site.role}`}
        className="pointer-events-none absolute inset-x-0 top-[clamp(5.5rem,15svh,7.5rem)] md:top-[clamp(4.75rem,10svh,7.5rem)] z-0 flex justify-center font-display text-[46vw] leading-[0.74] font-semibold tracking-[-0.055em] text-paper [font-stretch:75%] select-none md:text-[42vw]"
      >
        {Array.from(NAME).map((ch, i) => (
          <span key={i} className="inline-block overflow-hidden pt-[0.04em]">
            <motion.span
              className="inline-block"
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.1 + i * 0.07 }}
            >
              {ch}
            </motion.span>
          </span>
        ))}
      </motion.h1>

      {/* 3D code symbols: in front of the name, behind the portrait */}
      <CodeGlyphs area={section} />

      {/* Portrait in front of the name: the head overlaps the lower half of the letters */}
      <motion.div
        style={{ y: portraitY }}
        className="pointer-events-none absolute bottom-0 left-1/2 z-10 aspect-square h-[min(84svh,175vw)] -translate-x-[54%] md:left-[47%] md:h-[84svh] md:-translate-x-1/2"
      >
        <motion.div
          className="relative size-full"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.45 }}
        >
          <Image
            src="/images/dendra-cutout.png"
            alt="Dendra speaking into a microphone"
            fill
            priority
            sizes="(min-width: 768px) 84vh, 125vw"
            className="object-contain object-bottom [filter:drop-shadow(0_30px_60px_rgb(0_0_0/0.5))]"
          />
        </motion.div>
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[62%] bg-gradient-to-t from-ink via-ink/80 to-transparent md:h-[34%] md:via-ink/70" />

      {/* Opening lines, in the open space either side of the portrait */}
      <motion.div style={{ y: textY }} className="shell absolute inset-x-0 bottom-0 z-20 grid-12 items-end pb-8 md:pb-12">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
          className="col-span-12 font-display text-[1.3rem] leading-tight tracking-tight md:col-span-3 md:text-[1.5rem]"
        >
          {site.role}
          <span className="block text-fog">{site.location.place}</span>
        </motion.p>
        <div className="col-span-12 mt-4 md:col-span-4 md:col-start-9 md:mt-0">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.65 }}
            className="max-w-[32ch] text-[1rem] leading-relaxed text-paper/85 md:text-[1.1rem]"
          >
            {hero.statement}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.8 }}
            className="mt-5 flex flex-wrap gap-3"
          >
            <GlassButton href="#work" label={hero.ctaPrimary} tone="emerald" />
            <GlassButton href="#contact" label={hero.ctaSecondary} />
          </motion.div>
        </div>
      </motion.div>

      <Lens area={section} />

    </section>
  );
}
