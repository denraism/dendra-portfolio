"use client";

import { RiseLines } from "@/components/motion";

/** One large headline, one small piece of metadata. Nothing else. */
export function SectionHead({
  title,
  meta,
  id,
  tone = "dark",
}: {
  title: string[];
  meta?: string;
  id?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
      <div id={id}>
        <RiseLines lines={title} className="display-xl" />
      </div>
      {meta && <p className={`pb-2 text-sm tabular-nums ${tone === "light" ? "text-smoke" : "text-fog"}`}>{meta}</p>}
    </div>
  );
}
