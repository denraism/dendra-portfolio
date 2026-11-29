/**
 * Copy for every section except work and playground.
 * Rule: short labels over sentences, one or two sentences at most.
 * Only things Dendra has actually done.
 */

export const hero = {
  statement: "I build things to understand them.",
  ctaPrimary: "See my work",
  ctaSecondary: "Say hello",
};

export const about = {
  lede: "I’m Dendra, a first-year computing student in Bali. I learn by building: websites, AI tools, data and short films.",
  journey: [
    { when: "2024/25", what: "Student council chair" },
    { when: "2026", what: "Computing degree" },
    { when: "2026", what: "Six animated shorts" },
    { when: "2026", what: "KowiVerse, CivicBudget Bali" },
  ],
};

/** Areas of exploration as labels; tools appear on hover. No skill levels. */
export const areas: { name: string; tools: string[] }[] = [
  { name: "Web development", tools: ["Next.js", "React", "TypeScript", "Tailwind"] },
  { name: "Python", tools: ["Data extraction", "Scripts", "Audio"] },
  { name: "AI", tools: ["Gemini API", "Ollama", "AI films"] },
  { name: "Machine learning", tools: ["Learning the basics"] },
  { name: "Creative technology", tools: ["three.js", "Remotion"] },
  { name: "Digital products", tools: ["KowiVerse", "CivicBudget Bali"] },
];

/** Tools that show up in real projects, for the moving strip. */
export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Python",
  "Supabase",
  "Gemini API",
  "Ollama",
  "three.js",
  "Remotion",
  "ffmpeg",
  "Recharts",
  "Vitest",
];

export const process: { step: string; name: string; text: string }[] = [
  { step: "01", name: "Discover", text: "Understand the problem first." },
  { step: "02", name: "Explore", text: "Try ideas and tools, fast." },
  { step: "03", name: "Build", text: "Make it work, end to end." },
  { step: "04", name: "Refine", text: "Test, fix, polish." },
];

/** "Currently exploring": a small journal of what Dendra is learning right now. */
export const now = {
  date: "NOW, NOV 2026",
  title: ["Currently", "Exploring"],
  intro: "Always curious. Always building. Exploring ideas, tools, and technologies that shape what comes next.",
  topics: [
    { name: "AI & Machine Learning", note: "Exploring intelligent systems." },
    { name: "Local LLMs", note: "Experimenting with models running locally." },
    { name: "Python", note: "Building and automating with code." },
    { name: "Three.js", note: "Exploring interactive 3D on the web." },
    { name: "Motion Design", note: "Making interfaces feel alive." },
    { name: "Accessibility", note: "Designing for everyone." },
    { name: "Shipping Digital Products", note: "Turning ideas into real experiences." },
  ],
};

/**
 * "Beyond the Screen": a magazine spread of real moments and work.
 * An item with `images: []` renders as a typographic card; add photos
 * (e.g. "/images/beyond/integer-8.webp") to replace it.
 */
export type BeyondItem = {
  id: "stage" | "frames" | "stories" | "home" | "events";
  label: string;
  caption: string;
  images: string[];
  alt: string;
  /** Large words for the typographic version. */
  words?: [string, string];
};

export const beyond = {
  title: ["Beyond the", "Screen."],
  intro: "Curiosity doesn’t stop at code.",
  items: [
    {
      id: "stage",
      label: "Stage",
      caption: "On stage as student council chair.",
      images: ["/images/dendra-cutout.png"],
      alt: "Dendra on stage, speaking into a microphone",
    },
    {
      id: "frames",
      label: "Frames",
      caption: "Checking a film, frame by frame.",
      images: ["/images/beyond/storyboard-mimpi-lila.webp"],
      alt: "Contact sheet of frames from the short Lila dan Mimpi yang Jadi Nyata",
    },
    {
      id: "stories",
      label: "Stories",
      caption: "Films I write and narrate.",
      images: ["/images/shorts/tinggi.webp", "/images/shorts/gravitasi.webp", "/images/shorts/hujan-terbalik.webp", "/images/shorts/pulau-raka-naya.webp"],
      alt: "Frames from Dendra’s animated shorts",
    },
    {
      id: "home",
      label: "Home",
      caption: "Where I live and build.",
      images: [],
      alt: "",
      words: ["Bali", "Indonesia"],
    },
    {
      id: "events",
      label: "Events",
      caption: "On the events team.",
      images: [],
      alt: "",
      words: ["INTEGER 8", "sie acara"],
    },
  ] satisfies BeyondItem[],
};
