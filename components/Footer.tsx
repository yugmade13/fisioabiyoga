import Link from "next/link";
import { BUSINESS, NAV } from "@/lib/site";
import { FacebookIcon, InstagramIcon, ThreadsIcon, WhatsAppIcon } from "./Icons";
import { Logo, external } from "./ui";

const WA_PRIMARY_PLAIN = "https://wa.me/6289672094027";

export function Footer() {
  return (
      <footer className="bg-navy text-inverse-muted">
        <div className="wrap grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Fisioterapi Abiyoga, ke beranda" className="inline-block">
              <Logo tone="dark" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Praktik Mandiri Fisioterapi di Kadilangu, Baki, Sukoharjo, dengan pilihan layanan klinik dan homecare.
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed">
              Fisioterapis:
              <br />
              <span className="whitespace-nowrap">
                {BUSINESS.therapist}, {BUSINESS.therapistTitle}
              </span>
              <br />
              No. STR {BUSINESS.strNumber}
            </p>
          </div>
          <nav aria-label="Navigasi footer">
            <p className="font-display font-bold text-white">Navigasi</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {NAV.slice(1).map((n) => (
                <li key={n.href}>
                  <a href={n.page ?? "/" + n.href} className="transition-colors hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-display font-bold text-white">Jam Praktik</p>
            <p className="mt-4 text-sm">Senin–Sabtu</p>
            <p className="text-sm">10.00–17.00 WIB</p>
            <p className="mt-3 text-sm">Reservasi wajib minimal H-1.</p>
          </div>
          <div>
            <p className="font-display font-bold text-white">Terhubung</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <a href={WA_PRIMARY_PLAIN} className="inline-flex items-center gap-2 transition-colors hover:text-white" {...external}>
                  <WhatsAppIcon size={16} /> {BUSINESS.phoneDisplay}
                </a>
              </li>
              {BUSINESS.instagramUrl && (
                <li>
                  <a href={BUSINESS.instagramUrl} aria-label="Instagram: fisioterapiabiyoga" className="inline-flex items-center gap-2 transition-colors hover:text-white" {...external}>
                    <InstagramIcon size={16} /> fisioterapiabiyoga
                  </a>
                </li>
              )}
              {BUSINESS.threadsUrl && (
                <li>
                  <a href={BUSINESS.threadsUrl} aria-label="Threads: fisioterapiabiyoga" className="inline-flex items-center gap-2 transition-colors hover:text-white" {...external}>
                    <ThreadsIcon size={16} /> fisioterapiabiyoga
                  </a>
                </li>
              )}
              {BUSINESS.facebookUrl && (
                <li>
                  <a href={BUSINESS.facebookUrl} aria-label="Facebook: Fisioterapi Abiyoga" className="inline-flex items-center gap-2 transition-colors hover:text-white" {...external}>
                    <FacebookIcon size={16} /> Fisioterapi Abiyoga
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="wrap flex flex-col gap-1 py-6 text-xs sm:flex-row sm:justify-between">
            <p>© 2026 Praktik Mandiri Fisioterapi Abiyoga.</p>
            <p>Informasi website tidak menggantikan asesmen langsung tenaga kesehatan.</p>
          </div>
        </div>
      </footer>
  );
}
