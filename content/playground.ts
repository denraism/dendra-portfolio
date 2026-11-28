/**
 * Playground: real experiments only. "kind" tells the visitor what
 * they are looking at, so nothing conceptual passes as shipped work.
 *
 * Inline colour tokens in `lines`: {g:text} {b:text} {y:text} {p:text} {r:text} {a:text}.
 */

export type Experiment = {
  id: string;
  file: string;
  kind: "Interactive demo" | "In progress" | "Notes" | "Pipeline" | "Interface experiment";
  title: string;
  lines: string[];
};

export const experiments: Experiment[] = [
  {
    id: "adder",
    file: "binary-adder.tsx",
    kind: "Interactive demo",
    title: "A 4-bit adder you can poke",
    lines: [
      "Built for this site from my {y:digital systems} coursework, where I wired {g:3- to 6-bit adders} from logic gates.",
      "Flip the bits and watch the {b:carry} ripple through.",
    ],
  },
  {
    id: "lens",
    file: "liquid-glass.css",
    kind: "Interface experiment",
    title: "Refraction in the browser",
    lines: [
      "The lens in the hero bends what’s behind it with an {p:SVG displacement map} inside {b:backdrop-filter}.",
      "Chromium gets real refraction; {y:Safari} and {y:Firefox} fall back to blur. Drag the lens over the text.",
    ],
  },
  {
    id: "ollama",
    file: "ollama-notes.md",
    kind: "Notes",
    title: "Language models on a laptop",
    lines: [
      "Running open models locally with {g:Ollama}: {a:Qwen}, {a:Llama}, {a:Gemma} and {a:DeepSeek}.",
      "No cloud, just a terminal. Useful for {p:coding help} and for learning how these models behave.",
    ],
  },
  {
    id: "folk-tales",
    file: "folk-tales/",
    kind: "In progress",
    title: "Balinese folk tales, animated",
    lines: [
      "Three new shorts: {y:Barong}, {y:Dewi Danu} and {y:Manik Angkeran}.",
      "Scripts, shot plans and my own {r:narration} are done; the 3D scenes are next.",
    ],
  },
  {
    id: "pipeline",
    file: "story.ts",
    kind: "Pipeline",
    title: "A film written as code",
    lines: [
      "One short is {g:32 shots}, each with its own camera move, cast and world state.",
      "{b:Remotion} renders the frames, {p:Python} mixes the sound, {a:ffmpeg} puts them together.",
    ],
  },
];
