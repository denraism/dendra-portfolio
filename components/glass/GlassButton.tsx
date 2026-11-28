"use client";

import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { RollText } from "@/components/motion";
import { useSmoothScroll } from "@/components/SmoothScroll";

type Props = {
  label: string;
  /** "#id" scrolls smoothly; anything else opens in a new tab. */
  href: string;
  tone?: "glass" | "emerald" | "light";
  icon?: ReactNode;
  className?: string;
};

const TONES = {
  glass: "glass glass-refract text-paper",
  emerald: "glass glass-refract glass-emerald text-paper",
  light: "glass glass-light text-ink",
};

/** Pill button made of the glass material, with rolling letters. */
export function GlassButton({ label, href, tone = "glass", icon, className = "" }: Props) {
  const { scrollTo } = useSmoothScroll();
  const internal = href.startsWith("#");
  const cls = `roll-host group inline-flex h-12 items-center gap-2.5 rounded-full pr-5 pl-6 text-[0.95rem] font-medium transition-transform duration-500 ease-soft hover:-translate-y-0.5 active:translate-y-0 ${TONES[tone]} ${className}`;
  const Icon = internal ? ArrowDownRight : ArrowUpRight;

  const inner = (
    <>
      <RollText text={label} />
      <span className="flex size-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-500 ease-soft group-hover:rotate-45" aria-hidden="true">
        {icon ?? <Icon className="size-3.5" strokeWidth={2} />}
      </span>
    </>
  );

  if (internal) {
    return (
      <a
        href={href}
        className={cls}
        onClick={(e) => {
          e.preventDefault();
          history.replaceState(null, "", href);
          scrollTo(href);
        }}
      >
        {inner}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
