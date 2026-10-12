"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ADDRESS, NAV } from "@/lib/site";
import { Arrow } from "./ui";

export default function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop(); else lenis?.start();
    return () => { document.body.style.overflow = ""; lenis?.start(); };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-[6px] transition-[border-color] duration-500 border-b ${
          scrolled ? "border-line" : "border-transparent"
        }`}
      >
        <div className="shell flex h-[76px] items-center justify-between">
          <Link href="/" aria-label="Zeshin — home" className="flex items-center gap-3">
            <Image src="/brand/logo-mark-orange.svg" alt="" width={36} height={39} priority className="h-[38px] w-auto" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[22px] font-bold tracking-[-0.01em]">Zeshin</span>
              <span className="mt-1 hidden font-mono text-[8.5px] uppercase tracking-[0.2em] text-muted sm:block">A Blunar.Co company</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} className="group relative py-1 text-[15px] text-muted transition-colors hover:text-ink aria-[current=page]:text-ink" aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-orange transition-transform duration-500 ease-out ${
                    isActive(l.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
            <Link href="/contact" className="btn-line ml-1">
              Write to us <Arrow />
            </Link>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-[6px] md:hidden"
          >
            <span className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[65] flex flex-col justify-center bg-paper px-8 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {[{ href: "/", label: "Home" }, ...NAV].map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} className={`block py-2 font-display text-[44px] leading-[1.1] tracking-[-0.02em] ${isActive(l.href) ? "text-orange" : "text-ink"}`}>
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="mono-label mt-12"
            >
              {ADDRESS.locality}, {ADDRESS.region}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
