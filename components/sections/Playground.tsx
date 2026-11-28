"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useDragControls } from "framer-motion";
import { experiments, type Experiment } from "@/content/playground";
import { Panel, Rich } from "@/components/Panel";
import { EASE, RiseLines } from "@/components/motion";
import { BinaryAdder } from "./BinaryAdder";

/** A small glass lens you can drag over a word. */
function LensDemo() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div ref={box} className="relative mt-4 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-line bg-[repeating-linear-gradient(90deg,rgb(233_234_229/0.04)_0_1px,transparent_1px_18px)]">
      <span className="font-display text-[3.4rem] font-semibold tracking-tight text-paper/90 [font-stretch:75%] select-none">refraction</span>
      <motion.div
        drag
        dragConstraints={box}
        dragMomentum={false}
        dragElastic={0.1}
        initial={{ x: -60 }}
        className="lens absolute size-24 cursor-grab touch-none active:cursor-grabbing"
        aria-label="Glass lens, drag it over the word"
        role="img"
      />
    </div>
  );
}

const extras: Record<string, ReactNode> = {
  adder: (
    <div className="mt-5">
      <BinaryAdder />
    </div>
  ),
  lens: <LensDemo />,
};

/** Positions on the xl "lab bench": column span/start, top offset and a slight tilt. */
const layout: Record<string, string> = {
  adder: "lg:col-span-6 lg:col-start-1 lg:-rotate-1",
  lens: "lg:col-span-5 lg:col-start-8 lg:mt-24 lg:rotate-1",
  ollama: "lg:col-span-4 lg:col-start-2 lg:-mt-6 lg:rotate-[0.6deg]",
  "folk-tales": "lg:col-span-4 lg:col-start-6 lg:mt-10 lg:-rotate-[0.8deg]",
  pipeline: "lg:col-span-3 lg:col-start-10 lg:-mt-2 lg:rotate-[1.2deg]",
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

function Window({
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
      className={`col-span-12 transition-[rotate] duration-700 ease-soft hover:rotate-0 md:col-span-6 ${layout[exp.id] ?? ""}`}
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
          titleBarProps={{
            onPointerDown: (e) => wide && controls.start(e),
            className: wide ? "cursor-grab touch-none select-none active:cursor-grabbing" : "",
          }}
        >
          <h3 className="font-display text-[1.45rem] leading-tight tracking-tight">{exp.title}</h3>
          <ol className="panel-lines rich mt-4 text-[0.95rem] text-fog">
            {exp.lines.map((l, i) => (
              <li key={i}>
                <Rich text={l} />
              </li>
            ))}
          </ol>
          {extras[exp.id]}
        </Panel>
      </motion.div>
    </motion.div>
  );
}

/** Experiments on a dotted "lab bench"; on desktop the windows can be dragged by their title bars. */
export function Playground() {
  const board = useRef<HTMLDivElement>(null);
  const wide = useWide();
  const [order, setOrder] = useState(experiments.map((e) => e.id));
  const front = (id: string) => setOrder((o) => [...o.filter((x) => x !== id), id]);

  return (
    <section id="playground" aria-label="Playground" className="section-pad scroll-mt-24 border-t border-line">
      <div className="shell grid-12 gap-y-6">
        <p className="running-head col-span-12 md:col-span-3 md:pt-4">Playground</p>
        <RiseLines lines={["Experiments, notes", "and things in progress"]} className="display-l col-span-12 md:col-span-9" />
        <p className="col-span-12 max-w-[46ch] text-fog md:col-span-6 md:col-start-4">
          Smaller pieces that taught me something. Each window says what it is: a demo, a note, a pipeline or work in progress.
          <span className="hidden lg:inline"> Drag them around by the title bar.</span>
        </p>
      </div>
      <div className="shell mt-14">
        <div
          ref={board}
          className="relative grid-12 gap-y-5 rounded-[2rem] border border-line bg-[radial-gradient(rgb(233_234_229/0.08)_1px,transparent_1px)] [background-size:22px_22px] p-3 sm:p-5 lg:gap-y-8 lg:p-10"
        >
          {experiments.map((exp, i) => (
            <Window
              key={exp.id}
              exp={exp}
              index={i}
              board={board}
              wide={wide}
              z={order.indexOf(exp.id) + 1}
              onFocus={() => front(exp.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
