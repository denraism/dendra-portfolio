"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { process } from "@/content/profile";
import { EASE, RiseLines } from "@/components/motion";

/** A real sequence, so it is numbered: a sticky counter on the left, stages scrolling past on the right. */
export function Process() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.6", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const step = process[active];

  return (
    <section id="process" aria-label="How I work" data-nav-tone="light" className="bg-paper text-ink">
      <div className="shell section-pad grid-12 gap-y-10">
        <p className="running-head col-span-12 text-smoke md:col-span-3 md:pt-4">How I work</p>
        <RiseLines lines={["From a question", "to something that works"]} className="display-l col-span-12 md:col-span-9" />

        {/* Sticky counter (tablet and up) */}
        <div className="col-span-5 hidden md:block">
          <div className="sticky top-[22vh] flex flex-col gap-6">
            <div className="relative h-[clamp(9rem,16vw,15rem)] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={step.step}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="absolute inset-0 font-display text-[clamp(9rem,16vw,15rem)] leading-[0.9] font-semibold tracking-[-0.06em] [font-stretch:75%] tabular-nums"
                >
                  {step.step}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl tracking-tight">{step.name}</span>
              <span className="text-sm text-smoke">of {process.length} stages</span>
            </div>
            <div className="relative h-px w-full max-w-xs bg-ink/15" aria-hidden="true">
              <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-emerald-deep" />
            </div>
          </div>
        </div>

        <ol ref={list} className="col-span-12 md:col-span-6 md:col-start-7">
          {process.map((s, i) => (
            <li
              key={s.step}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-index={i}
              className="flex min-h-[46vh] flex-col justify-center gap-5 border-t border-ink/15 py-12 first:border-t-0 md:min-h-[62vh]"
            >
              <span className="font-display text-5xl tracking-tight text-ink/25 md:hidden">{s.step}</span>
              <h3 className="display-m">{s.name}</h3>
              <p className="max-w-[38ch] text-lg text-ink/75">{s.text}</p>
              <p className="max-w-[44ch] border-l-2 border-emerald-deep pl-4 text-[0.95rem] text-ink/70">
                <span className="font-medium text-emerald-deep">In practice. </span>
                {s.example}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
