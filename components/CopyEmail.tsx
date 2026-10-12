"use client";

import { useState } from "react";

/** Underlined email — tap/click copies it. Shows "Copied" for 2 seconds. */
export default function CopyEmail({ text, className = "", hintClassName = "" }: { text: string; className?: string; hintClassName?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement("textarea");
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch {}
      t.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  };
  return (
    <span className="inline-flex flex-col items-start">
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address ${text}`}
        className={`break-all border-b border-current/40 text-left transition-colors hover:border-current ${className}`}
      >
        {text}
      </button>
      <span aria-live="polite" className={`mt-2 font-mono text-[10px] uppercase tracking-[0.2em] ${hintClassName}`}>
        {done ? "✓ Copied" : "Tap to copy"}
      </span>
    </span>
  );
}
