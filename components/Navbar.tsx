"use client";

import { useEffect, useState } from "react";
import { NAV, WA_URL } from "@/lib/site";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";
import { Logo, external } from "./ui";

/**
 * `current`: path halaman saat ini bila bukan beranda (mis. "/homecare").
 * Di beranda, tautan memakai anchor "#..." dan menu aktif mengikuti gulir.
 */
export function Navbar({ current }: { current?: string }) {
  const isHome = !current;
  const hrefOf = (n: (typeof NAV)[number]) => (isHome && !n.direct ? n.href : (n.page ?? "/" + n.href));
  const isActive = (n: (typeof NAV)[number]) => (isHome ? active === n.href : n.page === current);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(NAV[0].href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    if (isHome) {
      for (const item of NAV) {
        const el = document.querySelector(item.href);
        if (el) observer.observe(el);
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      observer.disconnect();
    };
  }, [isHome]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        scrolled || open ? "border-line shadow-soft" : "border-transparent"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <a href={isHome ? "#beranda" : "/"} aria-label="Fisioterapi Abiyoga, ke beranda" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Navigasi utama" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => {
              const on = isActive(n);
              return (
                <li key={n.href}>
                  <a
                    href={hrefOf(n)}
                    aria-current={on ? (isHome ? "true" : "page") : undefined}
                    className={`relative whitespace-nowrap rounded-[10px] px-2.5 py-2 text-[15px] font-medium transition-colors ${
                      on ? "text-primary" : "text-ink hover:text-primary"
                    }`}
                  >
                    {n.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-primary transition-opacity ${
                        on ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={WA_URL} className="btn btn-wa hidden shadow-none sm:inline-flex" {...external}>
            <WhatsAppIcon size={18} /> <span>Reservasi<span className="xl:hidden 2xl:inline"> WhatsApp</span></span>
          </a>
          <button
            type="button"
            className="inline-flex size-12 items-center justify-center rounded-btn border border-line text-navy transition-colors hover:bg-surface-blue xl:hidden"
            aria-expanded={open}
            aria-controls="menu-seluler"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <nav id="menu-seluler" aria-label="Navigasi seluler" hidden={!open} className="border-t border-line bg-white xl:hidden">
        <ul className="wrap flex flex-col gap-1 py-4">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={hrefOf(n)}
                onClick={() => setOpen(false)}
                aria-current={isActive(n) ? (isHome ? "true" : "page") : undefined}
                className={`flex min-h-12 items-center rounded-btn px-4 text-base font-medium ${
                  isActive(n) ? "bg-surface-blue text-primary" : "text-ink hover:bg-surface-base"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
          <li className="pt-3 sm:hidden">
            <a href={WA_URL} className="btn btn-wa w-full" {...external}>
              <WhatsAppIcon size={18} /> Reservasi WhatsApp
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
