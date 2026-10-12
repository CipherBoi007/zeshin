import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import MaskLines from "@/components/MaskLines";
import HeroMark from "@/components/HeroMark";
import Marquee from "@/components/Marquee";
import { Arrow, Chip, Eyebrow, EmOrange } from "@/components/ui";
import { ADDRESS, IMAGES, PRODUCTS, SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Zeshin — Technology that moves businesses forward" },
  description:
    `An engineering studio in ${ADDRESS.locality}, ${ADDRESS.region}. We build SaaS products, custom software, business websites and AI automation.`,
  alternates: { canonical: "/" },
};

const PRINCIPLES = [
  { n: "01", t: "We start on paper", d: "Every product begins as sketches and plain sentences. If it doesn't make sense on paper, it won't make sense in code." },
  { n: "02", t: "We use what we build", d: "Our own tools run our studio first. If they slow us down, we fix them before anyone else has to live with them." },
  { n: "03", t: "We stay reachable", d: "No portals, no ticket numbers. You talk to the people building the thing." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="shell grid items-center gap-12 pb-24 pt-14 md:pb-28 md:pt-20 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-8">
            <Reveal onLoad>
              <Eyebrow>An engineering studio — {ADDRESS.locality}, {ADDRESS.region}</Eyebrow>
            </Reveal>
            <MaskLines
              className="h-display mt-8 whitespace-nowrap text-[clamp(33px,8.4vw,96px)]"
              lines={[
                "Technology that",
                <span key="2"><span className="em">moves</span> businesses</span>,
                <span key="3">forward<span className="text-orange">.</span></span>,
              ]}
              delay={0.2}
              stagger={0.16}
            />
            <Reveal onLoad delay={1.0}>
              <p className="mt-9 max-w-[560px] text-[19px] leading-[1.6] text-muted md:text-[20px]">
                We build SaaS products, custom software, business websites and AI automation — for businesses that would rather see things working than promised.
              </p>
            </Reveal>
            <Reveal onLoad delay={1.15}>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/products" className="btn-ink">See what we&apos;re building</Link>
                <Link href="/contact" className="u-link">Write to us <Arrow /></Link>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <HeroMark />
          </div>
        </div>
        <Reveal onLoad delay={1.5} className="shell hidden pb-6 md:block">
          <span className="mono-label inline-flex items-center gap-2"><span aria-hidden="true">↓</span> Scroll</span>
        </Reveal>
      </section>

      <Marquee />

      {/* WHAT WE DO */}
      <section className="py-24 md:py-32">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><Eyebrow>What we do</Eyebrow></Reveal>
            <Reveal delay={0.08} as="h2" className="h-display mt-6 text-[clamp(38px,5vw,68px)]">
              Four things, done <EmOrange>properly.</EmOrange>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-[420px] text-[18px] leading-[1.65] text-muted">
                We&apos;re a small team, so we keep the list short. Each of these is something we&apos;ve built, broken and rebuilt enough times to do well.
              </p>
              <Link href="/products" className="u-link mt-8">See the products <Arrow /></Link>
            </Reveal>
          </div>
          <ul className="border-t border-line lg:col-span-7">
            {SERVICES.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 0.08} className="group -mx-4 grid grid-cols-[34px_1fr] gap-x-4 border-b border-line px-4 py-8 transition-colors duration-300 hover:bg-paper2 md:grid-cols-[48px_1fr]">
                <span className="pt-2 font-mono text-[12px] text-orange">{s.n}</span>
                <div>
                  <h3 className="font-display text-[28px] leading-tight transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-[32px]">{s.t}</h3>
                  <p className="mt-2.5 max-w-[480px] text-[16.5px] leading-[1.6] text-muted">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* IN DEVELOPMENT */}
      <section className="bg-paper2 py-24 md:py-32">
        <div className="shell">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[640px]">
              <Reveal><Eyebrow>On the bench</Eyebrow></Reveal>
              <Reveal delay={0.08} as="h2" className="h-display mt-6 text-[clamp(38px,5vw,68px)]">
                In development, <span className="em">honestly.</span>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 text-[18px] leading-[1.65] text-muted">
                  All five products are being built right now. None of them are launched. We say that plainly, because most people don&apos;t.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <Link href="/products" className="btn-line">The full list <Arrow /></Link>
            </Reveal>
          </div>

          <ul className="mt-14 border-t border-line">
            {PRODUCTS.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 0.06}>
                <Link href="/products" className="group -mx-4 grid grid-cols-[34px_1fr_auto] items-center gap-x-4 gap-y-2 border-b border-line px-4 py-6 transition-colors duration-300 hover:bg-card md:grid-cols-[48px_240px_1fr_auto] md:gap-x-6">
                  <span className="font-mono text-[12px] text-orange">{p.n}</span>
                  <span className="font-display text-[26px] leading-tight md:text-[30px]">{p.name}</span>
                  <span className="col-start-2 row-start-2 text-[15.5px] leading-[1.5] text-muted md:col-start-3 md:row-start-1">{p.short}</span>
                  <span className="row-span-2 self-center md:row-span-1"><Chip /></span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-24 md:py-32">
        <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="group overflow-hidden">
                <Image src={IMAGES.blueprint} alt="Hand-drawn app wireframes in a sketchbook on a wooden desk, with a pencil, eraser and coffee" width={1484} height={1060} className="h-auto w-full transition-transform duration-[700ms] ease-out group-hover:scale-[1.02]" />
              </div>
              <span className="absolute -bottom-4 left-4 -rotate-[3deg] border border-line bg-card px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Sketch first, always.</span>
            </div>
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal><Eyebrow>How we work</Eyebrow></Reveal>
            <Reveal delay={0.08} as="h2" className="h-display mt-6 text-[clamp(36px,4.6vw,62px)]">
              Slow software, made <span className="em">by hand.</span>
            </Reveal>
            <ul className="mt-10 border-t border-line">
              {PRINCIPLES.map((p, i) => (
                <Reveal as="li" key={p.n} delay={i * 0.1} className="grid grid-cols-[34px_1fr] gap-x-4 border-b border-line py-6 md:grid-cols-[48px_1fr]">
                  <span className="pt-1.5 font-mono text-[12px] text-orange">{p.n}</span>
                  <div>
                    <h3 className="font-display text-[24px] leading-tight">{p.t}</h3>
                    <p className="mt-2 max-w-[460px] text-[16px] leading-[1.6] text-muted">{p.d}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* STUDIO NOTE */}
      <section className="bg-card py-24 md:py-28">
        <div className="shell">
          <Reveal as="p" className="max-w-[940px] font-script text-[clamp(34px,5vw,64px)] italic leading-[1.1] tracking-[-0.01em]">
            &ldquo;We&apos;d rather build the right thing slowly than the wrong thing quickly.&rdquo;
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mono-label mt-8">— The whole company plan, really</p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal><Eyebrow>Say hello</Eyebrow></Reveal>
            <Reveal delay={0.08} as="h2" className="h-display mt-6 text-[clamp(44px,7vw,100px)]">
              Something in mind?<br /><span className="em">Tell us.</span>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.16}>
              <p className="max-w-[420px] text-[18px] leading-[1.6] text-muted">
                Write to us about a product, a website, an automation — or just to say you run a business here and this page made you curious.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <Link href="/contact" className="btn-ink mt-8">Write to us <Arrow /></Link>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{SITE.email}</p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
