"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import type { LinkKind, ProfileLink, TeamMember } from "@/lib/site";
import { ICONS } from "./icons";
import Reveal from "./Reveal";

const OFFSET = ["md:mt-0", "md:mt-12", "md:mt-4"];
const TILT = ["-rotate-[1deg]", "rotate-[1deg]", "-rotate-[0.6deg]"];
const FIXED_LINK_ORDER: LinkKind[] = ["web", "linkedin", "instagram"];

function getLinkDisplay(link: ProfileLink): string {
  if (link.handle) {
    if (link.kind === "instagram") return `@${link.handle.replace(/^@/, "")}`;
    if (link.kind === "linkedin") return link.handle.startsWith("in/") ? link.handle : `in/${link.handle}`;
    return link.handle;
  }
  if (link.href) {
    try {
      const url = new URL(link.href);
      return url.hostname.replace(/^www\./, "");
    } catch {
      return link.href;
    }
  }
  return "";
}

function usePrefersReducedMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduce(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduce;
}

type TeamCardProps = {
  member: TeamMember;
  tilt: string;
  flipped: boolean;
  onFlip: () => void;
  onClose: () => void;
};

export function TeamCard({ member, tilt, flipped, onFlip, onClose }: TeamCardProps) {
  const photoButtonRef = useRef<HTMLButtonElement>(null);
  const firstRealLinkRef = useRef<HTMLAnchorElement>(null);
  const backFlipButtonRef = useRef<HTMLButtonElement>(null);
  const prevFlippedRef = useRef(flipped);
  const reduce = usePrefersReducedMotion();

  // Sort member links in fixed order: Globe = Portfolio, LinkedIn, Instagram
  const orderedLinks = FIXED_LINK_ORDER.map((kind) => {
    const existing = member.links.find((l) => l.kind === kind);
    if (existing) return existing;
    const defaultLabel = kind === "web" ? "Portfolio" : kind === "linkedin" ? "LinkedIn" : "Instagram";
    return { kind, label: defaultLabel, href: null };
  });

  const firstRealLinkIndex = orderedLinks.findIndex((l) => Boolean(l.href));

  // Focus management: when flipped becomes true, move focus to the first link on the back.
  useEffect(() => {
    if (flipped && !prevFlippedRef.current) {
      const t = setTimeout(() => {
        const target = firstRealLinkRef.current ?? backFlipButtonRef.current;
        target?.focus();
      }, 50);
      return () => clearTimeout(t);
    }
    prevFlippedRef.current = flipped;
  }, [flipped]);

  const handleFlipBack = () => {
    onClose();
    photoButtonRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && flipped) {
      e.preventDefault();
      e.stopPropagation();
      handleFlipBack();
    }
  };

  const handleBackClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) {
      return;
    }
    handleFlipBack();
  };

  return (
    <article className={`group relative select-none ${tilt}`} onKeyDown={handleKeyDown}>
      {/* FLIP SCENE: Sized to photo frame only */}
      <div className="flip-scene relative aspect-[4/5] w-full" style={{ perspective: "1100px" }}>
        <div
          className="flip-inner relative h-full w-full"
          style={
            reduce
              ? undefined
              : {
                  transformStyle: "preserve-3d",
                  transition: "transform 700ms cubic-bezier(0.2, 0.7, 0.2, 1)",
                  transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }
          }
        >
          {/* FRONT FACE: photo frame button */}
          <button
            ref={photoButtonRef}
            type="button"
            aria-pressed={flipped}
            aria-label={`${member.name}, ${member.role}. Flip photo to show profile links`}
            aria-hidden={flipped}
            inert={flipped ? ("" as unknown as boolean) : undefined}
            onClick={onFlip}
            className="face front absolute inset-0 block h-full w-full overflow-hidden border-[6px] border-card bg-card text-left shadow-[0_1px_0_#E4DFD5] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange"
            style={
              reduce
                ? {
                    opacity: flipped ? 0 : 1,
                    transition: "opacity 200ms ease",
                    pointerEvents: flipped ? "none" : "auto",
                  }
                : {
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }
            }
          >
            <Image
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              width={800}
              height={1000}
              className="h-full w-full object-cover pointer-events-none"
              unoptimized={member.photo.endsWith(".svg")}
            />
          </button>

          {/* BACK FACE: Polaroid back (sibling layer, not inside button) */}
          <div
            aria-hidden={!flipped}
            inert={!flipped ? ("" as unknown as boolean) : undefined}
            onClick={handleBackClick}
            className="face back absolute inset-0 flex flex-col justify-between overflow-hidden border-[6px] border-card bg-[#FBF8F1] p-5 sm:p-6 shadow-[0_1px_0_#E4DFD5]"
            style={
              reduce
                ? {
                    opacity: flipped ? 1 : 0,
                    transition: "opacity 200ms ease",
                    pointerEvents: flipped ? "auto" : "none",
                    boxShadow:
                      "inset 0 0 0 1px #E4DFD5, inset 0 0 16px rgba(27,26,23,0.04), inset 2px 2px 6px rgba(27,26,23,0.03)",
                  }
                : {
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    boxShadow:
                      "inset 0 0 0 1px #E4DFD5, inset 0 0 16px rgba(27,26,23,0.04), inset 2px 2px 6px rgba(27,26,23,0.03)",
                  }
            }
          >
            {/* Subtle paper grain texture */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.025] mix-blend-multiply"
              style={{
                backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
              }}
              aria-hidden="true"
            />

            {/* Translucent cream masking tape across top corner */}
            <div
              className="pointer-events-none absolute -top-1.5 right-6 h-4 w-12 -rotate-6 bg-[#EFE8D6]/80 shadow-[0_1px_2px_rgba(27,26,23,0.08)] z-10"
              aria-hidden="true"
            />

            {/* Top row: Ink stamp (left) + Postmark (right) */}
            <div className="flex items-center justify-between gap-2 z-10">
              <div className="flex items-center gap-1.5 sm:gap-2 -rotate-[4deg] select-none pointer-events-none origin-left">
                <div className="rounded-[3px] border border-orange/85 px-1.5 py-0.5 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] text-orange-deep/90 leading-none shadow-[0_0_0_0.5px_rgba(255,90,31,0.2)]">
                  ZESHIN · RAMANATHAPURAM
                </div>
                <Image
                  src="/brand/logo-mark-orange.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-[18px] w-[18px] sm:h-[20px] sm:w-[20px] opacity-85 flex-shrink-0"
                  aria-hidden="true"
                  unoptimized
                />
              </div>

              {/* Faint postmark circle (optional, hidden if crowded / mobile) */}
              <div
                className="hidden sm:flex h-8 w-8 flex-col items-center justify-center rounded-full border border-dashed border-muted/35 text-muted/60 font-mono text-[8.5px] rotate-[10deg] select-none pointer-events-none leading-none flex-shrink-0"
                aria-hidden="true"
              >
                <span>2026</span>
              </div>
            </div>

            {/* Middle: Member name written like handwriting in Cormorant Garamond italic + role in mono */}
            <div className="my-auto py-1 z-10">
              <h3 className="font-script italic text-ink text-[26px] sm:text-[28px] leading-[1.05] tracking-tight">
                {member.name}
              </h3>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mt-1 leading-none">
                {member.role}
              </p>
            </div>

            {/* Links list: notebook ruled lines */}
            <div className="my-auto py-1 space-y-0.5 z-10">
              {orderedLinks.map((link, idx) => {
                const Icon = ICONS[link.kind];
                const isFirstReal = idx === firstRealLinkIndex;
                const handleText = getLinkDisplay(link);

                if (link.href) {
                  return (
                    <a
                      key={link.kind}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} — ${link.label} (opens in new tab)`}
                      ref={isFirstReal ? firstRealLinkRef : undefined}
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="group/link relative flex min-h-[44px] items-center justify-between gap-3 border-b border-line py-2 text-ink transition-colors hover:text-orange-deep focus-visible:text-orange-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-deep focus-visible:outline-offset-[3px] rounded-[1px]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className="h-5 w-5 flex-shrink-0 text-ink group-hover/link:text-orange-deep group-focus-visible/link:text-orange-deep transition-colors"
                          aria-hidden="true"
                        />
                        <span className="font-body text-[15px] font-medium leading-none text-ink group-hover/link:text-orange-deep group-focus-visible/link:text-orange-deep transition-colors">
                          {link.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {handleText && (
                          <span className="font-script italic text-[14.5px] sm:text-[15.5px] text-muted group-hover/link:text-orange-deep group-focus-visible/link:text-orange-deep transition-colors truncate max-w-[130px] sm:max-w-[160px] text-right">
                            {handleText}
                          </span>
                        )}
                      </div>
                      {/* Hand-drawn style underline growing from left on hover/focus */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-[-1px] left-0 h-[1.5px] w-0 bg-orange-deep transition-all duration-300 ease-out group-hover/link:w-full group-focus-visible/link:w-full"
                      />
                    </a>
                  );
                }

                return (
                  <span
                    key={link.kind}
                    aria-disabled="true"
                    className="flex min-h-[44px] items-center justify-between gap-3 border-b border-dashed border-line py-2 opacity-45 select-none cursor-default"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="h-5 w-5 flex-shrink-0 text-ink" aria-hidden="true" />
                      <span className="font-body text-[15px] font-medium leading-none text-ink">{link.label}</span>
                    </div>
                    <span className="font-script italic text-[14.5px] sm:text-[15.5px] text-muted">
                      coming soon
                    </span>
                  </span>
                );
              })}
            </div>

            {/* Bottom row: footer line + Flip back button */}
            <div className="flex min-h-[44px] items-center justify-between gap-2 pt-1 z-10">
              <span className="hidden min-[360px]:inline font-mono text-[9px] text-muted/80 select-none">
                Zeshin — a Blunar.Co company
              </span>
              <button
                ref={backFlipButtonRef}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleFlipBack();
                }}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted hover:text-orange-deep transition-colors flex min-h-[44px] items-center gap-1 py-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-deep focus-visible:outline-offset-2 ml-auto"
              >
                Flip back ↺
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CAPTION BLOCK: NEVER rotates */}
      <div className="caption mt-7">
        <p className="mono-label !text-[10.5px] text-orange-deep">{member.role}</p>
        <h2 className="mt-2 font-display text-[30px] leading-[1.1] md:text-[32px]">{member.name}</h2>
        <p className="mt-4 text-[16.5px] leading-[1.65] text-muted">{member.d}</p>
        <button
          type="button"
          onClick={() => {
            if (flipped) {
              handleFlipBack();
            } else {
              onFlip();
            }
          }}
          aria-label={flipped ? `Flip back photo for ${member.name}` : `Flip photo to show profile links for ${member.name}`}
          className="mono-label mt-6 !text-[10.5px] text-muted/80 hover:text-orange-deep transition-colors flex items-center gap-1.5 cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange"
        >
          {flipped ? (
            <span>Flip back ↺</span>
          ) : (
            <>
              <span className="md:hidden">Tap to flip ↻</span>
              <span className="hidden md:inline">Click to flip ↻</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export default function TeamGrid({ team }: { team: TeamMember[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="shell grid gap-x-8 gap-y-16 md:grid-cols-3 md:gap-x-10">
      {team.map((m, i) => (
        <Reveal key={m.name} delay={i * 0.1} className={OFFSET[i]}>
          <TeamCard
            member={m}
            tilt={TILT[i]}
            flipped={openIndex === i}
            onFlip={() => setOpenIndex(openIndex === i ? null : i)}
            onClose={() => setOpenIndex(null)}
          />
        </Reveal>
      ))}
    </div>
  );
}

