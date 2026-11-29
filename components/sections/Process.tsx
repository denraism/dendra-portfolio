"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { process } from "@/content/profile";
import { EASE } from "@/components/motion";
import { SectionHead } from "@/components/SectionHead";

/** Four stages in a row; a line fills as the section scrolls through. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="process" aria-label="How I work" data-nav-tone="light" className="bg-paper text-ink">
      <div className="shell section-pad flex flex-col gap-[clamp(3.5rem,7vw,6rem)]">
        <SectionHead title={["How I work"]} meta={`${process.length} stages`} tone="light" />

        <div className="relative">
          <div aria-hidden="true" className="absolute top-0 left-0 hidden h-px w-full bg-ink/15 lg:block">
            <motion.div style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-emerald-deep" />
          </div>
          <ol ref={ref} className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((s, i) => (
              <motion.li
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
                className="flex flex-col gap-3 border-t border-ink/15 pt-6 lg:border-t-0 lg:pt-10"
              >
                <span className="font-display text-[clamp(4.5rem,8vw,7.5rem)] leading-[0.85] font-semibold tracking-[-0.06em] text-ink/90 [font-stretch:75%] tabular-nums">
                  {s.step}
                </span>
                <h3 className="mt-2 font-display text-[2rem] leading-none tracking-tight">{s.name}</h3>
                <p className="text-ink/65">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
