"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { shorts, type Short } from "@/content/shorts";
import { EASE, Reveal } from "@/components/motion";
import { SectionHead } from "@/components/SectionHead";
import { GlassButton } from "@/components/glass/GlassButton";
import { VideoModal } from "@/components/VideoModal";

const byslug = (slug: string) => projects.find((p) => p.slug === slug)!;

/** Large preview with a slow parallax and, when there is a link, a glass chip that follows the cursor. */
function Preview({ project, className = "", aspect = "aspect-[16/10]" }: { project: Project; className?: string; aspect?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const sx = useSpring(cx, { stiffness: 300, damping: 30 });
  const sy = useSpring(cy, { stiffness: 300, damping: 30 });
  const [hover, setHover] = useState(false);
  const link = project.link;

  const body = (
    <>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[5%]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 768px) 66vw, 100vw"
          className="object-cover object-left-top transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.03]"
        />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]" />
      {link && (
        <span className="glass absolute top-4 left-4 flex h-9 items-center gap-2 rounded-full bg-ink/70 px-4 text-sm text-paper">
          <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
          {link.label}
        </span>
      )}
      <AnimatePresence>
        {link && hover && (
          <motion.span
            aria-hidden="true"
            style={{ left: sx, top: sy }}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="glass glass-refract pointer-events-none absolute flex size-24 -translate-1/2 items-center justify-center gap-1 rounded-full bg-ink/55 text-sm font-medium text-paper"
          >
            Visit <ArrowUpRight className="size-3.5" strokeWidth={2} />
          </motion.span>
        )}
      </AnimatePresence>
    </>
  );

  const cls = `group relative block overflow-hidden rounded-[1.75rem] bg-ink-2 ${aspect} ${className}`;
  const track = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
  };

  return link ? (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${project.title} (opens in a new tab)`}
      className={`${cls} cursor-none`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        track(e);
        sx.jump(cx.get());
        sy.jump(cy.get());
        setHover(true);
      }}
      onPointerMove={track}
      onPointerLeave={() => setHover(false)}
    >
      <div ref={ref} className="absolute inset-0">
        {body}
      </div>
    </a>
  ) : (
    <div ref={ref} className={cls}>
      {body}
    </div>
  );
}

function Meta({ project }: { project: Project }) {
  return (
    <p className="flex gap-4 text-sm text-fog">
      <span>{project.category}</span>
      <span className="tabular-nums">{project.year}</span>
    </p>
  );
}

function Tech({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-paper/70" aria-label="Built with">
      {project.tech.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** 1 — image first, text in the right margin. */
function KowiVerse() {
  const p = byslug("kowiverse");
  return (
    <article className="grid-12 gap-y-8">
      <Reveal className="col-span-12 md:col-span-8" y={60}>
        <Preview project={p} />
      </Reveal>
      <Reveal className="col-span-12 flex flex-col gap-5 md:col-span-4 md:self-end" delay={0.1}>
        <Meta project={p} />
        <h3 className="display-l">{p.title}</h3>
        <p className="max-w-[34ch] text-lg leading-snug text-paper/80">{p.summary}</p>
        <Tech project={p} />
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
          {p.link && <GlassButton href={p.link.url} label="Visit the site" />}
          {p.source && (
            <a href={p.source} target="_blank" rel="noopener noreferrer" className="text-sm text-fog underline-offset-4 transition-colors hover:text-paper hover:underline">
              Source on GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}

/** 2 — text and real figures first, image offset to the right. */
function CheckoutReality() {
  const p = byslug("checkout-reality");
  return (
    <article className="grid-12 gap-y-10">
      <Reveal className="col-span-12 flex flex-col gap-5 md:col-span-5">
        <Meta project={p} />
        <h3 className="display-l">{p.title}</h3>
        <p className="max-w-[34ch] text-lg leading-snug text-paper/80">{p.summary}</p>
        <Tech project={p} />
        {p.facts && (
          <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-line pt-6 md:grid-cols-1 md:gap-6">
            {p.facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-5">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-[clamp(1.8rem,1.2rem+2vw,3.2rem)] leading-none tracking-tight text-paper tabular-nums md:min-w-[3.4em]">
                  {f.value}
                </dd>
                <dd aria-hidden="true" className="text-sm text-fog">
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
          {p.link && <GlassButton href={p.link.url} label="Try the simulator" />}
          {p.source && (
            <a href={p.source} target="_blank" rel="noopener noreferrer" className="text-sm text-fog underline-offset-4 transition-colors hover:text-paper hover:underline">
              Source on GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </Reveal>
      <Reveal className="col-span-12 md:col-span-7 md:col-start-6 md:mt-28" delay={0.1} y={80}>
        <Preview project={p} aspect="aspect-[4/3]" />
      </Reveal>
    </article>
  );
}

function ShortCard({ short, index, onPlay }: { short: Short; index: number; onPlay: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const start = () => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };
  const stop = () => video.current?.pause();

  return (
    <li
      className={`w-[44vw] shrink-0 snap-start sm:w-[30vw] md:w-auto ${index % 2 ? "md:mt-16" : ""}`}
    >
      <button
        type="button"
        onClick={onPlay}
        onPointerEnter={(e) => e.pointerType === "mouse" && start()}
        onPointerLeave={stop}
        onFocus={start}
        onBlur={stop}
        aria-label={`Play “${short.title}”`}
        className="group relative block aspect-[9/16] w-full overflow-hidden rounded-[1.25rem] bg-ink-2"
      >
        <Image src={short.thumbnail} alt="" fill sizes="(min-width: 768px) 16vw, 44vw" className="object-cover" />
        <video
          ref={video}
          src={short.video}
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden="true" />
        <span className="glass glass-refract absolute bottom-3 left-3 flex size-10 items-center justify-center rounded-full text-paper transition-transform duration-500 ease-soft group-hover:scale-110">
          <Play className="ml-0.5 size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </button>
    </li>
  );
}

/** 3 — a filmstrip: hover to preview, click to watch with sound. */
function Shorts() {
  const p = byslug("animated-shorts");
  const [playing, setPlaying] = useState<Short | null>(null);
  return (
    <article className="flex flex-col gap-10">
      <div className="grid-12 gap-y-5">
        <Reveal className="col-span-12 flex flex-col gap-5 md:col-span-6">
          <Meta project={p} />
          <h3 className="display-l">{p.title}</h3>
        </Reveal>
        <Reveal className="col-span-12 flex flex-col gap-5 md:col-span-5 md:col-start-8 md:self-end" delay={0.1}>
          <p className="max-w-[34ch] text-lg leading-snug text-paper/80">{p.summary}</p>
          <Tech project={p} />
        </Reveal>
      </div>
      <ul
        data-lenis-prevent-horizontal
        className="-mx-[clamp(1.25rem,4vw,4rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-6 md:gap-4 md:overflow-visible md:px-0"
      >
        {shorts.map((s, i) => (
          <ShortCard key={s.id} short={s} index={i} onPlay={() => setPlaying(s)} />
        ))}
      </ul>
      <AnimatePresence>{playing && <VideoModal short={playing} onClose={() => setPlaying(null)} />}</AnimatePresence>
    </article>
  );
}

export function Works() {
  return (
    <section id="work" aria-label="Selected work" className="section-pad scroll-mt-24 border-t border-line">
      <div className="shell flex flex-col gap-[clamp(6rem,14vw,12rem)]">
        <SectionHead title={["Selected work"]} meta={`${projects.length} projects, 2026`} />
        <KowiVerse />
        <CheckoutReality />
        <Shorts />
      </div>
    </section>
  );
}
