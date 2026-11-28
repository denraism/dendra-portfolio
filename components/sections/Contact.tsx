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
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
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
      <div className="shell section-pad relative grid-12 gap-y-12">
        <p className="running-head col-span-12 md:col-span-3 md:pt-6">Contact</p>
        <div className="col-span-12 md:col-span-9">
          <RiseLines lines={["Let’s build", "something together."]} className="display-xl" />
          <p className="mt-8 max-w-[44ch] text-lg text-fog">
            A project, a question or an idea you want to test. Email is best; WhatsApp works for something quick.
          </p>
        </div>

        <Reveal className="col-span-12 md:col-span-9 md:col-start-4">
          <div className="flex flex-col gap-5 border-y border-line py-8 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={`mailto:${site.email}`}
              className="group relative w-fit font-display text-[clamp(1.35rem,0.7rem+2.8vw,3rem)] leading-tight tracking-tight break-all"
            >
              {site.email}
              <span aria-hidden="true" className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-emerald transition-transform duration-700 ease-soft group-hover:scale-x-100" />
            </a>
            <CopyEmail />
          </div>
        </Reveal>

        <ul className="col-span-12 md:col-span-9 md:col-start-4">
          {activeContacts.map((c, i) => (
            <Reveal as="li" key={c.label} delay={i * 0.05} y={16}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[7rem_1fr_auto] items-center gap-4 border-b border-line py-5 transition-colors duration-500 hover:text-emerald sm:grid-cols-[10rem_1fr_auto]"
              >
                <span className="text-sm text-fog transition-colors group-hover:text-emerald">{c.label}</span>
                <span className="truncate font-display text-[1.35rem] tracking-tight sm:text-[1.6rem]">{c.handle}</span>
                <ArrowUpRight className="size-5 transition-transform duration-500 ease-soft group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Reveal>
          ))}
        </ul>

        <p className="col-span-12 flex items-center gap-2 text-sm text-fog tabular-nums md:col-span-9 md:col-start-4">
          <span className="relative flex size-1.5" aria-hidden="true">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald/70" />
            <span className="relative size-1.5 rounded-full bg-emerald" />
          </span>
          It’s {time ?? "--:--"} in {site.location.short} right now ({site.location.zoneLabel}).
        </p>
      </div>

      <footer className="relative border-t border-line">
        <div className="shell flex flex-col gap-6 py-8 text-sm text-fog sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5">
            <LogoMark className="size-4 text-paper" />
            <span>© {year} {site.name}. Built with Next.js, no cookies.</span>
          </p>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="glass flex h-10 w-fit items-center gap-2 rounded-full px-4 text-paper transition-transform duration-500 ease-soft hover:-translate-y-0.5"
          >
            <ArrowUp className="size-4" strokeWidth={2} aria-hidden="true" /> Back to top
          </button>
        </div>
      </footer>
    </section>
  );
}
