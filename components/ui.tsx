import type { ReactNode } from "react";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square">
      <path d="M4 12L12 4M5.5 4H12v6.5" />
    </svg>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="inline-block h-[7px] w-[7px] rotate-45 bg-orange" />
      <span className="mono-label">{children}</span>
    </div>
  );
}

/** "In development" chip with a continuously pulsing dot. */
export function Chip({ tilt = 0, large = false }: { tilt?: number; large?: boolean }) {
  return (
    <span
      style={{ transform: `rotate(${tilt}deg)` }}
      className={`inline-flex items-center gap-2 border border-orange/60 bg-orange/[0.06] font-mono uppercase tracking-[0.18em] text-orange-deep ${
        large ? "px-3 py-1.5 text-[10.5px]" : "px-2.5 py-1 text-[9.5px]"
      }`}
    >
      <span aria-hidden="true" className="h-[6px] w-[6px] animate-pulseDot rounded-full bg-orange" />
      In development
    </span>
  );
}

export function Em({ children }: { children: ReactNode }) {
  return <span className="em">{children}</span>;
}
export function EmOrange({ children }: { children: ReactNode }) {
  return <span className="em text-orange">{children}</span>;
}
