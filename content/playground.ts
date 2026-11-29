/**
 * Playground: real experiments only, shown as visual tiles.
 * `kind` says what each one is, so nothing conceptual passes as shipped work.
 */

export type Experiment = {
  id: "adder" | "lens" | "ollama" | "folk-tales" | "pipeline";
  file: string;
  kind: "Interactive" | "In progress" | "Notes" | "Pipeline";
  title: string;
  caption: string;
};

export const experiments: Experiment[] = [
  { id: "adder", file: "binary-adder.tsx", kind: "Interactive", title: "4-bit adder", caption: "From my digital systems class. Flip the bits." },
  { id: "lens", file: "liquid-glass.css", kind: "Interactive", title: "Glass lens", caption: "Real refraction in the browser. Drag it." },
  { id: "ollama", file: "ollama-notes.md", kind: "Notes", title: "Local LLMs", caption: "Open models on a laptop." },
  { id: "folk-tales", file: "folk-tales/", kind: "In progress", title: "Balinese folk tales", caption: "Three new shorts." },
  { id: "pipeline", file: "story.ts", kind: "Pipeline", title: "A film as code", caption: "32 shots in one file." },
];
