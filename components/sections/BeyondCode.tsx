"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { beyond } from "@/content/profile";
import { Reveal, ScrollLitText } from "@/components/motion";

export function BeyondCode() {
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-6%"]);

  return (
    <section id="beyond" aria-label="Beyond code" className="section-pad border-t border-line">
      <div className="shell grid-12 gap-y-14">
        {/* Portrait card */}
        <div className="col-span-12 md:col-span-5 lg:col-span-4">
          <div
            ref={frame}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_80%_at_50%_100%,rgb(13_107_74/0.55),transparent_60%),linear-gradient(180deg,#1b1f1d,#141716)]"
          >
            <motion.div style={{ y }} className="absolute inset-x-0 bottom-0 h-[105%]">
              <Image
                src="/images/dendra-cutout.png"
                alt="Dendra on stage, speaking into a microphone"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-[62%_100%]"
              />
            </motion.div>
            <span className="glass glass-refract absolute bottom-4 left-4 flex h-10 items-center gap-2 rounded-full px-4 text-sm text-paper">
              <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
              On stage as Ketua OSIS
            </span>
          </div>
        </div>

        <div className="col-span-12 flex flex-col gap-12 md:col-span-6 md:col-start-7 lg:col-span-7 lg:col-start-6 lg:pl-10">
          <div className="flex flex-col gap-6">
            <p className="running-head">Beyond code</p>
            <ScrollLitText text={beyond.intro} className="lede" />
          </div>
          <ul className="border-t border-line">
            {beyond.items.map((item, i) => (
              <Reveal as="li" key={item.name} delay={i * 0.06} y={20} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
                <h3 className="font-display text-[1.45rem] tracking-tight">{item.name}</h3>
                <p className="text-fog">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
