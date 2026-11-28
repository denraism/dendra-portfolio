"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { now } from "@/content/profile";
import { EASE, Reveal } from "@/components/motion";

/** "Right now I'm learning …" with the subject swapping every few seconds. */
function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % now.rotating.length), 2600);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={now.rotating[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="whitespace-nowrap text-emerald [grid-area:1/1]"
        >
          {now.rotating[i]}.
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Now() {
  return (
    <section id="now" aria-label="Currently exploring" className="section-pad">
      <div className="shell grid-12 gap-y-10">
        <div className="col-span-12 flex flex-col gap-2 md:col-span-3 md:pt-4">
          <p className="running-head">Currently exploring</p>
          <p className="flex items-center gap-2 text-sm text-smoke">
            <span className="size-1.5 rounded-full bg-emerald [animation:blink_2.4s_ease-in-out_infinite]" aria-hidden="true" />
            Updated {now.updated}
          </p>
        </div>
        <h2 className="display-l col-span-12 md:col-span-9">
          Right now I’m learning <br className="hidden sm:block" />
          <Rotator />
          <span className="sr-only">{now.rotating.join(", ")}</span>
        </h2>

        <ul className="col-span-12 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:col-span-9 md:col-start-4 md:grid-cols-2">
          {now.items.map((item, i) => (
            <Reveal as="li" key={item.topic} delay={i * 0.06} y={20} className="group flex flex-col gap-2 bg-ink p-6 transition-colors duration-500 hover:bg-ink-2 md:p-8">
              <h3 className="flex items-center gap-3 font-display text-[1.45rem] tracking-tight">
                <span className="size-1.5 rounded-full bg-fog transition-colors duration-500 group-hover:bg-emerald" aria-hidden="true" />
                {item.topic}
              </h3>
              <p className="text-[0.95rem] text-fog">{item.detail}</p>
            </Reveal>
          ))}
          <li className="hidden bg-ink p-8 md:flex md:items-end">
            <p className="text-sm text-smoke">No progress bars here. Learning doesn’t fit in a percentage.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
