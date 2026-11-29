"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { about } from "@/content/profile";
import { Reveal } from "@/components/motion";

function LitWord({ text, progress, range }: { text: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{text}</motion.span>;
}

/** Two sentences that light up word by word, with a small photo set into the line. */
export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = about.lede.split(" ");

  return (
    <section id="about" aria-label="About" className="section-pad scroll-mt-24">
      <div className="shell flex flex-col gap-[clamp(4rem,9vw,8rem)]">
        <p ref={ref} className="display-l max-w-[18ch]">
          <span className="sr-only">{about.lede}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <span key={i}>
                <LitWord text={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
                {i === 1 && (
                  <span className="relative mx-[0.2em] inline-block h-[0.78em] w-[1.6em] translate-y-[0.08em] overflow-hidden rounded-full bg-emerald align-baseline">
                    <Image src="/images/dendra-avatar.png" alt="" fill sizes="120px" className="object-cover object-[50%_35%]" />
                  </span>
                )}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        </p>

        <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4" aria-label="So far">
          {about.journey.map((j, i) => (
            <Reveal as="li" key={j.what} delay={i * 0.07} y={16} className="relative flex items-baseline justify-between gap-4 border-b border-line py-5 pr-6 lg:block lg:border-b-0">
              <span aria-hidden="true" className="absolute -top-[5px] left-0 size-[9px] rounded-full border border-emerald bg-ink" />
              <span className="font-display text-2xl tracking-tight lg:block">{j.when}</span>
              <span className="text-sm text-fog lg:mt-2 lg:block">{j.what}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
