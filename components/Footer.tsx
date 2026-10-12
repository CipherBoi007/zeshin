import Link from "next/link";
import Image from "next/image";
import { ADDRESS, ADDRESS_FULL, COMPANY_LINKS, NAV, PHONES, SITE } from "@/lib/site";
import { ICONS } from "./icons";
import CopyEmail from "./CopyEmail";

const PAGES = [{ href: "/", label: "Home" }, ...NAV];

export default function Footer() {
  return (
    <footer className="bg-graphite text-[#E9E6DF]">
      <div className="shell pb-10 pt-20 md:pt-24">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Image src="/brand/logo-mark-offwhite.svg" alt="" width={46} height={50} className="h-[48px] w-auto" />
              <Image src="/brand/wordmark-offwhite.svg" alt="Zeshin" width={190} height={47} className="h-[40px] w-auto" />
            </div>
            <p className="mt-7 max-w-[400px] text-[17px] leading-[1.6] text-[#9AA3AF]">
              An engineering studio in {ADDRESS.locality}, {ADDRESS.region}. We build SaaS products, custom software, business websites and AI automation.
            </p>
            <div className="mono-label mt-9 text-[#7C8591]">Elsewhere</div>
            <div className="mt-3 flex items-center gap-1 -ml-2.5">
              {COMPANY_LINKS.map((link) => {
                const Icon = ICONS[link.kind];
                if (link.href) {
                  return (
                    <a
                      key={link.kind}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Zeshin on ${link.label} (opens in new tab)`}
                      className="flex h-11 w-11 items-center justify-center text-[#9AA3AF] transition-colors hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  );
                }
                return (
                  <span
                    key={link.kind}
                    aria-disabled="true"
                    title={`${link.label} — coming soon`}
                    className="flex h-11 w-11 items-center justify-center opacity-40 text-[#9AA3AF] cursor-default select-none"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <div className="mono-label text-[#7C8591]">Pages</div>
            <ul className="mt-5 space-y-3">
              {PAGES.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[17px] text-[#F2F4F7] transition-colors hover:text-orange">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <div className="mono-label text-[#7C8591]">Write or call</div>
            <div className="mt-5">
              <CopyEmail text={SITE.email} className="font-script text-[clamp(22px,1.9vw,26px)] italic leading-tight text-[#F2F4F7] hover:text-orange" hintClassName="text-[#7C8591]" />
            </div>
            <ul className="mt-6 space-y-2">
              {PHONES.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="text-[16px] text-[#F2F4F7] transition-colors hover:text-orange">{p.display}</a>
                </li>
              ))}
            </ul>
            <div className="mono-label mt-9 text-[#7C8591]">Find us</div>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#F2F4F7]">{ADDRESS_FULL}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[#262D36] pt-7 font-mono text-[11px] text-[#7C8591] md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Zeshin — A Blunar.Co company.</span>
          <span>{SITE.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
