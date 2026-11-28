/**
 * Selected work, in display order. Only real projects.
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
  /** Short facts set as editorial figures (only real numbers). */
  facts?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "kowiverse",
    title: "KowiVerse",
    year: "2026",
    category: "Web product",
    summary:
      "A kit of copy-ready prompts and a step-by-step workflow for making animated shorts with AI. I designed and built the site: a video showcase of finished films, pricing plans linked to checkout, and a WhatsApp button, all edited from a few config files.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/images/projects/kowiverse.webp",
    imageAlt: "KowiVerse home page with the headline “Turn your story into an animated short.”",
    link: { label: "kowiverse.vercel.app", url: "https://kowiverse.vercel.app" },
    source: "https://github.com/denraism/kowiverse",
  },
  {
    slug: "civicbudget-bali",
    title: "CivicBudget Bali",
    year: "2026",
    category: "Civic tech",
    summary:
      "A platform for exploring the 2026 regional budget of Gianyar Regency. The data is extracted from the official regulation and cross-checked, and an AI assistant answers questions with references to the source pages. An independent project, not an official government site.",
    tech: ["Next.js", "Supabase", "TypeScript", "Recharts", "Gemini API", "Python", "Vitest"],
    image: "/images/projects/civicbudget.webp",
    imageAlt: "CivicBudget Bali home page with the 2026 budget summary for Gianyar Regency.",
    facts: [
      { value: "1,227", label: "pages in the source regulation" },
      { value: "2,364", label: "budget sub-activities you can search" },
      { value: "74", label: "automated checks against the document" },
    ],
  },
  {
    slug: "animated-shorts",
    title: "Animated shorts",
    year: "2026",
    category: "Creative technology",
    summary:
      "Short cartoon stories made with code and AI. Each film is a script and a narration turned into 3D scenes and characters in three.js, rendered with Remotion and mixed with ffmpeg. Hover a film to preview it, click to watch with sound.",
    tech: ["Remotion", "three.js", "React Three Fiber", "TypeScript", "ffmpeg"],
    image: "/images/projects/shorts.webp",
    imageAlt: "Frames from the animated shorts.",
    link: { label: "Showcase on KowiVerse", url: "https://kowiverse.vercel.app/#showcase" },
  },
];
