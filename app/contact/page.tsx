import Image from "next/image";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import MaskLines from "@/components/MaskLines";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import { Eyebrow } from "@/components/ui";
import { ADDRESS, PHONES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — tell us what you're building",
  description: "Write to Zeshin about a product, a website, an automation or a business problem. Call, email or use the form — real people reply, usually within a couple of working days.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="pb-14 pt-14 md:pt-20">
        <div className="shell">
          <Reveal onLoad><Eyebrow>Contact</Eyebrow></Reveal>
          <MaskLines className="h-display mt-8 text-[clamp(34px,8vw,112px)]" lines={["Tell us what", "you're building."]} />
          <Reveal onLoad delay={0.8}>
            <p className="mt-9 max-w-[640px] text-[18px] leading-[1.65] text-muted md:text-[19px]">
              A product, a website, an automation, or a business problem you can&apos;t quite name yet — we read everything, and we reply ourselves.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 pt-8 md:pb-32">
        <div className="shell grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col lg:col-span-5">
            <Reveal className="bg-graphite p-8 text-paper md:p-10">
              <div className="flex items-center gap-4">
                <Image src="/brand/logo-mark-offwhite.svg" alt="" width={44} height={48} className="h-[48px] w-auto" />
                <p className="font-script text-[32px] italic">Prefer email?</p>
              </div>
              <div className="mt-7">
                <CopyEmail text={SITE.email} className="font-script text-[clamp(24px,2.6vw,32px)] italic leading-tight hover:text-orange" hintClassName="text-[#7C8591]" />
              </div>
              <p className="mt-7 text-[15px] leading-[1.6] text-[#9AA3AF]">It reaches all of us. No info@ black holes, no ticket numbers.</p>
            </Reveal>

            <Reveal delay={0.08} className="mt-10 flex flex-1 flex-col border border-line bg-card p-8 md:p-10">
              <p className="font-script text-[30px] italic leading-tight">Rather talk? Call us.</p>
              <ul className="mt-5">
                {PHONES.map((p) => (
                  <li key={p.tel} className="border-t border-line first:border-t-0">
                    <a href={`tel:${p.tel}`} className="flex items-center justify-between gap-4 py-3.5 font-display text-[24px] leading-none transition-colors hover:text-orange-deep">
                      {p.display}
                      <span aria-hidden="true" className="font-mono text-[12px] text-muted">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

          </div>

          <Reveal delay={0.1} className="flex lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>

        <div className="shell mt-20"><Reveal className="grid gap-6 border-t border-line pt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5"><Eyebrow>Find us</Eyebrow></div>
          <div className="lg:col-span-7">
            <p className="font-display text-[clamp(24px,2.8vw,34px)] leading-tight">
              {ADDRESS.line1}
              <br />
              {ADDRESS.locality} – {ADDRESS.postalCode}, {ADDRESS.region}
            </p>
            <p className="mt-3 text-[17px] text-muted">We work from here, with clients anywhere.</p>
            <p className="mono-label mt-6 !text-[10.5px]">Usually we reply within a couple of working days.</p>
          </div>
        </Reveal></div>
      </section>
    </>
  );
}
