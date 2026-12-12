"use client";

import { useEffect, useRef, useState } from "react";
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
  const menuRef = useRef<HTMLDialogElement>(null);

  // Menu layar penuh: buka/tutup dialog, kunci gulir, dan tutup sendiri di layar lebar.
  useEffect(() => {
    const menu = menuRef.current;
    if (!open || !menu) return;
    menu.showModal();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const wide = window.matchMedia("(min-width: 80rem)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", onWide);
    return () => {
      wide.removeEventListener("change", onWide);
      root.style.overflow = "";
      menu.close();
    };
  }, [open]);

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

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [isHome]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        scrolled ? "border-line shadow-soft" : "border-transparent"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <a href={isHome ? "#beranda" : "/"} aria-label="Fisioterapi Abiyoga, ke beranda" className="shrink-0">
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
            aria-label="Buka menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon size={22} />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="menu-seluler"
        aria-label="Menu navigasi"
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-white p-0 text-ink xl:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="wrap flex h-[72px] w-full shrink-0 items-center justify-between gap-4 border-b border-line">
            <a href={isHome ? "#beranda" : "/"} aria-label="Fisioterapi Abiyoga, ke beranda" onClick={() => setOpen(false)}>
              <Logo />
            </a>
            <button
              type="button"
              className="inline-flex size-12 shrink-0 items-center justify-center rounded-btn border border-line text-navy transition-colors hover:bg-surface-blue"
              aria-label="Tutup menu"
              onClick={() => setOpen(false)}
            >
              <CloseIcon size={22} />
            </button>
          </div>

          <nav aria-label="Navigasi seluler" className="min-h-0 flex-1 overflow-y-auto">
            <ul className="wrap flex flex-col gap-1 py-5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={hrefOf(n)}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(n) ? (isHome ? "true" : "page") : undefined}
                    className={`flex min-h-14 items-center rounded-btn px-4 font-display text-xl font-bold ${
                      isActive(n) ? "bg-surface-blue text-primary" : "text-navy hover:bg-surface-base"
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="wrap w-full shrink-0 border-t border-line py-5">
            <a href={WA_URL} className="btn btn-wa w-full" {...external}>
              <WhatsAppIcon size={18} /> Reservasi WhatsApp
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
