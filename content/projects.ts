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
    slug: "civicbudget-bali",
    title: "CivicBudget Bali",
    year: "2026",
    category: "Independent civic tech",
    summary: "Gianyar’s 2026 budget, pulled from the official regulation and made searchable.",
    tech: ["Next.js", "Supabase", "Python", "Gemini API"],
    image: "/images/projects/civicbudget.webp",
    imageAlt: "CivicBudget Bali home page with the 2026 budget summary for Gianyar Regency.",
    facts: [
      { value: "1,227", label: "source pages" },
      { value: "2,364", label: "budget lines" },
      { value: "74", label: "checks passed" },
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
