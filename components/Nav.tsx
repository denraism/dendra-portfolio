"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navItems, site } from "@/content/site";
import { LogoMark } from "@/components/Logo";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { useLocalTime } from "@/components/useLocalTime";
import { EASE } from "@/components/motion";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const els = ["top", ...ids].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active === "top" ? null : active;
}

/** True while the nav floats over a section marked data-nav-tone="light". */
function useOnLight() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-tone="light"]'));
    if (!els.length) return;
    const hits = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? hits.add(e.target) : hits.delete(e.target);
        setLight(hits.size > 0);
      },
      { rootMargin: "-36px 0px -92% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return light;
}

const ids = navItems.map((n) => n.id);

/** Floating liquid-glass navigation: a pill on desktop, a pill + sheet on phones. */
export function Nav() {
  const { scrollTo } = useSmoothScroll();
  const active = useActiveSection(ids);
  const time = useLocalTime(site.location.timeZone);
  const [open, setOpen] = useState(false);
  const light = useOnLight();
  const surface = light ? "glass glass-light text-ink" : "glass glass-refract text-paper";
  const muted = light ? "text-ink/60 hover:text-ink" : "text-fog hover:text-paper";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    history.replaceState(null, "", id === "top" ? "/" : `#${id}`);
    scrollTo(id === "top" ? 0 : `#${id}`);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE, delay: 0.9 }}
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5"
    >
      {/* Desktop / tablet pill */}
      <nav aria-label="Main" className={`${surface} hidden items-center gap-1 rounded-full p-1.5 transition-[background-color,color,border-color] duration-500 md:flex`}>
        <a
          href="/"
          onClick={go("top")}
          aria-label="Dendra, back to top"
          className={`flex h-10 items-center gap-2 rounded-full pr-4 pl-3 transition-colors ${light ? "hover:text-emerald-deep" : "hover:text-emerald"}`}
        >
          <LogoMark className="size-4" />
          <span className="font-display text-[1.05rem] tracking-tight">Dendra</span>
        </a>
        <span className={`mx-1 h-5 w-px ${light ? "bg-ink/15" : "bg-line-strong"}`} aria-hidden="true" />
        <ul className="flex items-center">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="relative">
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className={`absolute inset-0 rounded-full ${light ? "bg-ink/8 shadow-[inset_0_1px_0_rgb(255_255_255/0.6)]" : "bg-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.22)]"}`}
                    aria-hidden="true"
                  />
                )}
                <a
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex h-10 items-center rounded-full px-4 text-sm transition-colors duration-300 ${
                    isActive ? (light ? "text-ink" : "text-paper") : muted
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <span className={`mx-1 h-5 w-px ${light ? "bg-ink/15" : "bg-line-strong"}`} aria-hidden="true" />
        <span className={`flex h-10 items-center gap-2 pr-4 pl-2 text-sm tabular-nums ${light ? "text-ink/60" : "text-fog"}`} title={`Local time in ${site.location.place}`}>
          <span className="relative flex size-1.5" aria-hidden="true">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald/70" />
            <span className="relative size-1.5 rounded-full bg-emerald" />
          </span>
          {site.location.short} <span className={light ? "text-ink" : "text-paper"}>{time ?? "--:--"}</span>
        </span>
      </nav>

      {/* Phone */}
      <div className="w-full md:hidden">
        <div className={`${surface} flex items-center justify-between rounded-full p-1.5 transition-colors duration-500`}>
          <a href="/" onClick={go("top")} aria-label="Dendra, back to top" className="flex h-10 items-center gap-2 pr-3 pl-3">
            <LogoMark className="size-4" />
            <span className="font-display text-[1.05rem] tracking-tight">Dendra</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-sheet"
            className={`flex h-10 items-center rounded-full px-5 text-sm font-medium ${light ? "bg-ink/10" : "bg-white/10"}`}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-sheet"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="glass mt-2 origin-top rounded-[1.75rem] p-3"
            >
              <ul>
                {navItems.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      className={`flex items-baseline justify-between rounded-2xl px-4 py-3 ${active === item.id ? "bg-white/10" : ""}`}
                    >
                      <span className="font-display text-[2rem] leading-none tracking-tight">{item.label}</span>
                      <span className="text-sm text-fog tabular-nums">0{i + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 flex items-center gap-2 border-t border-line px-4 pt-3 pb-1 text-sm text-fog tabular-nums">
                <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
                {site.location.place}, {time ?? "--:--"} {site.location.zoneLabel}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
