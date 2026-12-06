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
  /** One short line, set huge. */
  headline: ["I learn by", "building."],
  /** The glass ID card next to it. */
  card: {
    name: "Dendra",
    photo: "/images/dendra-cutout.png",
    rows: [
      { label: "Studying", value: "Information Systems" },
      { label: "Campus", value: "Undiksha, Year 1" },
    ],
    since: "2026",
  },
  /** Milestones; each has a small visual. `media` paths are real images. */
  journey: [
    { when: "2024/25", what: "Student council chair", media: { kind: "avatar", src: "/images/dendra-avatar.png" } },
    { when: "2026", what: "Information Systems, Undiksha", media: { kind: "chip", text: "Year 1" } },
    {
      when: "2026",
      what: "Six animated shorts",
      media: { kind: "stack", src: ["/images/shorts/tinggi.webp", "/images/shorts/gravitasi.webp", "/images/shorts/hujan-terbalik.webp"] },
    },
    {
      when: "2026",
      what: "KowiVerse, Checkout Reality",
      media: { kind: "stack", src: ["/images/projects/kowiverse.webp", "/images/projects/checkout-reality.webp"] },
    },
  ] as JourneyItem[],
};

export type JourneyItem = {
  when: string;
  what: string;
  media: { kind: "avatar"; src: string } | { kind: "chip"; text: string } | { kind: "stack"; src: string[] };
};

/**
 * Areas of exploration. No skill levels. Each has a preview that follows the
 * cursor: a real image, or a small code/visual card where there is none.
 */
export type Area = {
  name: string;
  tools: string[];
  preview: { kind: "image"; src: string; alt: string } | { kind: "code"; lines: string[] } | { kind: "dots"; text: string };
};

export const areas: Area[] = [
  {
    name: "Web development",
    tools: ["Next.js", "React", "TypeScript", "Tailwind"],
    preview: { kind: "image", src: "/images/projects/checkout-reality.webp", alt: "Checkout Reality, a Next.js web app" },
  },
  {
    name: "Python",
    tools: ["Scripts", "Audio mixing"],
    preview: { kind: "code", lines: ["$ python hujan_audio.py", "› audio/mix.wav", "› audio/stems/"] },
  },
  {
    name: "AI",
    tools: ["Ollama", "AI films", "AI coding tools"],
    preview: { kind: "image", src: "/images/beyond/storyboard-mimpi-lila.webp", alt: "Frames from an AI-made short film" },
  },
  {
    name: "Machine learning",
    tools: ["Learning the basics"],
    preview: { kind: "dots", text: "Learning the basics" },
  },
  {
    name: "Creative technology",
    tools: ["three.js", "Remotion"],
    preview: { kind: "image", src: "/images/shorts/gravitasi.webp", alt: "A 3D scene from the short Gravitasi" },
  },
  {
    name: "Digital products",
    tools: ["KowiVerse", "Checkout Reality"],
    preview: { kind: "image", src: "/images/projects/kowiverse.webp", alt: "KowiVerse home page" },
  },
];

/** Tools that show up in real projects, for the moving strip. */
export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Python",
  "Ollama",
  "three.js",
  "Remotion",
  "ffmpeg",
  "Zustand",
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
      images: ["/images/beyond/bali-jungle-shrines.webp"],
      alt: "Old stone shrines carved into a jungle cliff in Bali",
      words: ["Bali", "Indonesia"],
    },
    {
      id: "events",
      label: "Events",
      caption: "With the INTEGER #8 crew.",
      images: ["/images/beyond/integer-8-crew.webp"],
      alt: "The INTEGER #8 event crew in black shirts, posing in front of the night stage",
      words: ["INTEGER #8", "sie acara"],
    },
  ] satisfies BeyondItem[],
};

/** The playlist on the Beyond the Screen spread. */
export const playlist = {
  label: "On repeat",
  title: "Tune in to my Spotify",
  cover: "/images/beyond/playlist-cover-hearts.webp",
  url: "https://open.spotify.com/playlist/1ngqfPtrAyDyVj0usmxgbs",
};
