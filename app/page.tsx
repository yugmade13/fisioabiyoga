import Image from "next/image";
import Link from "next/link";
import heroImg from "@/public/images/fisioterapi-abiyoga-hero.webp";
import portraitImg from "@/public/images/muhammad-alifudhin-abiyoga.webp";
import { AreaMap } from "@/components/AreaMap";
import { CopyButton } from "@/components/CopyButton";
import { Faq } from "@/components/Faq";
import {
  ActivityIcon,
  ArrowRightIcon,
  CalendarCheckIcon,
  ChatIcon,
  CheckIcon,
  ClinicIcon,
  ClockIcon,
  DoorIcon,
  ExternalIcon,
  FacebookIcon,
  HeartIcon,
  HomeIcon,
  InstagramIcon,
  ParkingIcon,
  PinIcon,
  RouteIcon,
  ThreadsIcon,
  UserIcon,
  WhatsAppIcon,
  WheelchairIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { ClosingCta } from "@/components/ClosingCta";
import { Footer } from "@/components/Footer";
import { IconTile, SectionHead, WaButton, external } from "@/components/ui";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { BUSINESS, SERVICE_AREA_COUNT, SERVICE_AREAS, CONDITIONS, STEPS } from "@/lib/site";
import { jsonLd } from "@/lib/schema";
import { ConditionCard } from "@/components/ConditionCard";
import { FEATURED_CONDITIONS, VISIBLE_CONDITION_PAGES } from "@/lib/conditions";

const WA_PRIMARY_PLAIN = "https://wa.me/6289672094027";

const QUICK_INFO = [
  { icon: <PinIcon />, label: "Lokasi praktik", value: "Kadilangu, Baki", sub: "Kabupaten Sukoharjo" },
  { icon: <ClockIcon />, label: "Jam operasional", value: "Senin–Sabtu", sub: "10.00–17.00 WIB" },
  { icon: <HomeIcon />, label: "Homecare", value: "Sukoharjo, Solo & Klaten", sub: "Kunjungan terjadwal" },
  { icon: <CalendarCheckIcon />, label: "Reservasi", value: "Minimal H-1", sub: "Melalui WhatsApp" },
];

const FACILITIES = [
  { icon: <WheelchairIcon />, label: "Akses kursi roda" },
  { icon: <ParkingIcon />, label: "Parkir gratis" },
  { icon: <DoorIcon />, label: "Toilet tersedia" },
];

const REASONS = [
  { icon: <UserIcon size={22} />, t: "Pelayanan Personal", d: "Sesi disesuaikan dengan hasil asesmen dan kebutuhan fungsi gerak Anda." },
  { icon: <CalendarCheckIcon size={22} />, t: "Reservasi Terjadwal", d: "Waktu layanan diatur agar setiap pasien mendapat perhatian yang memadai." },
  { icon: <HomeIcon size={22} />, t: "Klinik & Homecare", d: "Fleksibilitas untuk datang ke praktik atau menerima kunjungan di rumah." },
  { icon: <ChatIcon size={22} />, t: "Konsultasi Awal", d: "Komunikasikan keluhan awal melalui WhatsApp sesuai ketentuan praktik." },
];

function CheckList({ items, tone = "light" }: { items: readonly string[]; tone?: "light" | "dark" }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((t) => (
        <li key={t} className={`flex items-start gap-3 text-[15px] ${tone === "dark" ? "text-white" : "text-ink"}`}>
          <span
            aria-hidden="true"
            className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full ${
              tone === "dark" ? "bg-white/15 text-white" : "bg-surface-blue text-primary"
            }`}
          >
            <CheckIcon size={13} />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />

      <main>
        {/* ── Hero ─────────────────────────────────────────── */}
        <section id="beranda" aria-labelledby="hero-title" className="hero-bg relative overflow-hidden">
          <div
            aria-hidden="true"
            className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_20%_30%,#000_0%,transparent_75%)]"
          />
          <div className="wrap relative grid items-center gap-12 pb-28 pt-10 md:pt-14 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:pb-36 lg:pt-20">
            <div>
              <div className="fade-up">
                <p className="inline-flex items-center gap-2.5 rounded-full border border-line-blue bg-white/80 py-1.5 pl-2 pr-4 text-[12px] font-bold uppercase tracking-[0.16em] text-primary shadow-soft backdrop-blur">
                  <span aria-hidden="true" className="relative flex size-5 items-center justify-center rounded-full bg-wa/15">
                    <span className="size-2 rounded-full bg-wa" />
                  </span>
                  Fisioterapi Klinik &amp; Homecare
                </p>
              </div>
              <h1
                id="hero-title"
                className="fade-up mt-6 text-[34px] font-extrabold leading-[1.08] tracking-[-0.035em] [animation-delay:80ms] sm:text-5xl lg:text-[58px]"
              >
                Praktik Mandiri Fisioterapi di Sukoharjo{" "}
                <span className="block bg-linear-to-r from-primary to-[#2a8bd6] bg-clip-text text-transparent">
                  – Klinik dan Homecare
                </span>
              </h1>
              <p className="fade-up mt-6 max-w-xl text-[17px] leading-relaxed text-muted [animation-delay:160ms] md:text-lg">
                Pelayanan fisioterapi profesional dan personal di tempat praktik Kadilangu, Baki, maupun melalui
                kunjungan rumah di Sukoharjo dan Solo.
              </p>
              <div className="fade-up mt-8 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
                <WaButton>Reservasi via WhatsApp</WaButton>
              </div>
              <ul className="fade-up mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-navy [animation-delay:320ms]">
                <li className="flex items-center gap-2">
                  <CalendarCheckIcon size={18} className="text-primary" /> Reservasi minimal H-1
                </li>
                <li className="flex items-center gap-2">
                  <ClockIcon size={18} className="text-primary" /> Senin–Sabtu, 10.00–17.00 WIB
                </li>
              </ul>
            </div>

            <div className="fade-up relative [animation-delay:200ms]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rotate-2 rounded-[28px] bg-linear-to-br from-line-blue via-white to-surface-blue md:-inset-4"
              />
              <div className="relative overflow-hidden rounded-panel shadow-lift ring-1 ring-white/60">
                <Image
                  src={heroImg}
                  alt="Ilustrasi foto fisioterapis mendampingi pasien melakukan latihan gerak bahu."
                  placeholder="blur"
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
                  className="aspect-[4/3] w-full object-cover object-[85%_center] lg:aspect-[9/10]"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy/35 to-transparent" />
              </div>

              <div className="absolute -bottom-6 left-3 flex max-w-[270px] items-start gap-3 rounded-card border border-white/70 bg-white/90 p-4 shadow-lift backdrop-blur-md sm:left-6 lg:-left-8">
                <IconTile size="sm">
                  <HeartIcon />
                </IconTile>
                <div>
                  <p className="font-display text-[15px] font-bold text-navy">Pendekatan personal</p>
                  <p className="text-[13px] leading-snug text-muted">
                    Program disesuaikan setelah asesmen kondisi dan kebutuhan Anda.
                  </p>
                </div>
              </div>

              <div className="absolute -right-2 top-6 hidden items-center gap-3 rounded-card border border-white/70 bg-white/90 py-3 pl-3 pr-5 shadow-lift backdrop-blur-md sm:flex lg:-right-6">
                <IconTile size="sm" tone="solid">
                  <ClinicIcon />
                </IconTile>
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Layanan</p>
                  <p className="font-display text-[15px] font-bold text-navy">Klinik &amp; Homecare</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Info singkat ─────────────────────────────────── */}
        <div className="wrap relative z-10 -mt-14 lg:-mt-16">
          <ul
            aria-label="Informasi singkat praktik"
            className="grid gap-px overflow-hidden rounded-panel border border-line bg-line shadow-lift sm:grid-cols-2 lg:grid-cols-4"
          >
            {QUICK_INFO.map((q) => (
              <li key={q.label} className="flex items-center gap-4 bg-white p-5 md:p-6">
                <IconTile>{q.icon}</IconTile>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">{q.label}</p>
                  <p className="font-display text-[16px] font-bold text-navy">{q.value}</p>
                  <p className="text-[13px] text-muted">{q.sub}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Tentang Kami ─────────────────────────────────── */}
        <section id="tentang-kami" aria-labelledby="tentang-title" className="py-20 md:py-28">
          <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="reveal relative sm:pt-10 lg:pt-0">
              <div className="overflow-hidden rounded-panel">
                <Image
                  src="/images/ruang-praktik.svg"
                  alt="Ilustrasi ruang praktik fisioterapi dengan meja terapi."
                  width={1000}
                  height={800}
                  sizes="(min-width: 1024px) 560px, 100vw"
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

            <div>
              <SectionHead
                id="tentang-title"
                eyebrow="Tentang Kami"
                title="Pendampingan gerak yang lebih dekat, nyaman, dan personal"
              />
              <div className="reveal mt-6 space-y-4 text-[16px] leading-relaxed">
                <p>
                  Praktik Mandiri Fisioterapi Abiyoga merupakan layanan{" "}
                  <strong className="font-semibold text-navy">fisioterapi di Baki, Sukoharjo</strong>, yang berlokasi di
                  Kadilangu. Kami hadir untuk membantu masyarakat memperoleh pendampingan fisioterapi yang terarah
                  melalui layanan di tempat praktik maupun kunjungan ke rumah.
                </p>
                <p className="text-muted">
                  Setiap layanan diawali dengan komunikasi dan asesmen kondisi agar program dapat disesuaikan dengan
                  kebutuhan fungsi gerak, aktivitas, dan kenyamanan pasien.
                </p>
              </div>
              <ul aria-label="Fasilitas praktik" className="reveal mt-8 flex flex-wrap gap-2">
                {FACILITIES.map((f) => (
                  <li
                    key={f.label}
                    className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface-base py-1.5 pl-1.5 pr-3.5 text-[13px] font-semibold text-navy"
                  >
                    <span aria-hidden="true" className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-blue text-primary [&>svg]:size-4">
                      {f.icon}
                    </span>
                    {f.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Layanan ──────────────────────────────────────── */}
        <section id="layanan" aria-labelledby="layanan-title" className="bg-surface-base py-20 md:py-28">
          <div className="wrap">
            <SectionHead
              id="layanan-title"
              eyebrow="Layanan Kami"
              title="Fisioterapi sesuai kebutuhan dan kenyamanan Anda"
              desc="Pilih layanan di tempat praktik atau fisioterapi panggilan ke rumah dengan jadwal yang telah disepakati."
              center
            />

            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <article className="reveal group relative flex flex-col overflow-hidden rounded-panel border border-line bg-white p-7 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift md:p-10">
                <div className="flex items-center justify-between">
                  <IconTile>
                    <ClinicIcon size={24} />
                  </IconTile>
                  <span className="font-display text-sm font-bold text-line-blue transition-colors group-hover:text-primary">
                    01
                  </span>
                </div>
                <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.16em] text-primary">Di tempat praktik</p>
                <h3 className="mt-2 text-2xl font-extrabold md:text-[28px]">Fisioterapi Klinik</h3>
                <p className="mt-3 text-muted">
                  Layanan di tempat praktik Kadilangu, Baki, dengan ruang yang nyaman dan fasilitas untuk mendukung sesi
                  fisioterapi terjadwal.
                </p>
                <div className="my-7 h-px bg-line" />
                <CheckList
                  items={["Asesmen kondisi dan fungsi gerak", "Program latihan sesuai kebutuhan", "Edukasi untuk aktivitas sehari-hari"]}
                />
                <div className="mt-auto pt-8">
                  <WaButton className="w-full sm:w-auto">Reservasi di klinik</WaButton>
                </div>
              </article>

              <article className="reveal group relative flex flex-col overflow-hidden rounded-panel bg-navy p-7 text-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift md:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/40 blur-3xl"
                />
                <div className="relative flex items-center justify-between">
                  <IconTile tone="dark">
                    <HomeIcon size={24} />
                  </IconTile>
                  <span className="font-display text-sm font-bold text-white/25 transition-colors group-hover:text-inverse-muted">
                    02
                  </span>
                </div>
                <p className="relative mt-6 text-[12px] font-bold uppercase tracking-[0.16em] text-inverse-muted">
                  Kunjungan ke rumah
                </p>
                <h3 className="relative mt-2 text-2xl font-extrabold text-white md:text-[28px]">Fisioterapi Homecare</h3>
                <p className="relative mt-3 text-inverse-muted">
                  Terapis datang ke rumah Anda untuk layanan yang lebih praktis, terutama bagi pasien dengan keterbatasan
                  mobilitas atau kebutuhan pendampingan di rumah.
                </p>
                <div className="relative my-7 h-px bg-white/10" />
                <div className="relative">
                  <CheckList
                    tone="dark"
                    items={["Kunjungan terjadwal ke rumah", `Melayani ${SERVICE_AREA_COUNT} kecamatan di Sukoharjo, Solo, dan Klaten`, "Konfirmasi area melalui WhatsApp"]}
                  />
                </div>
                <div className="relative mt-auto pt-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <WaButton className="w-full sm:w-auto">Tanyakan layanan homecare</WaButton>
                    <Link href="/homecare" className="inline-flex items-center gap-2 text-[15px] font-semibold text-white underline-offset-4 hover:underline">
                      Selengkapnya <ArrowRightIcon size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ── Kondisi yang ditangani ───────────────────────── */}
        <section id="kondisi" aria-labelledby="kondisi-title" className="py-20 md:py-28">
          <div className="wrap">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHead
                id="kondisi-title"
                eyebrow="Kondisi yang Ditangani"
                title="Dukungan fisioterapi untuk beragam kebutuhan gerak"
              />
              <p className="reveal max-w-md text-muted lg:text-right">
                Penanganan dilakukan berdasarkan hasil asesmen dan kebutuhan masing-masing pasien, tanpa menjanjikan hasil
                atau kesembuhan tertentu.
              </p>
            </div>

            <ul className="mt-12 grid gap-4 lg:grid-cols-3">
              {FEATURED_CONDITIONS.map((name) => (
                <ConditionCard key={name} name={name} />
              ))}
            </ul>

            <ul aria-label="Kondisi lainnya" className="reveal mt-6 flex flex-wrap gap-2">
              {CONDITIONS.filter(([name]) => !FEATURED_CONDITIONS.includes(name)).map(([name]) => {
                const page = VISIBLE_CONDITION_PAGES.find((c) => c.condition === name);
                const chip = "inline-flex min-h-11 items-center rounded-full border border-line-blue bg-white px-4 text-[14px] font-semibold text-navy";
                return (
                  <li key={name}>
                    {page ? (
                      <Link href={`/kondisi/${page.slug}`} className={`${chip} transition-colors hover:border-primary hover:bg-surface-blue`}>
                        {name}
                      </Link>
                    ) : (
                      <span className={chip}>{name}</span>
                    )}
                  </li>
                );
              })}
            </ul>

            <Link
              href="/kondisi"
              className="reveal mt-6 inline-flex min-h-12 items-center gap-2 font-semibold text-primary hover:underline"
            >
              Lihat semua kondisi <ArrowRightIcon size={18} />
            </Link>

            <div className="reveal mt-8 flex flex-col items-start justify-between gap-4 rounded-panel border border-line-blue bg-surface-hero p-6 sm:flex-row sm:items-center md:px-8">
              <div className="flex items-center gap-4">
                <IconTile tone="solid">
                  <ActivityIcon size={22} />
                </IconTile>
                <p className="font-medium text-navy">
                  Memiliki keluhan lain? Konsultasikan kebutuhan Anda terlebih dahulu melalui WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Klinik & Homecare / Area ─────────────────────── */}
        <section id="homecare" aria-labelledby="homecare-title" className="relative overflow-hidden bg-surface-blue py-20 md:py-28">
          <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <SectionHead
                id="homecare-title"
                eyebrow="Klinik & Homecare"
                title="Satu standar pelayanan, dua pilihan yang memudahkan"
                desc="Datang langsung ke tempat praktik kami di Kadilangu atau pilih fisioterapi homecare agar terapis datang ke rumah. Pilihan layanan dapat disesuaikan dengan kondisi, mobilitas, dan ketersediaan jadwal Anda."
              />
              <ul className="reveal mt-8 grid gap-4 sm:grid-cols-2">
                <li className="rounded-card border border-white bg-white/80 p-6 shadow-soft backdrop-blur">
                  <IconTile>
                    <ClinicIcon size={22} />
                  </IconTile>
                  <h3 className="mt-4 text-lg font-bold">Datang ke Praktik</h3>
                  <p className="mt-1 text-[15px] text-muted">Kadilangu RT 1 RW 2, Baki, Sukoharjo.</p>
                </li>
                <li className="rounded-card border border-white bg-white/80 p-6 shadow-soft backdrop-blur">
                  <IconTile>
                    <RouteIcon size={22} />
                  </IconTile>
                  <h3 className="mt-4 text-lg font-bold">Kunjungan Rumah</h3>
                  <p className="mt-1 text-[15px] text-muted">Konfirmasi lokasi dan jadwal melalui WhatsApp.</p>
                </li>
              </ul>
              <Link
                href="/homecare"
                className="reveal mt-6 inline-flex min-h-12 items-center gap-2 font-semibold text-primary hover:underline"
              >
                Pelajari fisioterapi homecare selengkapnya <ArrowRightIcon size={18} />
              </Link>
            </div>

            <div className="reveal rounded-panel border border-line-blue bg-white p-5 shadow-lift md:p-7">
              <div className="flex flex-wrap items-end justify-between gap-2 px-1">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-primary">Area Homecare</p>
                  <h3 className="mt-1 text-xl font-extrabold md:text-2xl">Wilayah layanan kunjungan</h3>
                </div>
                <p className="text-[12px] text-muted">Peta skematis, bukan skala</p>
              </div>
              <div className="mt-5 overflow-hidden rounded-card border border-line">
                <AreaMap />
              </div>
              <div className="mt-5 flex flex-col gap-4">
                {SERVICE_AREAS.map((g) => (
                  <div key={g.region}>
                    <h4 className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted">{g.region}</h4>
                    <ul aria-label={"Kecamatan di " + g.region} className="mt-2 flex flex-wrap gap-2">
                      {g.places.map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-1.5 rounded-full bg-surface-blue px-3.5 py-2 text-[14px] font-semibold text-navy"
                        >
                          <PinIcon size={16} className="text-primary" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[14px] text-muted">
                Area di luar daftar dapat dikonsultasikan terlebih dahulu. Ketersediaan layanan menyesuaikan jarak dan
                jadwal terapis.
              </p>
            </div>
          </div>
        </section>

        {/* ── Profil Fisioterapis ──────────────────────────── */}
        <section id="profil" aria-labelledby="profil-title" className="py-20 md:py-28">
          <div className="wrap grid items-center gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <figure className="reveal relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-panel bg-surface-blue shadow-lift">
                <Image
                  src={portraitImg}
                  alt="Muhammad Alifudhin Abiyoga, S.Tr.Kes., Ftr, fisioterapis."
                  placeholder="blur"
                  sizes="(min-width: 1024px) 460px, (min-width: 448px) 448px, 100vw"
                  className="size-full object-cover object-[50%_12%]"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-navy/80 via-navy/30 to-transparent" />
              </div>
              <figcaption className="absolute inset-x-3 bottom-3 rounded-card border border-white/20 bg-white/10 p-3.5 text-white backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:p-5">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-inverse-muted">
                  Fisioterapis
                </span>
                <span className="@container mt-1 block">
                  <span className="block whitespace-nowrap font-display text-[min(1.25rem,max(10px,4.6cqw))] font-bold leading-snug tracking-[-0.02em]">
                    {BUSINESS.therapist}, {BUSINESS.therapistTitle}
                  </span>
                </span>
                <span className="block text-sm text-inverse-muted">Pelayanan personal &amp; terjadwal</span>
              </figcaption>
            </figure>

            <div>
              <SectionHead id="profil-title" eyebrow="Profil Fisioterapis" title={
                  <span className="@container block">
                    <span className="block">Didampingi langsung oleh</span>
                    <span className="mt-2 block whitespace-nowrap text-[min(1.875rem,4.8cqw)] leading-tight">
                      {BUSINESS.therapist}, {BUSINESS.therapistTitle}
                    </span>
                  </span>
                } />
              <div className="reveal mt-6 space-y-4 leading-relaxed">
                <p>
                  Setiap sesi dirancang untuk memberi ruang komunikasi yang baik antara pasien dan fisioterapis.{" "}
                  {BUSINESS.therapist} memberikan layanan dengan pendekatan personal, memperhatikan kondisi, tujuan
                  aktivitas, dan respons pasien selama program fisioterapi.
                </p>
                <p className="text-muted">
                  Kami percaya proses yang baik dimulai dari asesmen yang cermat, penjelasan yang mudah dipahami, serta
                  latihan yang relevan dengan kebutuhan sehari-hari.
                </p>
              </div>
              <ul className="reveal mt-8 grid gap-3 sm:grid-cols-2">
                {["Pendekatan personal", "Jadwal lebih terarah", "Klinik & homecare", "Komunikasi yang jelas"].map((t) => (
                  <li key={t} className="flex items-center gap-3 rounded-card border border-line px-4 py-3.5 font-semibold text-navy">
                    <span aria-hidden="true" className="inline-flex size-7 items-center justify-center rounded-full bg-surface-blue text-primary">
                      <CheckIcon size={15} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <dl className="reveal mt-6 overflow-hidden rounded-card border border-line">
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-5">
                  <div>
                    <dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Nomor STR</dt>
                    <dd className="mt-1 font-display text-[16px] font-bold tracking-wide text-navy">{BUSINESS.strNumber}</dd>
                  </div>
                  <CopyButton text={BUSINESS.strNumber} label="Salin nomor STR" />
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ── Mengapa Abiyoga ──────────────────────────────── */}
        <section id="mengapa" aria-labelledby="mengapa-title" className="relative overflow-hidden bg-navy py-20 md:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-primary/30 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-32 size-[420px] rounded-full bg-primary/20 blur-3xl" />
          <div className="wrap relative">
            <SectionHead
              id="mengapa-title"
              tone="dark"
              eyebrow="Mengapa Abiyoga"
              title="Pelayanan yang dirancang agar Anda merasa lebih nyaman"
            />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {REASONS.map((r) => (
                <li
                  key={r.t}
                  className="reveal rounded-panel border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <IconTile tone="dark">{r.icon}</IconTile>
                  <h3 className="mt-6 text-lg font-bold text-white">{r.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-inverse-muted">{r.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Alur Reservasi ───────────────────────────────── */}
        <section id="alur" aria-labelledby="alur-title" className="py-20 md:py-28">
          <div className="wrap">
            <SectionHead
              id="alur-title"
              eyebrow="Alur Reservasi"
              title="Mudah mengatur jadwal fisioterapi Anda"
              desc="Lakukan reservasi minimal H-1 agar kami dapat mengonfirmasi kebutuhan dan jadwal layanan."
              center
            />
            <div className="relative mt-14">
            <span
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-7 hidden h-0.5 bg-linear-to-r from-line-blue via-primary/40 to-line-blue lg:block"
            />
            <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="reveal relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
                  {i < STEPS.length - 1 && (
                    <span aria-hidden="true" className="absolute bottom-[-32px] left-7 top-14 w-0.5 bg-line-blue lg:hidden" />
                  )}
                  <span
                    aria-hidden="true"
                    className={`relative z-10 inline-flex size-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-extrabold ring-8 ring-white ${
                      i === 0 ? "bg-wa text-white" : i === STEPS.length - 1 ? "bg-primary text-white" : "border-2 border-line-blue bg-white text-primary"
                    }`}
                  >
                    {i === 0 ? <WhatsAppIcon size={24} /> : i + 1}
                  </span>
                  <div className="pt-1 lg:pt-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Langkah {i + 1}</p>
                    <h3 className="mt-1 text-lg font-bold">{t}</h3>
                    <p className="mt-1 text-[15px] text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section id="faq" aria-labelledby="faq-title" className="bg-surface-base py-20 md:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHead
                id="faq-title"
                eyebrow="Pertanyaan Umum"
                title="Hal yang sering ditanyakan"
                desc="Temukan jawaban singkat sebelum membuat reservasi. Jika masih ada yang ingin ditanyakan, silakan hubungi kami."
              />
            </div>
            <Faq />
          </div>
        </section>

        {/* ── Kontak & Lokasi ──────────────────────────────── */}
        <section id="kontak" aria-labelledby="kontak-title" className="py-20 md:py-28">
          <div className="wrap">
            <SectionHead
              id="kontak-title"
              eyebrow="Kontak & Lokasi"
              title="Siap mendampingi langkah Anda"
              desc="Reservasikan jadwal layanan di Praktik Mandiri Fisioterapi Abiyoga minimal H-1 melalui WhatsApp."
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-[5fr_7fr]">
              <div className="reveal flex flex-col rounded-panel border border-line bg-white p-7 shadow-soft md:p-8">
                <h3 className="text-xl font-extrabold">Informasi Praktik</h3>
                <dl className="mt-6 flex flex-col divide-y divide-line">
                  <div className="flex gap-4 pb-5">
                    <IconTile size="sm">
                      <PinIcon />
                    </IconTile>
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Alamat</dt>
                      <dd className="mt-0.5 text-[15px] text-navy">
                        <address className="not-italic">
                          {BUSINESS.street}, {BUSINESS.village}, {BUSINESS.district}, {BUSINESS.city}, {BUSINESS.region}{" "}
                          {BUSINESS.postalCode}
                        </address>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-4 py-5">
                    <IconTile size="sm">
                      <WhatsAppIcon />
                    </IconTile>
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">WhatsApp</dt>
                      <dd className="mt-0.5 text-[15px] font-semibold">
                        <a className="text-primary hover:underline" href={WA_PRIMARY_PLAIN} {...external}>
                          {BUSINESS.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-4 py-5">
                    <IconTile size="sm">
                      <ClockIcon />
                    </IconTile>
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Jam Operasional</dt>
                      <dd className="mt-0.5 text-[15px] text-navy">{BUSINESS.hours}</dd>
                    </div>
                  </div>
                  <div className="flex gap-4 py-5">
                    <IconTile size="sm">
                      <CalendarCheckIcon />
                    </IconTile>
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Ketentuan Reservasi</dt>
                      <dd className="mt-0.5 text-[15px] text-navy">Wajib melakukan pemesanan minimal H-1.</dd>
                    </div>
                  </div>
                  <div className="flex gap-4 pt-5">
                    <IconTile size="sm">
                      <ChatIcon />
                    </IconTile>
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Media Sosial</dt>
                      <dd className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-semibold">
                        <a className="inline-flex items-center gap-1.5 text-primary hover:underline" href={BUSINESS.instagramUrl} {...external}>
                          <InstagramIcon size={16} /> Instagram
                        </a>
                        <a className="inline-flex items-center gap-1.5 text-primary hover:underline" href={BUSINESS.threadsUrl} {...external}>
                          <ThreadsIcon size={16} /> Threads
                        </a>
                        <a className="inline-flex items-center gap-1.5 text-primary hover:underline" href={BUSINESS.facebookUrl} {...external}>
                          <FacebookIcon size={16} /> Facebook
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
                <WaButton className="mt-8 w-full">Reservasi via WhatsApp</WaButton>
              </div>

              <div className="reveal relative min-h-[420px] overflow-hidden rounded-panel border border-line bg-surface-blue">
                {/* Cadangan visual di balik iframe selama peta dimuat */}
                <div aria-hidden="true" className="dot-grid absolute inset-0 flex flex-col items-center justify-center gap-3 pb-24">
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-lift ring-8 ring-primary/15">
                    <PinIcon size={26} />
                  </span>
                  <span className="font-display font-bold text-navy">Kadilangu, Baki, Sukoharjo</span>
                </div>
                <iframe
                  title="Peta lokasi Praktik Mandiri Fisioterapi Abiyoga di Kadilangu, Baki, Sukoharjo"
                  src="https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sKadilangu,+Baki,+Sukoharjo,+Jawa+Tengah!6i15"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                />
                <div className="absolute inset-x-4 bottom-4 flex flex-col gap-4 rounded-card border border-line bg-white/95 p-5 shadow-lift backdrop-blur sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-[16px] font-bold">{BUSINESS.legalName}</h3>
                    <p className="text-sm text-muted">Kadilangu, Baki, Sukoharjo</p>
                  </div>
                  <a href={BUSINESS.mapsUrl} className="btn btn-ghost shrink-0" {...external}>
                    <ExternalIcon size={18} /> Buka Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA penutup ──────────────────────────────────── */}

        <ClosingCta />
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <Footer />

      <WhatsAppFloat />
    </>
  );
}
