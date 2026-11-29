"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { areas, stack } from "@/content/profile";
import { EASE } from "@/components/motion";

/** Big typographic labels; the tools behind each one appear on hover or tap. */
function AreaWords() {
  const [open, setOpen] = useState<string | null>(null);

  const current = areas.find((a) => a.name === open);

  return (
    <div className="flex flex-col gap-6">
    <ul className="display-xl" aria-label="Areas I’m exploring">
      {areas.map((a, i) => {
        const active = open === a.name;
        return (
          <li key={a.name} className="relative inline">
            <button
              type="button"
              aria-expanded={active}
              onMouseEnter={() => setOpen(a.name)}
              onMouseLeave={() => setOpen(null)}
              onFocus={() => setOpen(a.name)}
              onBlur={() => setOpen(null)}
              onClick={() => setOpen(active ? null : a.name)}
              className={`inline text-left transition-colors duration-500 ${active ? "text-emerald" : open ? "text-paper/25" : "text-paper"}`}
            >
              {a.name}
              {i < areas.length - 1 && (
                <span aria-hidden="true" className="text-smoke/60">
                  {"\u00a0/"}
                </span>
              )}
            </button>
            {i < areas.length - 1 ? " " : ""}
            <AnimatePresence>
              {active && (
                <motion.span
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="glass glass-refract pointer-events-none absolute top-[calc(100%+0.4rem)] left-0 z-20 hidden gap-1.5 rounded-full p-1.5 font-sans text-sm tracking-normal whitespace-nowrap text-paper md:flex"
                >
                  {a.tools.map((t) => (
                    <span key={t} className="rounded-full bg-white/8 px-3 py-1.5">
                      {t}
                    </span>
                  ))}
                </motion.span>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
      <p className="flex min-h-9 flex-wrap gap-1.5 text-sm md:hidden" aria-live="polite">
        {current
          ? current.tools.map((t) => (
              <span key={t} className="glass rounded-full px-3 py-1.5">
                {t}
              </span>
            ))
          : <span className="py-1.5 text-fog">Tap an area to see the tools.</span>}
      </p>
    </div>
  );
}

/** A slow strip of the tools used in real projects. */
function StackStrip() {
  const items = [...stack, ...stack];
  return (
    <div className="relative overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-label="Tools">
      <motion.ul
        className="flex w-max gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {items.map((t, i) => (
          <li key={i} aria-hidden={i >= stack.length} className="flex items-center gap-10 font-display text-2xl tracking-tight text-paper/60">
            {t}
            <span className="size-1.5 rounded-full bg-emerald/60" aria-hidden="true" />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

export function Areas() {
  return (
    <section id="areas" aria-label="Areas I’m exploring" className="section-pad overflow-x-clip pt-0">
      <div className="shell flex flex-col gap-14">
        <p className="text-sm text-fog">Areas I’m exploring</p>
        <AreaWords />
      </div>
      <div className="mt-[clamp(4rem,8vw,7rem)]">
        <StackStrip />
      </div>
    </section>
  );
}
