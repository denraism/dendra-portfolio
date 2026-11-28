"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { about } from "@/content/profile";
import { Reveal } from "@/components/motion";

function LitWord({ text, progress, range }: { text: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{text}</motion.span>;
}

/** The lede lights up word by word; a small photo sits inside the sentence. */
function Lede() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = about.lede.split(" ");
  const photoAfter = 1; // after "I’m Dendra,"

  return (
    <p ref={ref} className="lede max-w-[24ch] md:max-w-[26ch]">
      <span className="sr-only">{about.lede}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <LitWord text={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            {i === photoAfter && (
              <span className="relative mx-[0.25em] inline-block h-[0.82em] w-[1.7em] translate-y-[0.1em] overflow-hidden rounded-full bg-emerald align-baseline">
                <Image src="/images/dendra-avatar.png" alt="" fill sizes="90px" className="object-cover object-[50%_30%]" />
              </span>
            )}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </p>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad scroll-mt-24">
      <div className="shell grid-12 gap-y-14">
        <h2 id="about-title" className="running-head col-span-12 font-sans tracking-normal md:col-span-3 md:pt-3">
          About
        </h2>
        <div className="col-span-12 md:col-span-9">
          <Lede />
        </div>

        <div className="col-span-12 grid gap-10 md:col-span-9 md:col-start-4 md:grid-cols-3 md:gap-8">
          {about.paragraphs.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <h3 className="font-sans text-[0.95rem] font-medium tracking-normal text-paper">{p.title}</h3>
              <p className="mt-3 text-fog">{p.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="col-span-12 md:col-span-9 md:col-start-4">
          <h3 className="running-head font-sans tracking-normal">So far</h3>
          <ol className="mt-5 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {about.journey.map((j, i) => (
              <Reveal as="li" key={j.what} delay={i * 0.08} y={20} className="relative border-b border-line py-5 pr-6 lg:border-b-0">
                <span aria-hidden="true" className="absolute -top-[5px] left-0 size-[9px] rounded-full border border-emerald bg-ink" />
                <span className="block font-display text-2xl tracking-tight text-paper">{j.when}</span>
                <span className="mt-2 block text-[0.95rem] text-fog">{j.what}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
