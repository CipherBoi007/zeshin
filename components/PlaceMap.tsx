import { ADDRESS, ADDRESS_FULL } from "@/lib/site";

/**
 * Quiet map of Ramanathapuram (OpenStreetMap embed — free, no API key).
 * The embed is oversized and shifted so its own zoom buttons / footer strip sit
 * outside the clipped frame; a small OpenStreetMap credit is kept on the card
 * as the licence requires. Toned with a CSS filter for the cream palette.
 * The pin marks the town centre (approximate); the card links out to the full map.
 */
const LAT = 9.3639;
const LON = 78.8395;
const D = 0.05;
const SRC = `https://www.openstreetmap.org/export/embed.html?bbox=${LON - D}%2C${LAT - D * 0.75}%2C${LON + D}%2C${LAT + D * 0.75}&layer=mapnik`;
const LINK = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LON}#map=15/${LAT}/${LON}`;
const BLEED = 64; // px hidden above and below the visible frame

export default function PlaceMap() {
  return (
    <div className="relative max-w-[460px]">
      <a
        href={LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${ADDRESS_FULL} on the map`}
        className="group relative block -rotate-[1.2deg] border-[6px] border-card bg-card shadow-[0_1px_0_#E4DFD5]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper2">
          <iframe
            title={`Map of ${ADDRESS_FULL}`}
            src={SRC}
            loading="lazy"
            tabIndex={-1}
            style={{ top: -BLEED, height: `calc(100% + ${BLEED * 2}px)` }}
            className="pointer-events-none absolute left-0 w-full border-0 [filter:grayscale(1)_sepia(.35)_contrast(.92)_brightness(1.04)]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-paper/10 mix-blend-multiply" />
          <svg aria-hidden="true" viewBox="0 0 32 44" className="absolute left-1/2 top-1/2 h-11 w-8 -translate-x-1/2 -translate-y-full drop-shadow-sm" fill="none">
            <path d="M16 1C8.3 1 2 7.2 2 14.8 2 25.5 16 43 16 43s14-17.5 14-28.2C30 7.2 23.7 1 16 1z" fill="#FF5A1F" />
            <circle cx="16" cy="15" r="5.5" fill="#F8F5F0" />
          </svg>
        </div>
        <span className="absolute -bottom-4 left-4 right-4 w-fit max-w-[calc(100%-2rem)] rotate-[2deg] border border-line bg-card px-3 py-1.5 font-mono text-[10px] uppercase leading-snug tracking-[0.18em] text-muted transition-colors group-hover:text-ink">
          {ADDRESS.line1} ↗
        </span>
      </a>
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-9 block font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/80 hover:text-ink"
      >
        © OpenStreetMap contributors
      </a>
    </div>
  );
}
