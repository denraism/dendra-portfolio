"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useDragControls } from "framer-motion";
import { experiments, type Experiment } from "@/content/playground";
import { Panel } from "@/components/Panel";
import { EASE } from "@/components/motion";
import { SectionHead } from "@/components/SectionHead";
import { BinaryAdder } from "./BinaryAdder";

function LensVisual() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={box}
      className="relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[repeating-linear-gradient(90deg,rgb(233_234_229/0.05)_0_1px,transparent_1px_18px)]"
    >
      <span className="font-display text-[clamp(2.6rem,5vw,3.6rem)] font-semibold tracking-tight text-paper/90 [font-stretch:75%] select-none">
        refraction
      </span>
      <motion.div
        drag
        dragConstraints={box}
        dragMomentum={false}
        dragElastic={0.1}
        initial={{ x: -70 }}
        role="img"
        aria-label="Glass lens, drag it over the word"
        className="lens absolute size-24 cursor-grab touch-none active:cursor-grabbing"
      />
    </div>
  );
}

const COMMANDS = ["ollama run qwen", "ollama run llama", "ollama run gemma"];

function TerminalVisual() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="flex h-44 flex-col justify-center gap-2 rounded-xl bg-black/40 px-5 font-mono text-[0.85rem] text-paper/80"
      aria-hidden="true"
    >
      {COMMANDS.map((c, i) => (
        <motion.p
          key={c}
          variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.3 + i * 0.5 }}
        >
          <span className="text-emerald">$</span> {c}
        </motion.p>
      ))}
      <motion.p variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} transition={{ delay: 1.9 }}>
        <span className="text-emerald">$</span> <span className="inline-block h-4 w-2 translate-y-0.5 bg-paper/80 [animation:blink_1.1s_steps(1)_infinite]" />
      </motion.p>
    </motion.div>
  );
}

function FolkVisual() {
  return (
    <div className="flex h-44 flex-col justify-center rounded-xl bg-[radial-gradient(120%_120%_at_0%_100%,rgb(13_107_74/0.7),transparent_60%)] px-5">
      {["Barong", "Dewi Danu", "Manik Angkeran"].map((t) => (
        <span key={t} className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.05] tracking-tight">
          {t}
        </span>
      ))}
    </div>
  );
}

function PipelineVisual() {
  return (
    <div className="relative h-44 overflow-hidden rounded-xl">
      <Image src="/images/shorts/hujan-terbalik.webp" alt="" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover object-[50%_30%] opacity-50" />
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-4 gap-px p-px" aria-hidden="true">
        {Array.from({ length: 32 }, (_, i) => (
          <span key={i} className="border border-paper/10" style={{ animation: "shot 8s linear infinite", animationDelay: `${i * 0.25}s` }} />
        ))}
      </div>
    </div>
  );
}

const visuals: Record<Experiment["id"], ReactNode> = {
  adder: (
    <div className="flex min-h-44 items-center">
      <BinaryAdder />
    </div>
  ),
  lens: <LensVisual />,
  ollama: <TerminalVisual />,
  "folk-tales": <FolkVisual />,
  pipeline: <PipelineVisual />,
};

/** Placement on the lab bench (lg+): span, start, offset and a slight tilt. */
const layout: Record<Experiment["id"], string> = {
  adder: "lg:col-span-7 lg:-rotate-[0.8deg]",
  lens: "lg:col-span-5 lg:mt-16 lg:rotate-1",
  ollama: "lg:col-span-4 lg:rotate-[0.6deg]",
  "folk-tales": "lg:col-span-4 lg:mt-10 lg:-rotate-1",
  pipeline: "lg:col-span-4 lg:-mt-4 lg:rotate-[1.2deg]",
};

function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem) and (pointer: fine)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return wide;
}

function Tile({
  exp,
  index,
  board,
  wide,
  z,
  onFocus,
}: {
  exp: Experiment;
  index: number;
  board: React.RefObject<HTMLDivElement | null>;
  wide: boolean;
  z: number;
  onFocus: () => void;
}) {
  const controls = useDragControls();
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease: EASE, delay: index * 0.06 }}
      style={{ zIndex: z }}
      className={`col-span-12 transition-[rotate] duration-700 ease-soft hover:rotate-0 md:col-span-6 ${layout[exp.id]}`}
    >
      <motion.div
        drag={wide}
        dragControls={controls}
        dragListener={false}
        dragConstraints={board}
        dragMomentum={false}
        dragElastic={0.06}
        onPointerDown={onFocus}
      >
        <Panel
          file={exp.file}
          badge={exp.kind}
          bodyClassName="p-3"
          titleBarProps={{
            onPointerDown: (e) => wide && controls.start(e),
            className: wide ? "cursor-grab touch-none select-none active:cursor-grabbing" : "",
          }}
        >
          {visuals[exp.id]}
          <div className="flex items-baseline justify-between gap-4 px-2 pt-4 pb-1">
            <h3 className="font-display text-[1.35rem] leading-tight tracking-tight">{exp.title}</h3>
            <p className="text-right text-sm text-fog">{exp.caption}</p>
          </div>
        </Panel>
      </motion.div>
    </motion.div>
  );
}

/** Experiments on a dotted lab bench; on desktop the windows can be dragged by their title bars. */
export function Playground() {
  const board = useRef<HTMLDivElement>(null);
  const wide = useWide();
  const [order, setOrder] = useState(experiments.map((e) => e.id));
  const front = (id: Experiment["id"]) => setOrder((o) => [...o.filter((x) => x !== id), id]);

  return (
    <section id="playground" aria-label="Playground" className="section-pad scroll-mt-24 border-t border-line">
      <div className="shell">
        <SectionHead title={["Playground"]} meta={wide ? "Drag the windows" : `${experiments.length} experiments`} />
      </div>
      <div className="shell mt-14">
        <div
          ref={board}
          className="relative grid-12 gap-y-5 rounded-[2rem] border border-line bg-[radial-gradient(rgb(233_234_229/0.08)_1px,transparent_1px)] [background-size:22px_22px] p-3 sm:p-5 lg:gap-y-8 lg:p-10"
        >
          {experiments.map((exp, i) => (
            <Tile key={exp.id} exp={exp} index={i} board={board} wide={wide} z={order.indexOf(exp.id) + 1} onFocus={() => front(exp.id)} />
          ))}
        </div>
      </div>
    </section>
  );
}
