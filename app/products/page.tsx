import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import MaskLines from "@/components/MaskLines";
import { Arrow, Chip, Eyebrow } from "@/components/ui";
import { PRODUCTS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products — all five in development",
  description:
    "Canteen, School, Campus, Food Delivery and Health — five Zeshin products, all honestly in development. Nothing here is launched yet.",
  alternates: { canonical: "/products" },
};

const ld = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Zeshin products",
  itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, description: p.lead })),
};

export default function ProductsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="pb-16 pt-14 md:pb-20 md:pt-20">
        <div className="shell">
          <Reveal onLoad><Eyebrow>Products — all five in progress</Eyebrow></Reveal>
          <MaskLines className="h-display mt-8 text-[clamp(34px,8vw,112px)]" lines={["Everything here is", "in development."]} delay={0.15} />
          <Reveal onLoad delay={0.8}>
            <p className="mt-9 max-w-[620px] text-[18px] leading-[1.65] text-muted md:text-[19px]">
              We&apos;re building five products at our own pace, from Ramanathapuram. Nothing on this page is launched. There are no waitlists and no pretend screenshots. When something is ready, it will say so right here.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="shell">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.n} as="section" className="grid gap-8 border-t border-line py-14 md:grid-cols-12 md:gap-10 md:py-16">
              <div className="md:col-span-5">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[12px] text-orange">{p.n}</span>
                  <Chip large tilt={i % 2 === 0 ? -2 : 2} />
                </div>
                <h2 className="h-display mt-5 text-[clamp(40px,5vw,68px)]">{p.name}</h2>
                <p className="mono-label mt-4 !text-[10px]">Status — in development, not launched</p>
              </div>
              <div className="md:col-span-7 md:pl-6">
                <p className="max-w-[560px] text-[18px] leading-[1.65] text-ink/90">{p.lead}</p>
                <p className="mono-label mt-9 !text-[10px]">What it will do</p>
                <ul className="mt-3 max-w-[460px]">
                  {p.does.map((d) => (
                    <li key={d} className="flex items-baseline gap-3 border-b border-line py-3 text-[16.5px]">
                      <span aria-hidden="true" className="font-mono text-orange">+</span>{d}
                    </li>
                  ))}
                </ul>
                <p className="mono-label mt-7 !text-[10px]">Built for — {p.for}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper2 py-20 md:py-24">
        <div className="shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal as="h2" className="h-display max-w-[640px] text-[clamp(34px,4.4vw,56px)]">Want one of these for your business?</Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] text-muted">
                We&apos;ll tell you exactly how far along it is — and whether it fits what you do. No pitch decks.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.18}>
            <Link href="/contact" className="btn-ink">Write to us <Arrow /></Link>
            <span className="sr-only">{SITE.email}</span>
          </Reveal>
        </div>
      </section>
    </>
  );
}
