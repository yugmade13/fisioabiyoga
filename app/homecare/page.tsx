import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AreaMap } from "@/components/AreaMap";
import { ClosingCta } from "@/components/ClosingCta";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import {
  ActivityIcon,
  ArrowRightIcon,
  CalendarCheckIcon,
  CheckIcon,
  ClockIcon,
  PinIcon,
  RouteIcon,
  UserIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { IconTile, SectionHead, WaButton } from "@/components/ui";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { VISIBLE_CONDITION_PAGES } from "@/lib/conditions";
import { homecareJsonLd } from "@/lib/schema";
import {
  CONDITIONS,
  HOMECARE_FAQ,
  OG_IMAGE,
  SERVICE_AREA_COUNT,
  SERVICE_AREAS,
  WA_HOMECARE_URL,
} from "@/lib/site";

const TITLE = "Fisioterapi Homecare Solo & Sukoharjo | Abiyoga";
const DESCRIPTION =
  "Fisioterapi homecare ke rumah di Sukoharjo, Solo (Laweyan, Serengan), dan Wonosari Klaten. Reservasi via WhatsApp minimal H-1.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "Fisioterapi Homecare Sukoharjo",
    "Fisioterapi Homecare Solo",
    "Fisioterapi Panggilan ke Rumah",
    "Fisioterapi ke Rumah Solo",
    "Fisioterapi Homecare Surakarta",
    "Fisioterapi Kartasura",
    "Fisioterapi Grogol",
    "Fisioterapi Wonosari Klaten",
  ],
  alternates: { canonical: "/homecare" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/homecare",
    siteName: "Fisioterapi Abiyoga",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

const FOR_WHOM = [
  {
    icon: <RouteIcon size={22} />,
    t: "Keterbatasan mobilitas",
    d: "Bagi pasien yang sulit bepergian, terapis yang datang ke rumah menghemat tenaga dan waktu perjalanan.",
  },
  {
    icon: <UserIcon size={22} />,
    t: "Pendampingan di rumah",
    d: "Latihan dan edukasi disesuaikan dengan kondisi rumah dan aktivitas sehari-hari pasien.",
  },
  {
    icon: <ActivityIcon size={22} />,
    t: "Rehabilitasi lanjutan",
    d: "Pendampingan sebelum maupun sesudah operasi, sesuai arahan medis dan kondisi pasien.",
  },
] as const;

const REGION_NOTES = [
  "Kunjungan ke empat kecamatan, termasuk Baki tempat praktik kami berada.",
  "Kunjungan ke Kecamatan Laweyan dan Serengan di Kota Surakarta.",
  "Kunjungan ke Kecamatan Wonosari di Kabupaten Klaten.",
] as const;

const STEPS = [
  ["Hubungi WhatsApp", "Kirim pesan minimal H-1 sebelum hari yang Anda inginkan."],
  ["Sampaikan keluhan dan lokasi", "Ceritakan keluhan, alamat atau kecamatan Anda."],
  ["Konfirmasi area dan jadwal", "Kami memastikan lokasi terjangkau dan menyepakati waktu."],
  ["Kunjungan dan asesmen", "Terapis datang dan memulai dengan komunikasi serta asesmen kondisi."],
  ["Program latihan", "Latihan dan edukasi disesuaikan dengan kebutuhan Anda."],
] as const;

const PREPARE = [
  "Ruang yang cukup untuk bergerak dan duduk dengan nyaman.",
  "Pakaian yang nyaman dan mudah dipakai untuk bergerak.",
  "Informasi riwayat kesehatan, hasil pemeriksaan, atau surat dokter jika ada.",
  "Catatan keluhan: sejak kapan, aktivitas yang terganggu, dan harapan Anda.",
  "Anggota keluarga atau pendamping yang dapat membantu bila diperlukan.",
] as const;

const COMPARE = [
  ["Lokasi", "Tempat praktik, Kadilangu RT 1 RW 2, Baki, Sukoharjo", "Rumah pasien di area layanan"],
  ["Cocok untuk", "Pasien yang dapat datang ke praktik", "Pasien dengan keterbatasan mobilitas atau kebutuhan pendampingan di rumah"],
  ["Reservasi", "Minimal H-1 via WhatsApp", "Minimal H-1 via WhatsApp"],
  ["Jadwal", "Senin–Sabtu, 10.00–17.00 WIB", "Disepakati bersama melalui WhatsApp"],
  ["Fasilitas", "Akses kursi roda, parkir gratis, toilet tersedia", "Dilakukan di rumah Anda"],
] as const;

export default function HomecarePage() {
  return (
    <>
      <JsonLd data={homecareJsonLd(HOMECARE_FAQ)} />
      <Navbar current="/homecare" />

      <main>
        {/* ── Hero ─────────────────────────────────────────── */}
        <section aria-labelledby="hc-title" className="hero-bg relative overflow-hidden">
          <div className="wrap relative grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
            <div>
              <nav aria-label="Breadcrumb" className="fade-up">
                <ol className="flex items-center gap-2 text-sm text-muted">
                  <li>
                    <Link href="/" className="hover:text-primary hover:underline">
                      Beranda
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-semibold text-navy">
                    Homecare
                  </li>
                </ol>
              </nav>
              <p className="fade-up mt-6 inline-flex items-center gap-2.5 rounded-full border border-line-blue bg-white/80 py-1.5 pl-2 pr-4 text-[12px] font-bold uppercase tracking-[0.16em] text-primary shadow-soft backdrop-blur [animation-delay:60ms]">
                <span aria-hidden="true" className="flex size-5 items-center justify-center rounded-full bg-wa/15">
                  <span className="size-2 rounded-full bg-wa" />
                </span>
                Fisioterapi Panggilan ke Rumah
              </p>
              <h1
                id="hc-title"
                className="fade-up mt-5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.035em] [animation-delay:100ms] sm:text-5xl lg:text-[54px]"
              >
                Fisioterapi Homecare di{" "}
                <span className="bg-linear-to-r from-primary to-[#2a8bd6] bg-clip-text text-transparent">
                  Solo dan Sukoharjo
                </span>
              </h1>
              <p className="fade-up mt-6 max-w-xl text-[17px] leading-relaxed text-muted [animation-delay:160ms] md:text-lg">
                Terapis datang ke rumah Anda pada jadwal yang disepakati. Layanan homecare Fisioterapi Abiyoga
                menjangkau {SERVICE_AREA_COUNT} kecamatan di Kabupaten Sukoharjo, Kota Surakarta (Solo), dan Kabupaten
                Klaten.
              </p>
              <div className="fade-up mt-8 flex flex-col gap-3 [animation-delay:220ms] sm:flex-row">
                <WaButton href={WA_HOMECARE_URL}>Tanyakan homecare via WhatsApp</WaButton>
                <a href="#wilayah" className="btn btn-ghost">
                  Lihat wilayah layanan <ArrowRightIcon size={18} />
                </a>
              </div>
              <ul className="fade-up mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-navy [animation-delay:280ms]">
                <li className="flex items-center gap-2">
                  <CalendarCheckIcon size={18} className="text-primary" /> Reservasi minimal H-1
                </li>
                <li className="flex items-center gap-2">
                  <ClockIcon size={18} className="text-primary" /> Senin–Sabtu, 10.00–17.00 WIB
                </li>
              </ul>
            </div>

            <div className="fade-up relative [animation-delay:160ms]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rotate-2 rounded-[28px] bg-linear-to-br from-line-blue via-white to-surface-blue md:-inset-4"
              />
              <div className="relative overflow-hidden rounded-panel shadow-lift ring-1 ring-white/60">
                <Image
                  src="/images/ilustrasi-homecare.svg"
                  alt="Ilustrasi fisioterapis mendampingi latihan pasien di rumah."
                  width={1000}
                  height={800}
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Untuk siapa ──────────────────────────────────── */}
        <section id="untuk-siapa" aria-labelledby="untuk-title" className="py-20 md:py-28">
          <div className="wrap">
            <SectionHead
              id="untuk-title"
              eyebrow="Tentang Homecare"
              title="Fisioterapi di rumah, saat bepergian terasa sulit"
              desc="Homecare dirancang terutama bagi pasien dengan keterbatasan mobilitas atau kebutuhan pendampingan di rumah. Terapis datang pada jadwal yang telah disepakati."
            />
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {FOR_WHOM.map((f) => (
                <li key={f.t} className="reveal rounded-panel border border-line bg-white p-7 shadow-soft">
                  <IconTile>{f.icon}</IconTile>
                  <h3 className="mt-5 text-lg font-bold">{f.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.d}</p>
                </li>
              ))}
            </ul>

            <div className="reveal mt-10 rounded-panel border border-line-blue bg-surface-hero p-7 md:p-9">
              <h3 className="text-xl font-extrabold">Kondisi yang dapat dikonsultasikan</h3>
              <p className="mt-2 max-w-3xl text-[15px] text-muted">
                Penanganan ditentukan berdasarkan hasil asesmen dan kebutuhan masing-masing pasien, tanpa menjanjikan
                hasil atau kesembuhan tertentu.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {CONDITIONS.map(([name]) => {
                  const page = VISIBLE_CONDITION_PAGES.find((c) => c.condition === name);
                  const chip =
                    "inline-flex min-h-11 items-center rounded-full border border-line-blue bg-white px-4 text-[14px] font-semibold text-navy";
                  return (
                    <li key={name}>
                      {page ? (
                        <Link
                          href={`/kondisi/${page.slug}`}
                          className={`${chip} transition-colors hover:border-primary hover:bg-surface-blue`}
                        >
                          {name}
                        </Link>
                      ) : (
                        <span className={chip}>{name}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Wilayah ──────────────────────────────────────── */}
        <section id="wilayah" aria-labelledby="wilayah-title" className="relative overflow-hidden bg-surface-blue py-20 md:py-28">
          <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="wrap relative">
            <SectionHead
              id="wilayah-title"
              eyebrow="Wilayah Layanan"
              title="Wilayah homecare: Sukoharjo, Solo, dan Klaten"
              desc="Kami melayani kunjungan rumah di kecamatan berikut. Konfirmasi lokasi dan jadwal melalui WhatsApp."
            />
            <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
              <ul className="flex flex-col gap-4">
                {SERVICE_AREAS.map((g, i) => (
                  <li key={g.region} className="reveal rounded-panel border border-white bg-white/85 p-6 shadow-soft backdrop-blur">
                    <h3 className="text-lg font-extrabold">{g.region}</h3>
                    <p className="mt-1 text-[15px] text-muted">{REGION_NOTES[i]}</p>
                    <ul aria-label={"Kecamatan di " + g.region} className="mt-4 flex flex-wrap gap-2">
                      {g.places.map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-1.5 rounded-full bg-surface-blue px-3.5 py-2 text-[14px] font-semibold text-navy"
                        >
                          <PinIcon size={16} className="text-primary" /> Kec. {p}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
                <li className="reveal px-1 text-[14px] text-muted">
                  Area di luar daftar dapat dikonsultasikan terlebih dahulu. Ketersediaan layanan menyesuaikan jarak dan
                  jadwal terapis.
                </li>
              </ul>

              <div className="reveal rounded-panel border border-line-blue bg-white p-5 shadow-lift md:p-7">
                <div className="flex flex-wrap items-end justify-between gap-2 px-1">
                  <p className="font-display text-lg font-extrabold text-navy">Peta wilayah layanan</p>
                  <p className="text-[12px] text-muted">Skematis, bukan skala</p>
                </div>
                <div className="mt-4 overflow-hidden rounded-card border border-line">
                  <AreaMap />
                </div>
                <WaButton href={WA_HOMECARE_URL} className="mt-5 w-full sm:w-auto">
                  Cek apakah lokasi Anda terjangkau
                </WaButton>
              </div>
            </div>
          </div>
        </section>

        {/* ── Alur ─────────────────────────────────────────── */}
        <section id="alur-homecare" aria-labelledby="alur-title" className="py-20 md:py-28">
          <div className="wrap">
            <SectionHead
              id="alur-title"
              eyebrow="Alur Kunjungan"
              title="Dari pesan WhatsApp sampai terapis tiba"
              desc="Reservasi dilakukan minimal satu hari sebelumnya (H-1) agar kebutuhan dan jadwal dapat dikonfirmasi."
              center
            />
            <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="reveal card">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-10 items-center justify-center rounded-full bg-primary font-display font-extrabold text-white"
                  >
                    {i + 1}
                  </span>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Langkah {i + 1}</p>
                  <h3 className="mt-1 text-lg font-bold">{t}</h3>
                  <p className="mt-1 text-[15px] text-muted">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Persiapan ────────────────────────────────────── */}
        <section id="persiapan" aria-labelledby="persiapan-title" className="bg-surface-base py-20 md:py-28">
          <div className="wrap grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <SectionHead
              id="persiapan-title"
              eyebrow="Persiapan"
              title="Yang sebaiknya disiapkan sebelum kunjungan"
              desc="Saran umum agar sesi berjalan nyaman. Terapis akan menyesuaikan dengan kondisi Anda."
            />
            <ul className="flex flex-col gap-3">
              {PREPARE.map((t) => (
                <li key={t} className="reveal flex items-start gap-4 rounded-card border border-line bg-white p-5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-blue text-primary"
                  >
                    <CheckIcon size={14} />
                  </span>
                  <span className="text-[15px]">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Klinik vs Homecare ───────────────────────────── */}
        <section id="klinik-homecare" aria-labelledby="banding-title" className="py-20 md:py-28">
          <div className="wrap">
            <SectionHead
              id="banding-title"
              eyebrow="Klinik atau Homecare"
              title="Pilih yang sesuai dengan kondisi dan jadwal Anda"
              desc="Keduanya dimulai dengan asesmen dan dilakukan melalui reservasi."
            />
            <div className="reveal mt-10 overflow-x-auto rounded-panel border border-line">
              <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
                <caption className="sr-only">Perbandingan layanan fisioterapi klinik dan homecare</caption>
                <thead>
                  <tr className="bg-surface-blue text-navy">
                    <th scope="col" className="px-5 py-4 font-display font-bold">
                      &nbsp;
                    </th>
                    <th scope="col" className="px-5 py-4 font-display font-bold">
                      Fisioterapi Klinik
                    </th>
                    <th scope="col" className="px-5 py-4 font-display font-bold">
                      Fisioterapi Homecare
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map(([row, a, b]) => (
                    <tr key={row} className="border-t border-line align-top">
                      <th scope="row" className="px-5 py-4 font-semibold text-navy">
                        {row}
                      </th>
                      <td className="px-5 py-4 text-muted">{a}</td>
                      <td className="px-5 py-4 text-muted">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-[15px] text-muted">
              Ingin datang ke praktik?{" "}
              <Link href="/#layanan" className="font-semibold text-primary hover:underline">
                Lihat layanan klinik
              </Link>{" "}
              atau{" "}
              <Link href="/#kontak" className="font-semibold text-primary hover:underline">
                alamat dan jam praktik
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section id="faq" aria-labelledby="hc-faq-title" className="bg-surface-base py-20 md:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHead
                id="hc-faq-title"
                eyebrow="Pertanyaan Umum"
                title="Seputar fisioterapi homecare"
                desc="Jawaban singkat sebelum Anda memesan kunjungan rumah."
              />
            </div>
            <Faq items={HOMECARE_FAQ} idPrefix="hc-faq" />
          </div>
        </section>

        <ClosingCta title="Tanyakan jangkauan homecare untuk lokasi Anda" href={WA_HOMECARE_URL} />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
