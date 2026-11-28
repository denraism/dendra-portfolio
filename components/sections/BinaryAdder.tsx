"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const BITS = 4;

function toBits(n: number, width: number) {
  return Array.from({ length: width }, (_, i) => (n >> (width - 1 - i)) & 1);
}

/** Ripple-carry adder: toggle the bits of A and B, the sum updates from right to left. */
export function BinaryAdder() {
  const [a, setA] = useState(5);
  const [b, setB] = useState(9);
  const sum = a + b;
  const sumBits = toBits(sum, BITS + 1);

  // carry into each column (LSB at the right)
  const carries = Array.from({ length: BITS }, (_, col) => {
    const bit = BITS - 1 - col; // index from LSB
    const mask = (1 << bit) - 1;
    return ((a & mask) + (b & mask)) >> bit;
  });

  const row = (value: number, set: (n: number) => void, label: string) => (
    <div className="flex items-center gap-2">
      <span className="w-6 text-sm text-fog">{label}</span>
      <span className="w-9" aria-hidden="true" />
      {toBits(value, BITS).map((bit, i) => {
        const weight = 1 << (BITS - 1 - i);
        return (
          <button
            key={i}
            type="button"
            aria-pressed={bit === 1}
            aria-label={`${label} bit worth ${weight}`}
            onClick={() => set(value ^ weight)}
            className={`flex size-9 items-center justify-center rounded-xl border font-display text-lg tabular-nums transition-colors duration-300 ${
              bit ? "glass glass-emerald border-emerald/40 text-paper" : "border-line text-smoke hover:border-line-strong hover:text-fog"
            }`}
          >
            {bit}
          </button>
        );
      })}
      <span className="ml-3 w-8 text-right text-sm text-fog tabular-nums">{value}</span>
    </div>
  );

  return (
    <div className="flex flex-col gap-2" aria-live="polite">
      <div className="flex items-center gap-2" aria-hidden="true">
        <span className="w-6 text-xs text-smoke">c</span>
        <span className="w-9" />
        {carries.map((c, i) => (
          <span key={i} className={`flex h-4 w-9 justify-center text-xs tabular-nums ${c ? "text-emerald" : "text-smoke/60"}`}>
            {c}
          </span>
        ))}
      </div>
      {row(a, setA, "A")}
      {row(b, setB, "B")}
      <div className="my-1 ml-8 h-px bg-line-strong" aria-hidden="true" />
      <div className="flex items-center gap-2">
        <span className="w-6 text-sm text-fog">Σ</span>
        {sumBits.map((bit, i) => (
          <motion.span
            key={`${i}-${bit}`}
            initial={{ y: -8, opacity: 0.2 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.35, delay: (BITS - i) * 0.07 }}
            className={`flex size-9 items-center justify-center rounded-xl border font-display text-lg tabular-nums ${
              bit ? "border-paper/30 bg-paper text-ink" : "border-line text-smoke"
            }`}
          >
            {bit}
          </motion.span>
        ))}
        <span className="ml-3 w-8 text-right text-sm text-paper tabular-nums">{sum}</span>
      </div>
      <p className="sr-only">
        {a} plus {b} equals {sum}
      </p>
    </div>
  );
}
