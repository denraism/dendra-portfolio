"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { about, type JourneyItem } from "@/content/profile";
import { EASE } from "@/components/motion";

/** Small real visual under each milestone. Stacks fan out on hover. */
function Media({ media }: { media: JourneyItem["media"] }) {
  if (media.kind === "avatar") {
    return (
      <span className="relative block size-14 overflow-hidden rounded-full bg-emerald ring-1 ring-white/15 transition-transform duration-500 ease-soft group-hover:-rotate-6 group-hover:scale-110">
        <Image src={media.src} alt="" fill sizes="56px" className="object-cover object-[50%_30%]" />
      </span>
    );
  }
  if (media.kind === "chip") {
    return (
      <span className="glass inline-flex h-10 items-center rounded-full px-4 font-display text-lg tracking-tight transition-transform duration-500 ease-soft group-hover:-translate-y-1">
        {media.text}
      </span>
    );
  }
  const portrait = media.src.length > 2;
  return (
    <span className={`relative block ${portrait ? "h-24 w-28" : "h-20 w-44"}`}>
      {media.src.map((src, i) => {
        const mid = (media.src.length - 1) / 2;
        const off = i - mid;
        return (
          <span
            key={src}
            style={{ "--r": `${off * 7}deg`, "--x": `${off * (portrait ? 30 : 46)}px`, zIndex: i + 1 } as React.CSSProperties}
            className={`absolute top-1/2 left-1/2 -translate-1/2 overflow-hidden rounded-lg border border-white/15 shadow-[0_10px_24px_-10px_rgb(0_0_0/0.8)] transition-transform duration-700 ease-soft [rotate:calc(var(--r)*0.4)] [translate:calc(-50%+var(--x)*0.35)_-50%] group-hover:[rotate:var(--r)] group-hover:[translate:calc(-50%+var(--x))_-50%] ${
              portrait ? "aspect-[9/16] h-24" : "aspect-video h-[4.5rem]"
            }`}
          >
            <Image src={src} alt="" fill sizes="128px" className="object-cover object-top" />
          </span>
        );
      })}
    </span>
  );
}

/** "So far": a line that draws as you scroll; milestones light up when it reaches them. */
export function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.85", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });
  const items = about.journey;
  const [reached, setReached] = useState(0);

  useMotionValueEvent(fill, "change", (v) => {
    setReached(Math.min(items.length, Math.floor(v * items.length + 0.35)));
  });

  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-fog">So far</p>
      <ol ref={list} className="relative grid gap-y-10 pl-9 lg:grid-cols-4 lg:gap-x-8 lg:pl-0">
        {/* Track and fill: vertical on phones, horizontal on desktop */}
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-line lg:top-[4.6rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto">
          <motion.span style={{ scaleY: fill }} className="absolute inset-0 origin-top bg-emerald lg:hidden" />
          <motion.span style={{ scaleX: fill }} className="absolute inset-0 hidden origin-left bg-emerald lg:block" />
        </span>

        {items.map((j, i) => {
          const on = i < reached;
          const newYear = i === 0 || items[i - 1].when !== j.when;
          return (
            <motion.li
              key={j.what}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
              className="group relative flex flex-col gap-4"
            >
              <span
                className={`font-display text-[clamp(2.2rem,1.4rem+2.4vw,3.6rem)] leading-none font-semibold tracking-[-0.05em] [font-stretch:75%] transition-colors duration-700 lg:h-14 ${
                  newYear ? (on ? "text-paper" : "text-paper/30") : "hidden lg:block lg:invisible"
                }`}
              >
                {j.when}
              </span>
              {/* Node on the line */}
              <span
                aria-hidden="true"
                className={`absolute top-3 -left-9 size-[11px] rounded-full border transition-all duration-700 lg:static lg:-mt-[5px] ${
                  on ? "border-emerald bg-emerald shadow-[0_0_16px_rgb(63_203_142/0.9)]" : "border-line-strong bg-ink"
                }`}
              />
              <span className={`text-lg leading-snug transition-colors duration-700 ${on ? "text-paper" : "text-paper/45"}`}>{j.what}</span>
              <span className="self-start">
                <Media media={j.media} />
              </span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
