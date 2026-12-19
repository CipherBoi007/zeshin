import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import MaskLines from "@/components/MaskLines";
import { Arrow, Eyebrow } from "@/components/ui";
import { PHONES, SITE, TEAM, realLinks } from "@/lib/site";
import TeamGrid from "@/components/TeamCard";

export const metadata: Metadata = {
  title: "Team — three people, one studio",
  description:
    "Zeshin is run by three people: Nandhu S Mahendran (Founder & CEO), Yogesh V (Co-Founder & COO) and Sulthan Syed Ibrahim J (Co-Founder & CFO).",
  alternates: { canonical: "/team" },
};

const ld = {
  "@context": "https://schema.org",
  "@graph": TEAM.map((m) => {
    const portfolio = m.links.find((l) => l.kind === "web" && Boolean(l.href));
    const sameAsLinks = realLinks(m.links).map((l) => l.href);
    return {
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      ...(portfolio?.href ? { url: portfolio.href } : {}),
      sameAs: sameAsLinks,
      worksFor: {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: "Zeshin",
        url: SITE.url,
      },
    };
  }),
};

export default function TeamPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="pb-12 pt-14 md:pt-20">
        <div className="shell">
          <Reveal onLoad><Eyebrow>The team</Eyebrow></Reveal>
          <MaskLines className="h-display mt-8 text-[clamp(40px,9vw,128px)]" lines={["Small,", "on purpose."]} />
          <Reveal onLoad delay={0.8}>
            <p className="mt-9 max-w-[560px] text-[18px] leading-[1.65] text-muted md:text-[19px]">
              Three people run Zeshin. We don&apos;t have a hierarchy page — we have roles, and each of us answers for ours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 pt-8 md:pb-24">
        <TeamGrid team={TEAM} />
      </section>

      <section className="bg-paper2 py-20 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal as="h2" className="h-display text-[clamp(34px,4.4vw,56px)]">
              Easiest way to reach us? <span className="em">Just call.</span>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[460px] text-[17px] leading-[1.6] text-muted">
                Any of these numbers gets you one of us. Or write — we answer our own email.
              </p>
              <Link href="/contact" className="u-link mt-7">Write to us <Arrow /></Link>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-6">
            <ul className="border-t border-line">
              {PHONES.map((p) => (
                <li key={p.tel} className="border-b border-line">
                  <a href={`tel:${p.tel}`} className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-orange-deep">
                    <span className="font-display text-[clamp(26px,3vw,36px)] leading-none tracking-[-0.01em]">{p.display}</span>
                    <span className="mono-label !text-[10px] transition-colors group-hover:text-orange-deep">Call <span aria-hidden="true">↗</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
