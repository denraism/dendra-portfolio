"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { about } from "@/content/profile";
import { site } from "@/content/site";
import { useLocalTime } from "@/components/useLocalTime";
import { Journey } from "./Journey";
import { LanyardBadge } from "@/components/lanyard/LanyardBadge";

function LitWord({ text, progress, range }: { text: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }}>{text}</motion.span>;
}

/** Short headline that lights up word by word as it scrolls in. */
function Headline() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const total = about.headline.join(" ").split(" ").length;
  let n = 0;
  return (
    <h2 ref={ref} className="font-display text-[clamp(3.6rem,1.4rem+8.4vw,9.5rem)] leading-[0.88] tracking-[-0.05em]">
      <span className="sr-only">{about.headline.join(" ")}</span>
      <span aria-hidden="true">
        {about.headline.map((line) => (
          <span key={line} className="block">
            {line.split(" ").map((w, i, arr) => {
              const idx = n++;
              return (
                <span key={w + idx}>
                  <LitWord text={w} progress={scrollYProgress} range={[idx / total, (idx + 1) / total]} />
                  {i < arr.length - 1 ? " " : ""}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </h2>
  );
}

/** A liquid-glass student ID on a lanyard: sways on its own, tilts toward the cursor. */
function IdCard() {
  const card = useRef<HTMLDivElement>(null);
  const time = useLocalTime(site.location.timeZone);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 140, damping: 16 });
  const sry = useSpring(ry, { stiffness: 140, damping: 16 });
  const sheenX = useTransform(sry, [-16, 16], [-10, 90]);
  const sheen = useMotionTemplate`linear-gradient(115deg, transparent ${sheenX}%, rgb(255 255 255 / 0.16) calc(${sheenX}% + 8%), rgb(140 240 195 / 0.12) calc(${sheenX}% + 14%), transparent calc(${sheenX}% + 24%))`;
  const c = about.card;

  return (
    <div className="flex justify-center [perspective:1100px]">
      <div className="flex origin-top flex-col items-center [animation:sway_7s_ease-in-out_infinite_alternate]">
        {/* Lanyard strap and clip */}
        <span
          aria-hidden="true"
          className="h-36 w-[18px] border-x border-dashed border-white/20 bg-[linear-gradient(90deg,#0a4d36,#11845c_50%,#0a4d36)] [mask-image:linear-gradient(to_bottom,transparent,#000_45%)] md:h-48"
        />
        <span aria-hidden="true" className="-mt-1 h-4 w-8 rounded-md bg-gradient-to-b from-paper/80 to-paper/40" />
        <span aria-hidden="true" className="-mt-0.5 size-5 rounded-full border-2 border-paper/60" />

        <motion.div
          ref={card}
          style={{ rotateX: srx, rotateY: sry }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = card.current!.getBoundingClientRect();
            ry.set(((e.clientX - r.left) / r.width - 0.5) * 24);
            rx.set(-((e.clientY - r.top) / r.height - 0.5) * 18);
          }}
          onPointerLeave={() => {
            rx.set(0);
            ry.set(0);
          }}
          className="glass glass-refract relative -mt-2.5 w-[min(19rem,80vw)] overflow-hidden rounded-[1.75rem] p-3.5"
        >
          {/* Slot for the clip */}
          <span aria-hidden="true" className="mx-auto mb-3 block h-2.5 w-14 rounded-full bg-ink/80 shadow-[inset_0_1px_2px_rgb(0_0_0/0.8)]" />

          <div className="relative aspect-square overflow-hidden rounded-[1.25rem] bg-emerald">
            <Image src={c.photo} alt="Dendra" fill sizes="300px" className="origin-top scale-[1.18] object-cover object-[58%_20%]" />
            <span className="glass absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-medium text-paper">Student</span>
          </div>

          <div className="flex flex-col gap-3 px-1.5 pt-4 pb-1">
            <p className="font-display text-[2rem] leading-none tracking-[-0.035em]">{c.name}</p>
            <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5 text-sm">
              {c.rows.map((row) => (
                <div key={row.label} className="contents">
                  <dt className="text-fog">{row.label}</dt>
                  <dd className="text-paper">{row.value}</dd>
                </div>
              ))}
              <dt className="text-fog">Local time</dt>
              <dd className="flex items-center gap-2 text-paper tabular-nums">
                <span className="relative flex size-1.5" aria-hidden="true">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald/70" />
                  <span className="relative size-1.5 rounded-full bg-emerald" />
                </span>
                {site.location.short}, {time ?? "--:--"}
              </dd>
            </dl>
            <div className="mt-1 flex items-end justify-between gap-4" aria-hidden="true">
              <span className="h-8 flex-1 bg-[repeating-linear-gradient(90deg,rgb(233_234_229/0.7)_0_2px,transparent_2px_4px,rgb(233_234_229/0.7)_4px_5px,transparent_5px_8px,rgb(233_234_229/0.7)_8px_11px,transparent_11px_13px)] opacity-70" />
              <span className="font-display text-lg leading-none tracking-tight text-fog">{c.since}</span>
            </div>
          </div>

          {/* Moving sheen, like light sliding across glass */}
          <motion.span aria-hidden="true" style={{ backgroundImage: sheen }} className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-screen" />
        </motion.div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-label="About" className="section-pad scroll-mt-24 overflow-x-clip">
      <div className="shell flex flex-col gap-[clamp(4rem,9vw,8rem)]">
        <div className="grid-12 items-center gap-y-6">
          <div className="pointer-events-none relative z-10 col-span-12 lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <Headline />
          </div>
          {/* Wider than its look so the badge has room to swing */}
          <div className="col-span-12 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:-mt-16">
            <LanyardBadge
              content={{
                name: about.card.name,
                photo: about.card.photo,
                tag: "Student",
                rows: [...about.card.rows, { label: "Based in", value: site.location.place }],
                year: about.card.since,
                backLine: site.role,
              }}
              fallback={<IdCard />}
            />
          </div>
        </div>
        <Journey />
      </div>
    </section>
  );
}
