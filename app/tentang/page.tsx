import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import portraitImg from "@/public/images/muhammad-alifudhin-abiyoga.webp";
import { ClosingCta } from "@/components/ClosingCta";
import { CopyButton } from "@/components/CopyButton";
import { Footer } from "@/components/Footer";
import {
  ActivityIcon,
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  FacebookIcon,
  HomeIcon,
  InstagramIcon,
  ThreadsIcon,
  UserIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { IconTile, SectionHead, external } from "@/components/ui";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { aboutJsonLd } from "@/lib/schema";
import { BUSINESS, OG_IMAGE, SERVICE_AREA_COUNT, THERAPIST_EDUCATION, WA_PLAIN_URL } from "@/lib/site";

const TITLE = "Tentang Kami: Praktik & Fisioterapis di Sukoharjo | Abiyoga";
const DESCRIPTION =
  "Mengenal Praktik Mandiri Fisioterapi Abiyoga di Baki, Sukoharjo, dan fisioterapisnya, Muhammad Alifudhin Abiyoga, S.Tr.Kes., Ftr, berpengalaman lebih dari 6 tahun.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/tentang" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/tentang",
    siteName: BUSINESS.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

const ADDRESS = `${BUSINESS.street}, ${BUSINESS.village}, ${BUSINESS.district}, ${BUSINESS.city}, ${BUSINESS.region} ${BUSINESS.postalCode}`;

const PRACTICE_FACTS = [
  ["Alamat", ADDRESS],
  ["Jam praktik", BUSINESS.hours],
  ["Reservasi", "Melalui WhatsApp, minimal H-1"],
  ["Layanan", "Fisioterapi klinik dan homecare"],
  ["Fasilitas", "Akses kursi roda, parkir gratis, toilet"],
] as const;

const APPROACH = [
  {
    icon: <UserIcon size={22} />,
    t: "Asesmen lebih dulu",
    d: "Setiap layanan diawali dengan mendengarkan keluhan, lalu memeriksa kondisi, kemampuan gerak, dan aktivitas yang ingin dicapai kembali.",
  },
  {
    icon: <ActivityIcon size={22} />,
    t: "Program yang disesuaikan",
    d: "Latihan dan penanganan disusun dari hasil asesmen, lalu ditinjau kembali sesuai respons dan perkembangan pasien.",
  },
  {
    icon: <HomeIcon size={22} />,
    t: "Edukasi untuk di rumah",
    d: "Pasien dan keluarga mendapat penjelasan tentang latihan serta hal yang perlu diperhatikan dalam aktivitas sehari-hari.",
  },
  {
    icon: <ChatIcon size={22} />,
    t: "Komunikasi yang jujur",
    d: "Tujuan dan batasan fisioterapi dijelaskan dengan bahasa yang mudah dipahami, tanpa menjanjikan hasil atau kesembuhan tertentu.",
  },
];

const STATS = [
  { value: "6+", label: "tahun pengalaman" },
  { value: "100+", label: "pasien ditangani" },
] as const;

const FIELD_WORK = ["Volunteer fisioterapi untuk pelari trail", "Volunteer fisioterapi untuk tim sepak bola"] as const;

const SITE_GUIDE = [
  { href: "/#layanan", t: "Mengenal layanan fisioterapi klinik dan homecare" },
  { href: "/kondisi", t: "Membaca penjelasan kondisi yang ditangani" },
  { href: "/homecare#wilayah", t: "Melihat wilayah kunjungan homecare" },
  { href: "/#kontak", t: "Menemukan alamat, jam praktik, dan kontak WhatsApp" },
] as const;

const SOCIALS = [
  { href: BUSINESS.instagramUrl, label: "Instagram", icon: <InstagramIcon size={16} /> },
  { href: BUSINESS.threadsUrl, label: "Threads", icon: <ThreadsIcon size={16} /> },
  { href: BUSINESS.facebookUrl, label: "Facebook", icon: <FacebookIcon size={16} /> },
] as const;

function Checklist({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-blue text-primary"
          >
            <CheckIcon size={13} />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd()} />
      <Navbar current="/tentang" />

      <main>
        {/* ── Hero ─────────────────────────────────────────── */}
        <section aria-labelledby="tentang-title" className="hero-bg">
          <div className="wrap grid items-center gap-12 py-12 md:py-16 lg:grid-cols-2 lg:gap-20">
            <div>
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 text-sm text-muted">
                  <li>
                    <Link href="/" className="hover:text-primary hover:underline">
                      Beranda
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-semibold text-navy">
                    Tentang Kami
                  </li>
                </ol>
              </nav>
              <h1
                id="tentang-title"
                className="mt-5 text-[34px] font-extrabold leading-[1.1] tracking-[-0.035em] sm:text-5xl"
              >
                Tentang Fisioterapi Abiyoga
              </h1>
              <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-muted">
                <p>
                  Fisioterapi Abiyoga adalah praktik mandiri fisioterapi di Kadilangu, Baki, Sukoharjo. Kami melayani
                  pasien yang datang ke tempat praktik maupun melalui kunjungan ke rumah di Sukoharjo, Solo, dan
                  Klaten.
                </p>
                <p>
                  Di halaman ini Anda dapat mengenal praktik kami, cara kami bekerja, fisioterapis yang menangani
                  setiap sesi, dan apa saja yang tersedia di website ini.
                </p>
              </div>
            </div>

            <div className="relative sm:pt-10 lg:pt-0">
              <div className="overflow-hidden rounded-panel shadow-lift">
                <Image
                  src="/images/ruang-praktik.svg"
                  alt="Ilustrasi ruang praktik fisioterapi dengan meja terapi."
                  width={1000}
                  height={800}
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>
              <figure className="relative -mt-8 ml-4 max-w-[300px] rounded-card bg-navy p-5 text-white shadow-lift sm:absolute sm:right-6 sm:top-0 sm:ml-0 sm:mt-0 sm:max-w-[260px] lg:-right-8 lg:-top-8">
                <span aria-hidden="true" className="block font-display text-5xl leading-none text-primary">
                  &ldquo;
                </span>
                <blockquote className="mt-1 font-display text-[17px] font-semibold leading-snug">
                  Setiap langkah perawatan dimulai dengan mendengarkan kebutuhan Anda.
                </blockquote>
                <figcaption className="mt-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-inverse-muted">
                  {BUSINESS.tagline}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ── Praktik ──────────────────────────────────────── */}
        <section aria-labelledby="praktik-title" className="py-20 md:py-28">
          <div className="wrap grid items-start gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <div>
              <SectionHead
                id="praktik-title"
                eyebrow="Praktik Kami"
                title="Praktik mandiri fisioterapi di Kadilangu, Baki"
              />
              <div className="reveal mt-6 space-y-4 leading-relaxed">
                <p>
                  {BUSINESS.legalName} berlokasi di {BUSINESS.street}, {BUSINESS.village}, {BUSINESS.district},{" "}
                  {BUSINESS.city}. Praktik ini hadir untuk membantu masyarakat di Sukoharjo, Solo, dan sekitarnya
                  memperoleh pendampingan fisioterapi yang terarah, baik dengan datang ke tempat praktik maupun melalui
                  kunjungan ke rumah.
                </p>
                <p>
                  Ruang praktik dilengkapi akses kursi roda, area parkir gratis, dan toilet, sehingga pasien dan
                  pendamping dapat datang dengan lebih nyaman. Bagi pasien yang sulit bepergian, layanan{" "}
                  <Link href="/homecare" className="font-semibold text-primary hover:underline">
                    fisioterapi homecare
                  </Link>{" "}
                  menjangkau {SERVICE_AREA_COUNT} kecamatan di Kabupaten Sukoharjo, Kota Surakarta, dan Kabupaten
                  Klaten.
                </p>
                <p>
                  Praktik buka Senin–Sabtu pukul 10.00–17.00 WIB. Setiap layanan dilakukan dengan reservasi melalui
                  WhatsApp minimal satu hari sebelumnya (H-1), agar jadwal dan kebutuhan setiap pasien dapat
                  dipersiapkan dengan baik.
                </p>
                <p className="text-muted">
                  Semboyan kami, <em>{BUSINESS.tagline}</em>, menggambarkan cara kami bekerja: mendampingi setiap
                  langkah pasien, mulai dari asesmen pertama hingga latihan yang dapat dilanjutkan di rumah.
                </p>
              </div>
            </div>

            <dl className="reveal overflow-hidden rounded-panel border border-line bg-white shadow-soft">
              {PRACTICE_FACTS.map(([label, value]) => (
                <div key={label} className="border-b border-line p-5 last:border-b-0">
                  <dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">{label}</dt>
                  <dd className="mt-1 text-[15px] text-navy">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Pendekatan ───────────────────────────────────── */}
        <section aria-labelledby="pendekatan-title" className="bg-surface-base py-20 md:py-28">
          <div className="wrap">
            <SectionHead
              id="pendekatan-title"
              eyebrow="Pendekatan Kami"
              title="Cara kami mendampingi setiap pasien"
              desc="Setiap orang datang dengan keluhan, kondisi, dan tujuan yang berbeda. Karena itu, kami tidak memakai satu program yang sama untuk semua pasien."
            />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {APPROACH.map((a) => (
                <li key={a.t} className="reveal rounded-panel border border-line bg-white p-7">
                  <IconTile>{a.icon}</IconTile>
                  <h3 className="mt-5 text-lg font-bold">{a.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Fisioterapis ─────────────────────────────────── */}
        <section id="fisioterapis" aria-labelledby="fisioterapis-title" className="py-20 md:py-28">
          <div className="wrap grid items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <div className="reveal relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-panel bg-surface-blue shadow-lift">
              <Image
                src={portraitImg}
                alt={`${BUSINESS.therapist}, ${BUSINESS.therapistTitle}, fisioterapis.`}
                placeholder="blur"
                sizes="(min-width: 1024px) 460px, (min-width: 448px) 448px, 100vw"
                className="size-full object-cover object-[50%_12%]"
              />
            </div>

            <div>
              <SectionHead
                id="fisioterapis-title"
                eyebrow="Fisioterapis"
                title={`${BUSINESS.therapist}, ${BUSINESS.therapistTitle}`}
              />
              <div className="reveal mt-6 space-y-4 leading-relaxed">
                <p>
                  Setiap sesi di Fisioterapi Abiyoga ditangani langsung oleh {BUSINESS.therapist},{" "}
                  {BUSINESS.therapistTitle}. Ia telah berpengalaman sebagai fisioterapis selama lebih dari 6 tahun dan
                  telah menangani lebih dari 100 pasien dengan beragam kebutuhan gerak.
                </p>
                <p className="text-muted">
                  Dalam setiap sesi, ia mengutamakan komunikasi yang mudah dipahami: menjelaskan hasil asesmen, tujuan
                  latihan, dan hal yang perlu diperhatikan di rumah, sehingga pasien dan keluarga dapat ikut berperan
                  dalam proses fisioterapi.
                </p>
              </div>

              <dl className="reveal mt-8 flex flex-wrap gap-4">
                {STATS.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse rounded-card border border-line bg-white px-6 py-4">
                    <dt className="text-[14px] text-muted">{s.label}</dt>
                    <dd className="font-display text-3xl font-extrabold text-primary">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="reveal mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-lg font-bold">Pendidikan</h3>
                  <ul className="mt-4 flex flex-col gap-4">
                    {THERAPIST_EDUCATION.map((e) => (
                      <li key={e.program} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-blue text-primary"
                        >
                          <CheckIcon size={13} />
                        </span>
                        <span>
                          <span className="block font-semibold text-navy">{e.program}</span>
                          <span className="block text-[15px] text-muted">{e.school}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold">Pengalaman lapangan</h3>
                  <div className="mt-4">
                    <Checklist items={FIELD_WORK} />
                  </div>
                </div>
              </div>

              <div className="reveal mt-8 flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-white p-5">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">
                    Nomor Surat Tanda Registrasi (STR)
                  </p>
                  <p className="mt-1 font-display text-[16px] font-bold tracking-wide text-navy">{BUSINESS.strNumber}</p>
                </div>
                <CopyButton text={BUSINESS.strNumber} label="Salin nomor STR" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Tentang website ──────────────────────────────── */}
        <section aria-labelledby="website-title" className="bg-surface-base py-20 md:py-28">
          <div className="wrap grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHead id="website-title" eyebrow="Tentang Website Ini" title="Informasi sebelum Anda reservasi" />
              <div className="reveal mt-6 space-y-4 leading-relaxed">
                <p>
                  Website ini adalah website resmi {BUSINESS.legalName}. Isinya disusun untuk membantu calon pasien dan
                  keluarga mengenal layanan kami sebelum melakukan reservasi.
                </p>
                <p>
                  Website ini tidak memiliki formulir pendaftaran. Reservasi dan pertanyaan dilayani melalui WhatsApp di
                  nomor{" "}
                  <a href={WA_PLAIN_URL} className="font-semibold text-primary hover:underline" {...external}>
                    {BUSINESS.phoneDisplay}
                  </a>
                  .
                </p>
                <p className="text-muted">
                  Informasi di website ini bersifat umum dan tidak menggantikan asesmen langsung oleh tenaga kesehatan.
                  Bila mengalami keadaan darurat, seperti gejala stroke, nyeri dada, atau sesak napas, segera ke IGD
                  rumah sakit terdekat atau hubungi 119.
                </p>
              </div>
            </div>

            <div className="reveal rounded-panel border border-line bg-white p-7 md:p-8">
              <h3 className="text-lg font-bold">Di website ini Anda dapat</h3>
              <ul className="mt-5 flex flex-col divide-y divide-line">
                {SITE_GUIDE.map((g) => (
                  <li key={g.href}>
                    <Link
                      href={g.href}
                      className="flex min-h-14 items-center justify-between gap-4 py-3 font-semibold text-navy hover:text-primary"
                    >
                      {g.t} <ArrowRightIcon size={18} className="shrink-0 text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[15px] text-muted">Ikuti juga Fisioterapi Abiyoga di media sosial:</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="inline-flex items-center gap-1.5 text-primary hover:underline" {...external}>
                      {s.icon} {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="pt-20 md:pt-28">
          <ClosingCta />
        </div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
