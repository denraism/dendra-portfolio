"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { now } from "@/content/profile";
import { EASE, RiseLines } from "@/components/motion";

/** Asymmetric indents for the index (lg+), so the list reads like a journal page, not a table. */
const INDENT = ["lg:pl-0", "lg:pl-[12%]", "lg:pl-[4%]", "lg:pl-[20%]", "lg:pl-[8%]", "lg:pl-[26%]", "lg:pl-[2%]"];

export function Now() {
  const [active, setActive] = useState(0);

  return (
    <section id="now" aria-label="Currently exploring" className="section-pad">
      <div className="shell grid-12 gap-y-14">
        {/* Intro column */}
        <div className="col-span-12 lg:col-span-4">
          <div className="flex flex-col gap-6 lg:sticky lg:top-32">
            <p className="flex items-center gap-2.5 text-xs font-medium tracking-[0.16em] text-fog">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald/70" />
                <span className="relative size-1.5 rounded-full bg-emerald" />
              </span>
              {now.date}
            </p>
            <RiseLines lines={now.title} className="display-l" />
            <p className="max-w-[30ch] text-fog">{now.intro}</p>
            <p className="hidden text-sm text-smoke tabular-nums lg:block" aria-hidden="true">
              {String(active + 1).padStart(2, "0")} / {String(now.topics.length).padStart(2, "0")}
            </p>
          </div>
        </div>

        {/* Topic index */}
        <ul className="col-span-12 border-b border-line lg:col-span-8" aria-label="Topics">
          {now.topics.map((t, i) => {
            const on = active === i;
            return (
              <motion.li
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.05 }}
                className="border-t border-line"
              >
                <button
                  type="button"
                  aria-expanded={on}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group flex w-full flex-wrap items-center gap-x-6 gap-y-3 py-5 text-left md:py-6 ${INDENT[i]}`}
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      aria-hidden="true"
                      className={`size-2 shrink-0 translate-y-[-0.35em] rounded-full transition-all duration-500 ${
                        on ? "scale-100 bg-emerald shadow-[0_0_14px_rgb(63_203_142/0.8)]" : "scale-75 bg-smoke"
                      }`}
                    />
                    <span
                      className={`font-display text-[clamp(1.9rem,1rem+2.6vw,3.6rem)] leading-[1] tracking-[-0.035em] transition-[color,translate] duration-500 ease-soft ${
                        on ? "translate-x-2 text-paper" : "text-paper/35 group-hover:text-paper/70"
                      }`}
                    >
                      {t.name}
                    </span>
                  </span>

                  {!on && <span className="sr-only">{t.note}</span>}
                  {/* One glass note that travels to the active topic */}
                  <span className={`ml-auto md:min-h-10 ${on ? "" : "hidden md:block"}`} aria-hidden={!on}>
                    {on && (
                        <motion.span
                          layoutId="now-note"
                          transition={{ type: "spring", stiffness: 260, damping: 30 }}
                          className="glass glass-refract inline-flex h-10 items-center rounded-full px-4 text-sm text-paper"
                        >
                          <motion.span
                            key={t.name}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, ease: EASE, delay: 0.08 }}
                          >
                            {t.note}
                          </motion.span>
                        </motion.span>
                      )}
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
