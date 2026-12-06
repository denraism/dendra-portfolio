"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { playlist } from "@/content/profile";
import { EASE } from "@/components/motion";

/** Spotify's mark, drawn simply, so the card says where the link goes. */
function SpotifyMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="12" fill="#1ed760" />
      <path d="M6.2 9.3c3.9-1.2 8.3-.8 11.6 1.1" stroke="#141716" strokeWidth="1.9" strokeLinecap="round" fill="none" />
      <path d="M6.9 12.5c3.2-.9 6.7-.6 9.5 1" stroke="#141716" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M7.6 15.5c2.5-.6 5.1-.4 7.2.8" stroke="#141716" strokeWidth="1.35" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** A playlist card: a vinyl slides out of its sleeve and spins; the bars keep the beat. */
export function SpotifyCard() {
  return (
    <motion.a
      href={playlist.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Listen to “${playlist.title}” on Spotify (opens in a new tab)`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, ease: EASE, delay: 0.15 }}
      className="glass glass-refract group flex items-center gap-5 overflow-hidden rounded-[1.75rem] p-3 pr-5 transition-transform duration-500 ease-soft hover:-translate-y-1"
    >
      {/* Sleeve and record */}
      <span aria-hidden="true" className="relative mr-12 size-24 shrink-0 sm:size-28">
        <span className="absolute inset-0 translate-x-[34%] transition-transform duration-700 ease-soft group-hover:translate-x-[58%]">
          <span className="block size-full rounded-full bg-[repeating-radial-gradient(circle,#0b0d0c_0_1.5px,#1d211f_1.5px_3px)] shadow-[0_8px_24px_-8px_rgb(0_0_0/0.9)] [animation:vinyl_6s_linear_infinite]">
            <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_30deg,transparent_0_20%,rgb(255_255_255/0.12)_25%,transparent_32%,transparent_70%,rgb(255_255_255/0.08)_75%,transparent_82%)]" />
            <span className="absolute inset-[34%] flex items-center justify-center rounded-full bg-emerald">
              <span className="size-1.5 rounded-full bg-ink" />
            </span>
          </span>
        </span>
        <span className="absolute inset-0 overflow-hidden rounded-xl bg-[linear-gradient(135deg,#0d6b4a,#3fcb8e)] shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_10px_24px_-10px_rgb(0_0_0/0.8)]">
          <span className="absolute inset-0 bg-[radial-gradient(rgb(20_23_22/0.18)_1px,transparent_1px)] [background-size:9px_9px]" />
          <span className="absolute right-2.5 bottom-2 left-2.5 font-display text-[0.8rem] leading-tight font-semibold tracking-tight text-ink">
            {playlist.title}
          </span>
        </span>
      </span>

      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="flex items-center gap-2 text-xs text-fog">
          <SpotifyMark className="size-4" />
          {playlist.label}
          <span aria-hidden="true" className="ml-1 flex h-3 items-end gap-[2px]">
            {[0, 0.25, 0.5, 0.15].map((d, i) => (
              <span key={i} className="w-[3px] origin-bottom rounded-full bg-emerald [animation:eq_0.9s_ease-in-out_infinite_alternate]" style={{ animationDelay: `${d}s`, height: "100%" }} />
            ))}
          </span>
        </span>
        <span className="truncate font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-paper">{playlist.title}</span>
        <span className="flex items-center gap-1 text-sm text-fog transition-colors duration-500 group-hover:text-emerald">
          Open in Spotify
          <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
        </span>
      </span>
    </motion.a>
  );
}
