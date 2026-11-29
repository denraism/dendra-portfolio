"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { activeContacts, site } from "@/content/site";
import { LogoMark } from "@/components/Logo";
import { Reveal, RiseLines } from "@/components/motion";
import { useLocalTime } from "@/components/useLocalTime";
import { useSmoothScroll } from "@/components/SmoothScroll";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2200);
        } catch {
          window.location.href = `mailto:${site.email}`;
        }
      }}
      className="glass glass-refract flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-medium text-paper transition-transform duration-500 ease-soft hover:-translate-y-0.5"
    >
      {copied ? <Check className="size-4 text-emerald" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

export function Contact() {
  const time = useLocalTime(site.location.timeZone);
  const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();

  return (
    <section id="contact" aria-label="Contact" className="relative scroll-mt-24 overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-30vmax] left-1/2 size-[70vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(63_203_142/0.14),transparent_62%)]"
      />
      <div className="shell section-pad relative flex flex-col gap-12">
        <RiseLines lines={["Let’s build", "something."]} className="display-xl text-[clamp(3.5rem,1.5rem+9vw,10rem)]" />

        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <a
            href={`mailto:${site.email}`}
            className="group relative w-fit font-display text-[clamp(1.3rem,0.7rem+2.6vw,2.6rem)] leading-tight tracking-tight break-all"
          >
            {site.email}
            <span aria-hidden="true" className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-emerald transition-transform duration-700 ease-soft group-hover:scale-x-100" />
          </a>
          <CopyEmail />
        </Reveal>

        <ul className="flex flex-wrap gap-2.5">
          {activeContacts.map((c, i) => (
            <Reveal as="li" key={c.label} delay={i * 0.05} y={12}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                title={c.handle}
                className="glass group flex h-12 items-center gap-2 rounded-full pr-4 pl-5 text-[0.95rem] transition-transform duration-500 ease-soft hover:-translate-y-0.5"
              >
                {c.label}
                <ArrowUpRight className="size-4 text-fog transition-transform duration-500 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald" strokeWidth={2} aria-hidden="true" />
                <span className="sr-only"> ({c.handle}, opens in a new tab)</span>
              </a>
            </Reveal>
          ))}
        </ul>

        <p className="flex items-center gap-2 text-sm text-fog tabular-nums">
          <span className="relative flex size-1.5" aria-hidden="true">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald/70" />
            <span className="relative size-1.5 rounded-full bg-emerald" />
          </span>
          {site.location.place}, {time ?? "--:--"} {site.location.zoneLabel}
        </p>
      </div>

      <footer className="relative border-t border-line">
        <div className="shell flex items-center justify-between gap-6 py-7 text-sm text-fog">
          <p className="flex items-center gap-2.5">
            <LogoMark className="size-4 text-paper" />
            <span>© {year} {site.name}</span>
          </p>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label="Back to top"
            className="glass flex size-10 items-center justify-center rounded-full text-paper transition-transform duration-500 ease-soft hover:-translate-y-0.5"
          >
            <ArrowUp className="size-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </section>
  );
}
