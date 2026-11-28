"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { Short } from "@/content/shorts";
import { EASE } from "@/components/motion";

/** Glass modal that plays one short with sound. */
export function VideoModal({ short, onClose }: { short: Short; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={short.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-md"
      onClick={onClose}
      data-lenis-prevent
    >
      <motion.figure
        initial={{ y: 30, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 16, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="glass flex max-w-[min(94vw,64rem)] flex-col items-center gap-3 rounded-[1.75rem] p-2.5"
        onClick={(e) => e.stopPropagation()}
      >
        <video
          src={short.video}
          poster={short.thumbnail}
          controls
          autoPlay
          playsInline
          className="block max-h-[76dvh] w-auto max-w-full rounded-[1.25rem] bg-black"
        />
        <figcaption className="flex w-full items-center justify-between gap-4 px-3 pb-1">
          <span className="text-sm">
            <span className="text-paper">{short.title}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="glass flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm"
          >
            <X className="size-3.5" strokeWidth={2} aria-hidden="true" /> Close
          </button>
        </figcaption>
      </motion.figure>
    </motion.div>,
    document.body,
  );
}
