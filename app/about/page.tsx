import Image from "next/image";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import MaskLines from "@/components/MaskLines";
import { Eyebrow, EmOrange } from "@/components/ui";
import PlaceMap from "@/components/PlaceMap";
import { ADDRESS, BELIEFS, IMAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — a small studio, built to last",
  description:
    `Zeshin is an engineering company in ${ADDRESS.locality}, ${ADDRESS.region}, and a Blunar.Co company — young, small, and here for the long run.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="pb-14 pt-14 md:pt-20">
        <div className="shell">
          <Reveal onLoad><Eyebrow>About Zeshin</Eyebrow></Reveal>
          <MaskLines className="h-display mt-8 text-[clamp(34px,8vw,112px)]" lines={["A small studio,", "built to last."]} />
          <Reveal onLoad delay={0.8}>
            <p className="mt-9 max-w-[560px] text-[18px] leading-[1.65] text-muted md:text-[19px]">
              Zeshin is an engineering company in {ADDRESS.locality}, {ADDRESS.region}. We&apos;re a Blunar.Co company — young, small, and here for the long run.
            </p>
            <p className="mono-label mt-6 !text-[10.5px]">Founded 6 August 2026 · {ADDRESS.locality}, {ADDRESS.region}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="space-y-7 text-[18px] leading-[1.7] lg:col-span-7">
            {[
              "We build SaaS products, custom software, business websites and AI automation. Some of what we make is ours, and some of it we build for other businesses. Both get the same care.",
              "Zeshin came out of Blunar.Co with a simple idea: software made with the same patience as a well-built house. Not the fastest, not the loudest — just honest tools that hold up.",
              "We're engineers first. We write the code, answer the email, and sit with you while it works. If something breaks, the person who built it is the person who fixes it.",
            ].map((t, i) => (
              <Reveal as="p" key={i} delay={i * 0.1} className="max-w-[560px] text-ink/90">{t}</Reveal>
            ))}
          </div>
          <Reveal className="lg:col-span-5">
            <div className="relative ml-auto max-w-[460px]">
              <Image src={IMAGES.studio} alt="Zeshin studio interior with warm lighting and wooden furniture" width={800} height={1000} className="aspect-[4/5] h-auto w-full object-cover" />
              <span className="absolute -bottom-4 right-[-8px] rotate-[2deg] border border-line bg-card px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">The studio, more or less</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper2 py-24 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal><Eyebrow>Why Ramanathapuram</Eyebrow></Reveal>
            <Reveal delay={0.08} as="h2" className="h-display mt-6 text-[clamp(36px,4.4vw,58px)]">
              Quiet place, <span className="em">clear work.</span>
            </Reveal>
            <Reveal delay={0.16} className="mt-12">
              <PlaceMap />
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-4">
            <Reveal as="p" className="max-w-[560px] text-[18px] leading-[1.7]">
              Most software is made in big cities, at great speed and great noise. We work from a quieter place, and we think it shows in what we make — less noise, more attention.
            </Reveal>
            <Reveal as="p" delay={0.1} className="mt-6 max-w-[560px] text-[18px] leading-[1.7]">
              Ramanathapuram is home. We&apos;re building for the businesses around us first — the canteens, schools, clinics and workshops we can actually visit — and for anyone, anywhere, who wants things made properly.
            </Reveal>
            <Reveal delay={0.2} className="mt-10 max-w-[560px] border border-line bg-card p-7">
              <p className="mono-label !text-[10px]">Our parent company</p>
              <p className="mt-3 font-script text-[30px] italic leading-tight">Zeshin is a Blunar.Co company.</p>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-muted">The name came with us: the interlocking Z, drawn once and kept exactly as it was.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <Reveal><Eyebrow>What we believe</Eyebrow></Reveal>
            <Reveal delay={0.08} as="h2" className="h-display mt-6 text-[clamp(38px,4.6vw,60px)]">
              Four things <br />we <EmOrange>mean.</EmOrange>
            </Reveal>
          </div>
          <ul className="border-t border-line lg:col-span-8">
            {BELIEFS.map((b, i) => (
              <Reveal as="li" key={b.n} delay={i * 0.08} className="grid grid-cols-[34px_1fr] gap-x-4 border-b border-line py-8 md:grid-cols-[48px_1fr]">
                <span className="pt-2 font-mono text-[12px] text-orange">{b.n}</span>
                <div>
                  <h3 className="font-display text-[26px] leading-tight md:text-[30px]">{b.t}</h3>
                  <p className="mt-2.5 max-w-[460px] text-[16.5px] leading-[1.6] text-muted">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
