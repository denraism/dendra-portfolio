"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { areas, stack, type Area } from "@/content/profile";
import { EASE } from "@/components/motion";

/** What the floating card shows for an area. */
function Preview({ preview, compact = false }: { preview: Area["preview"]; compact?: boolean }) {
  if (preview.kind === "image") {
    return <Image src={preview.src} alt={compact ? "" : preview.alt} fill sizes={compact ? "64px" : "320px"} className="object-cover object-top" />;
  }
  if (preview.kind === "code") {
    if (compact) {
      return <span className="absolute inset-0 flex items-center justify-center bg-black/60 font-mono text-xs text-emerald">.py</span>;
    }
    return (
      <span className="absolute inset-0 flex flex-col justify-center gap-1.5 bg-black/60 px-4 font-mono text-[0.7rem] leading-snug text-paper/85">
        {preview.lines.map((l) => (
          <span key={l} className={l.startsWith("$") ? "" : "text-emerald"}>
            {l}
          </span>
        ))}
      </span>
    );
  }
  // Machine learning: a quiet dot network, nothing claimed beyond "learning"
  return (
    <span className="absolute inset-0 flex items-end bg-[radial-gradient(rgb(63_203_142/0.55)_1.5px,transparent_1.5px)] bg-ink-2 [background-size:16px_16px] p-4">
      {!compact && <span className="glass rounded-full px-3 py-1 text-xs text-paper">{preview.text}</span>}
    </span>
  );
}

/** Desktop: a glass card that follows the cursor over the list and swaps its visual per row. */
function CursorCard({ active, list }: { active: number | null; list: React.RefObject<HTMLUListElement | null> }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, [list, x, y]);

  const area = active === null ? null : areas[active];

  return (
    <motion.div
      aria-hidden="true"
      style={{ left: sx, top: sy }}
      animate={{ opacity: area ? 1 : 0, scale: area ? 1 : 0.85 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="glass pointer-events-none absolute z-20 hidden -translate-x-1/2 -translate-y-[115%] -rotate-3 rounded-[1.4rem] p-1.5 lg:block"
    >
      <div className="relative aspect-[4/3] w-[18rem] overflow-hidden rounded-[1.1rem] bg-ink-2">
        <AnimatePresence initial={false}>
          {area && (
            <motion.div
              key={area.name}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="absolute inset-0"
            >
              <Preview preview={area.preview} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function AreaList() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);

  return (
    <ul ref={list} className="relative border-b border-line" onMouseLeave={() => setActive(null)} aria-label="Areas I’m exploring">
      <CursorCard active={active} list={list} />
      {areas.map((a, i) => {
        const on = active === i;
        const dim = active !== null && !on;
        return (
          <motion.li
            key={a.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.9, ease: EASE, delay: i * 0.05 }}
            onMouseEnter={() => setActive(i)}
            className="relative border-t border-line"
          >
            <span
              aria-hidden="true"
              className={`absolute top-[-1px] left-0 h-px w-full origin-left bg-emerald transition-transform duration-700 ease-soft ${on ? "scale-x-100" : "scale-x-0"}`}
            />
            <div className="flex items-center gap-4 py-5 md:py-7">
              <h3
                className={`flex-1 font-display text-[clamp(2.1rem,1.1rem+3.6vw,5rem)] leading-[0.95] tracking-[-0.04em] transition-[color,translate] duration-500 ease-soft ${
                  on ? "translate-x-3 text-emerald" : dim ? "text-paper/25" : "text-paper"
                }`}
              >
                {a.name}
              </h3>
              {/* Phone and tablet: a small thumbnail instead of the cursor card */}
              <span aria-hidden="true" className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-line lg:hidden">
                <Preview preview={a.preview} compact />
              </span>
              <ul
                className={`hidden flex-wrap justify-end gap-x-4 gap-y-1 text-sm transition-colors duration-500 md:flex md:max-w-[16rem] ${on ? "text-paper" : "text-fog"}`}
                aria-label={`${a.name} tools`}
              >
                {a.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <p className="-mt-2 pb-5 text-sm text-fog md:hidden">{a.tools.join(", ")}</p>
          </motion.li>
        );
      })}
    </ul>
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
      <div className="shell flex flex-col gap-10">
        <div className="flex items-end justify-between gap-6">
          <p className="text-sm text-fog">Areas I’m exploring</p>
          <p className="hidden text-sm text-smoke lg:block">Hover a row</p>
        </div>
        <AreaList />
      </div>
      <div className="mt-[clamp(4rem,8vw,7rem)]">
        <StackStrip />
      </div>
    </section>
  );
}
