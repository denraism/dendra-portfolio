"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { beyond, type BeyondItem } from "@/content/profile";
import { site } from "@/content/site";
import { EASE, RiseLines } from "@/components/motion";
import { useLocalTime } from "@/components/useLocalTime";
import { SpotifyCard } from "./SpotifyCard";

/** Where each frame sits in the spread (lg+)… */
const GRID: Record<BeyondItem["id"], string> = {
  stage: "col-span-12 sm:col-span-6 lg:col-span-5 lg:row-span-2",
  frames: "col-span-12 sm:col-span-6 lg:col-span-7",
  stories: "col-span-6 lg:col-span-3",
  home: "col-span-6 lg:col-span-4",
  events: "col-span-12 lg:col-span-7",
};

/** …and the proportion of each image. */
const SHAPE: Record<BeyondItem["id"], string> = {
  stage: "aspect-[4/5] lg:aspect-auto lg:flex-1",
  frames: "aspect-[16/10] sm:aspect-[4/5] lg:aspect-[16/9]",
  stories: "aspect-square",
  home: "aspect-square lg:aspect-[4/3]",
  events: "aspect-[16/9] lg:aspect-[21/9]",
};

function Stage({ item }: { item: BeyondItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["4%", "-3%"]);
  return (
    <div ref={ref} className="absolute inset-0 bg-ink-2 bg-[radial-gradient(110%_75%_at_50%_100%,rgb(13_107_74/0.65),transparent_62%)]">
      <motion.div style={{ y }} className="absolute inset-x-0 -bottom-[8%] h-[114%]">
        <Image
          src={item.images[0]}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-[62%_92%] transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.04]"
        />
      </motion.div>
    </div>
  );
}

function Frames({ item }: { item: BeyondItem }) {
  return (
    <Image
      src={item.images[0]}
      alt={item.alt}
      fill
      sizes="(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw"
      className="object-cover object-top transition-transform duration-[3s] ease-soft group-hover:-translate-x-[3%] group-hover:scale-[1.12]"
    />
  );
}

/** Cycles through film stills with a soft crossfade. */
function Stories({ item }: { item: BeyondItem }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % item.images.length), 2800);
    return () => window.clearInterval(id);
  }, [item.images.length]);
  return (
    <>
      <AnimatePresence initial={false}>
        <motion.div
          key={item.images[i]}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="absolute inset-0"
        >
          <Image src={item.images[i]} alt={i === 0 ? item.alt : ""} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-[50%_35%]" />
        </motion.div>
      </AnimatePresence>
      <span className="absolute right-4 bottom-4 z-10 flex gap-1" aria-hidden="true">
        {item.images.map((src, n) => (
          <span key={src} className={`h-1 rounded-full transition-all duration-500 ${n === i ? "w-5 bg-paper" : "w-1.5 bg-paper/40"}`} />
        ))}
      </span>
    </>
  );
}

/**
 * Big type at the bottom of the frame, over a photo when there is one
 * (otherwise a pattern). The home frame also shows the local time.
 */
