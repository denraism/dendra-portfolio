import type { ReactNode } from "react";

/** Decorative traffic-light dots, drawn as plain outlines to stay quiet. */
function Controls() {
  return (
    <span aria-hidden="true" className="flex items-center gap-1.5">
      <span className="size-2.5 rounded-full border border-line-strong" />
      <span className="size-2.5 rounded-full border border-line-strong" />
      <span className="size-2.5 rounded-full border border-line-strong" />
    </span>
  );
}

type Props = {
  file: string;
  badge?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  titleBarProps?: React.HTMLAttributes<HTMLDivElement>;
};

/** A code-editor window: title bar with the file name, quiet body. */
export function Panel({ file, badge, children, className = "", bodyClassName = "p-5", titleBarProps }: Props) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-2/90 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] ${className}`}>
      <div {...titleBarProps} className={`flex h-11 items-center gap-3 border-b border-line px-4 ${titleBarProps?.className ?? ""}`}>
        <Controls />
        <span className="text-sm text-fog">{file}</span>
        {badge && <span className="ml-auto rounded-full border border-line px-2.5 py-0.5 text-xs text-fog">{badge}</span>}
      </div>
      <div className={`flex-1 ${bodyClassName}`}>{children}</div>
    </div>
  );
}

const TOKEN = /\{([gbrypa]):([^}]+)\}/g;

/** Renders "{g:word}"-style colour tokens as highlighted spans. */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    if (idx > last) parts.push(text.slice(last, idx));
    parts.push(
      <span key={idx} className={m[1]}>
        {m[2]}
      </span>,
    );
    last = idx + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
