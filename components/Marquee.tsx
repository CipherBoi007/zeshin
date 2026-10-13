const ITEMS = ["SaaS products", "Custom software", "Business websites", "AI automation", "Made in Ramanathapuram"];

function Row() {
  return (
    <>
      {ITEMS.map((t) => (
        <span key={t} className="flex shrink-0 items-center gap-8 pr-8 md:gap-10 md:pr-10">
          <span className="font-script text-[28px] italic leading-none md:text-[34px]">{t}</span>
          <span aria-hidden="true" className="text-[22px] leading-none text-orange">✳</span>
        </span> 
      ))}
    </>
  );
}

/** One slow continuous loop (48s), pauses on hover. */
export default function Marquee() {
  return (
    <div className="group overflow-hidden border-y border-line bg-paper2 py-5" aria-label="What we do">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center"><Row /><Row /></div>
        <div className="flex shrink-0 items-center" aria-hidden="true"><Row /><Row /></div>
      </div>
    </div>
  );
}
