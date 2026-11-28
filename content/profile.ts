/**
 * Copy for the hero, about, areas, process, "now" and beyond-code
 * sections. Keep it factual: only things Dendra has actually done.
 */

export const hero = {
  statement: "I build things to understand them: websites, AI tools, civic data and short animated films.",
  ctaPrimary: "See my work",
  ctaSecondary: "Get in touch",
};

export const about = {
  lede: "I’m Dendra, a first-year computing student in Bali who learns by building. If I’m curious how something works, I try to make one.",
  paragraphs: [
    {
      title: "What I work on",
      text: "Most of my time goes into web development, and more and more of it into artificial intelligence and machine learning. Python handles the jobs behind the scenes, like pulling data out of long documents or mixing audio for a film.",
    },
    {
      title: "How I learn",
      text: "I learn fastest with a real goal. I pick a problem, read whatever I need, ship a first version and keep improving it. My notes live in Obsidian, so every experiment leaves something behind.",
    },
    {
      title: "Problems I like",
      text: "The ones where the information exists but is hard to use. A 1,227-page budget regulation is public, but almost nobody can read it. Making that kind of thing clear feels worth the effort.",
    },
  ],
  journey: [
    { when: "2024/25", what: "Chaired my school’s student council (OSIS)." },
    { when: "2026", what: "Started a computing degree." },
    { when: "2026", what: "Made six animated shorts with code and AI." },
    { when: "2026", what: "Launched KowiVerse and built CivicBudget Bali." },
  ],
};

/** Areas of exploration, each tied to work that shows it. No skill levels. */
export const areas: { name: string; note: string; seenIn: string[] }[] = [
  {
    name: "Web development",
    note: "Where most of my projects live: Next.js, React and TypeScript, styled with Tailwind.",
    seenIn: ["KowiVerse", "CivicBudget Bali", "This site"],
  },
  {
    name: "Python programming",
    note: "For the work behind the scenes: extracting data from PDFs, checking it, and mixing audio.",
    seenIn: ["CivicBudget Bali data pipeline", "Audio for the shorts"],
  },
  {
    name: "Artificial intelligence",
    note: "As a building block and a tool: an assistant that answers only from official data, and films made with AI.",
    seenIn: ["CivicAI assistant", "Animated shorts", "Local models with Ollama"],
  },
  {
    name: "Machine learning",
    note: "Still early. I’m learning how models are trained and evaluated, starting from the basics.",
    seenIn: ["Currently learning"],
  },
  {
    name: "Creative technology",
    note: "Code as a way to tell stories: 3D scenes and characters in three.js, rendered into films with Remotion.",
    seenIn: ["Animated shorts", "Balinese folk tales (in progress)"],
  },
  {
    name: "Digital product development",
    note: "Taking an idea all the way to something people can use or pay for.",
    seenIn: ["KowiVerse", "CivicBudget Bali"],
  },
];

/** The four stages, with a real example for each. */
export const process: { step: string; name: string; text: string; example: string }[] = [
  {
    step: "01",
    name: "Discover",
    text: "Understand the problem before writing code. Who is it for, and what do they actually need?",
    example: "CivicBudget Bali started from the regulation itself: 1,227 pages of numbers most people never see.",
  },
  {
    step: "02",
    name: "Explore",
    text: "Research ideas, tools and possible solutions, and try the promising ones quickly.",
    example: "Local language models with Ollama, three.js scenes, PDF extraction: most experiments start as notes in Obsidian.",
  },
  {
    step: "03",
    name: "Build",
    text: "Turn the idea into something that works from end to end, not just a screen.",
    example: "KowiVerse went from an idea to a live site with a video showcase, pricing and a checkout link.",
  },
  {
    step: "04",
    name: "Refine",
    text: "Test it, fix what breaks, and polish it until it feels right.",
    example: "CivicBudget Bali runs 74 automated checks against the source document before any number is shown.",
  },
];

export const now = {
  updated: "November 2026",
  rotating: ["machine learning", "Python", "creative coding", "modern frontend", "digital products"],
  items: [
    { topic: "AI & machine learning", detail: "How models are trained and evaluated, and running open models such as Qwen, Llama and Gemma locally with Ollama." },
    { topic: "Modern frontend", detail: "Motion, accessibility and materials like the liquid glass on this site." },
    { topic: "Python", detail: "Scripting and data work, plus the fundamentals from my first-year programming classes." },
    { topic: "Creative coding", detail: "Procedural characters and 3D scenes in three.js, for a series of Balinese folk tales." },
    { topic: "Digital products", detail: "What it takes to ship something small that people are willing to pay for." },
  ],
};

export const beyond = {
  intro: "Away from the editor I’m usually telling a story, organising something or holding a microphone.",
  items: [
    {
      name: "Storytelling",
      text: "I write the scripts and record the narration for my animated shorts. The code is only half of a film; the story is the other half.",
    },
    {
      name: "Organising events",
      text: "I’m on the events committee (sie acara) for INTEGER 8, which means planning the programme and making sure it runs on time.",
    },
    {
      name: "Public speaking",
      text: "As chair of my school’s student council (Ketua OSIS), I spent a lot of time on stage. That’s the moment in the photo.",
    },
  ],
};
