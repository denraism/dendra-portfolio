/**
 * Selected work, in display order. Only real projects.
 * One sentence each; the images do the rest.
 * Images live in /public/images/projects (16:9, ~1440×810).
 */

export type Project = {
  slug: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  tech: string[];
  image: string;
  imageAlt: string;
  link?: { label: string; url: string };
  source?: string;
  /** Real numbers, set large. */
  facts?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "kowiverse",
    title: "KowiVerse",
    year: "2026",
    category: "Web product",
    summary: "Prompts and a step-by-step workflow for making animated shorts with AI.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    image: "/images/projects/kowiverse.webp",
    imageAlt: "KowiVerse home page with the headline “Turn your story into an animated short.”",
    link: { label: "kowiverse.vercel.app", url: "https://kowiverse.vercel.app" },
    source: "https://github.com/denraism/kowiverse",
  },
  {
    slug: "checkout-reality",
    title: "Checkout Reality",
    year: "2026",
    category: "Financial literacy",
    summary: "A shopping simulator that shows what cash, instalments and paylater really cost.",
    tech: ["Next.js", "TypeScript", "Zustand", "Vitest"],
    image: "/images/projects/checkout-reality.webp",
    imageAlt: "Checkout Reality payment simulator comparing cash, instalments and paylater for an iPhone 17 and AirPods Pro 3",
    link: { label: "pancasilasimulasi.vercel.app", url: "https://pancasilasimulasi.vercel.app/checkout" },
    source: "https://github.com/denraism/checkout-reality",
    facts: [
      { value: "88", label: "real-price products" },
      { value: "3", label: "ways to pay" },
      { value: "0", label: "data collected" },
    ],
  },
  {
    slug: "animated-shorts",
    title: "Animated shorts",
    year: "2026",
    category: "Creative technology",
    summary: "Cartoon stories I write, narrate and render in code.",
    tech: ["Remotion", "three.js", "TypeScript", "ffmpeg"],
    image: "/images/projects/shorts.webp",
    imageAlt: "Frames from the animated shorts.",
  },
];
