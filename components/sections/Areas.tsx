"use client";

import { motion } from "framer-motion";
import { areas } from "@/content/profile";
import { EASE, RiseLines } from "@/components/motion";

/** Areas of exploration as an editorial index; each row names the work that shows it. */
export function Areas() {
  return (
    <section id="areas" aria-label="Areas I’m exploring" className="section-pad pt-0">
      <div className="shell grid-12 gap-y-10">
        <p className="running-head col-span-12 md:col-span-3 md:pt-4">Areas I’m exploring</p>
        <RiseLines
          lines={["Where I spend", "my time"]}
          className="display-l col-span-12 md:col-span-9"
          as="h2"
        />

        <ul className="col-span-12 border-b border-line">
          {areas.map((a, i) => (
            <motion.li
              key={a.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.04 }}
              className="group relative grid-12 gap-y-3 border-t border-line py-7 md:py-9"
            >
              <span
                aria-hidden="true"
                className="absolute top-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-emerald transition-transform duration-700 ease-soft group-hover:scale-x-100"
              />
              <h3 className="col-span-12 display-m transition-transform duration-700 ease-soft group-hover:translate-x-3 md:col-span-5">
                {a.name}
              </h3>
              <p className="col-span-12 text-fog md:col-span-4 md:col-start-7 md:pt-2">{a.note}</p>
              <ul className="col-span-12 flex flex-wrap gap-2 md:col-span-2 md:col-start-11 md:flex-col md:gap-1 md:pt-2" aria-label="Seen in">
                {a.seenIn.map((s) => (
                  <li key={s} className="text-sm text-paper/70 transition-colors duration-500 group-hover:text-emerald">
                    {s}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