function TypeFrame({ item }: { item: BeyondItem }) {
  const time = useLocalTime(site.location.timeZone);
  const home = item.id === "home";
  const photo = item.images[0];
  const [big, small] = item.words ?? [item.label, ""];
  return (
    <div
      className={`absolute inset-0 flex flex-col justify-end gap-2 overflow-hidden p-6 ${
        photo
          ? "bg-ink-2"
          : home
            ? "bg-[#0d3b2b] bg-[radial-gradient(rgb(233_234_229/0.09)_1px,transparent_1px)] [background-size:18px_18px]"
            : "bg-ink-2 bg-[repeating-linear-gradient(135deg,rgb(233_234_229/0.05)_0_1px,transparent_1px_14px)]"
      }`}
    >
      {photo ? (
        <>
          <Image
            src={photo}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 34vw, 50vw"
            className="object-cover object-[64%_50%] transition-transform duration-[1.8s] ease-soft group-hover:scale-[1.06]"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_23_22/0.85),rgb(20_23_22/0.35)_45%,transparent_70%)]" />
        </>
      ) : (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute size-[80%] rounded-full blur-3xl [animation:drift_14s_ease-in-out_infinite_alternate] ${
            home ? "top-[-30%] right-[-20%] bg-emerald/30" : "bottom-[-40%] left-[-10%] bg-emerald/12"
          }`}
        />
      )}
      <span className="relative font-display text-[clamp(2.6rem,1.2rem+4.5vw,5.5rem)] leading-[0.85] font-semibold tracking-[-0.05em] [font-stretch:75%] transition-[letter-spacing] duration-700 ease-soft group-hover:tracking-[-0.02em]">
        {big}
      </span>
      <span className="relative flex items-center gap-2 text-sm text-paper/70 tabular-nums">
        {home && (
          <span className="relative flex size-1.5" aria-hidden="true">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald/70" />
            <span className="relative size-1.5 rounded-full bg-emerald" />
          </span>
        )}
        {home ? `${small}, ${time ?? "--:--"} ${site.location.zoneLabel}` : small}
      </span>
    </div>
  );
}

/** A photo with large editorial type set in its dark upper area, clear of the faces. */
function PhotoWithType({ item }: { item: BeyondItem }) {
  const [big, small] = item.words ?? [item.label, ""];
  return (
    <>
      <Image
        src={item.images[0]}
        alt={item.alt}
        fill
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="object-cover object-[50%_48%] transition-transform duration-[1.6s] ease-soft group-hover:scale-[1.05]"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(95%_110%_at_0%_0%,rgb(20_23_22/0.9),rgb(20_23_22/0.45)_45%,transparent_72%)]" />
      <span className="absolute top-14 left-5 flex flex-col gap-1.5 sm:top-16 sm:left-6">
        <span className="font-display text-[clamp(2.2rem,0.8rem+4.6vw,5.5rem)] leading-[0.85] font-semibold tracking-[-0.05em] text-paper [font-stretch:75%] [text-shadow:0_2px_28px_rgb(0_0_0/0.65)] transition-[letter-spacing] duration-700 ease-soft group-hover:tracking-[-0.03em]">
          {big}
        </span>
        <span className="text-sm text-paper/70">{small}</span>
      </span>
    </>
  );
}

function Frame({ item, index }: { item: BeyondItem; index: number }) {
  const media =
    item.images.length === 0 || item.id === "home" ? (
      <TypeFrame item={item} />
    ) : item.id === "stage" ? (
      <Stage item={item} />
    ) : item.id === "stories" ? (
      <Stories item={item} />
    ) : item.words ? (
      <PhotoWithType item={item} />
    ) : (
      <Frames item={item} />
    );

  return (
    <figure className={`flex flex-col gap-2.5 ${GRID[item.id]}`}>
      <motion.div
        initial={{ clipPath: "inset(14% 10% 14% 10% round 1.75rem)", opacity: 0.4 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.75rem)", opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.3, ease: EASE, delay: (index % 3) * 0.08 }}
        className={`group relative overflow-hidden rounded-[1.75rem] ${SHAPE[item.id]}`}
      >
        {media}
        <span className="glass absolute top-3 left-3 z-10 flex h-8 items-center rounded-full px-3.5 text-xs font-medium text-paper sm:top-4 sm:left-4">
          {item.label}
        </span>
        {/* Mouse: the caption slides in as a glass pill */}
        <span
          aria-hidden="true"
          className="glass glass-refract absolute bottom-4 left-4 z-10 hidden max-w-[calc(100%-2rem)] translate-y-3 rounded-full px-4 py-2 text-sm text-paper opacity-0 transition-[opacity,translate] duration-500 ease-soft group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)]:block"
        >
          {item.caption}
        </span>
      </motion.div>
      {/* Touch: a quiet caption under the image (screen readers always get it) */}
      <figcaption className="px-1 text-sm text-fog [@media(hover:hover)]:sr-only">{item.caption}</figcaption>
    </figure>
  );
}

export function BeyondCode() {
  const items = beyond.items as BeyondItem[];
  const [stage, frames, stories, home, events] = items;

  return (
    <section id="beyond" aria-label="Beyond the screen" className="section-pad overflow-x-clip border-t border-line">
      <div className="shell flex flex-col gap-[clamp(3rem,6vw,5rem)]">
        <RiseLines lines={beyond.title} className="font-display text-[clamp(3.5rem,1.4rem+8.5vw,9.5rem)] leading-[0.9] tracking-[-0.05em]" />

        <div className="grid-12 gap-y-4 lg:gap-y-6">
          <Frame item={stage} index={0} />
          <Frame item={frames} index={1} />
          <Frame item={stories} index={2} />
          <Frame item={home} index={3} />
          <Frame item={events} index={4} />
          <div className="col-span-12 mt-6 flex flex-col gap-8 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-end lg:pl-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
              className="lede max-w-[16ch]"
            >
              {beyond.intro}
            </motion.p>
            <SpotifyCard />
          </div>
        </div>
      </div>
    </section>
  );
}
