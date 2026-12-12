import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/ClosingCta";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { SectionHead, WaButton } from "@/components/ui";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { CONDITION_PAGES, isVisible, VISIBLE_CONDITION_PAGES } from "@/lib/conditions";
import { conditionJsonLd } from "@/lib/schema";
import { BUSINESS, OG_IMAGE, WA_PLAIN_URL } from "@/lib/site";

export function generateStaticParams() {
  // Draf ikut didaftarkan: Cache Components menolak daftar kosong.
  // Di produksi draf berakhir di notFound().
  return CONDITION_PAGES.map((c) => ({ slug: c.slug }));
}

const findPage = (slug: string) => CONDITION_PAGES.find((c) => c.slug === slug && isVisible(c));

export async function generateMetadata({ params }: PageProps<"/kondisi/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = findPage(slug);
  if (!page) return {};

  const { title, description } = page;
  const url = `/kondisi/${page.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url,
      siteName: BUSINESS.name,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });

// Sengaja tanpa <Suspense>: dengan Suspense, isi halaman dikirim tersembunyi di HTML dan baru dipasang oleh
// JavaScript. Isi yang langsung ada di HTML lebih penting untuk SEO daripada perpindahan instan.
export const instant = false;

export default async function ConditionPage({ params }: PageProps<"/kondisi/[slug]">) {
  const { slug } = await params;
  const page = findPage(slug);
  if (!page) notFound();

  const waUrl = `${WA_PLAIN_URL}?text=${encodeURIComponent(page.waMessage)}`;
  const others = VISIBLE_CONDITION_PAGES.filter((c) => c.slug !== page.slug);

  return (
    <>
      <JsonLd data={conditionJsonLd(page)} />
      <Navbar current="/kondisi" />
      <main>

        {/* ── Hero ─────────────────────────────────────────── */}
        <section aria-labelledby="kondisi-title" className="hero-bg">
          <div className="wrap py-12 md:py-16">
            {!page.published && (
              <p className="mb-6 rounded-card border border-amber-300 bg-amber-50 p-4 text-[14px] font-semibold text-amber-900">
                Draf, belum diperiksa fisioterapis. Halaman ini tidak tampil di situs produksi.
              </p>
            )}
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
                <li>
                  <Link href="/" className="hover:text-primary hover:underline">
                    Beranda
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/kondisi" className="hover:text-primary hover:underline">
                    Kondisi
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-navy">
                  {page.heading}
                </li>
              </ol>
            </nav>
            <h1
              id="kondisi-title"
              className="mt-5 max-w-3xl text-[34px] font-extrabold leading-[1.1] tracking-[-0.035em] sm:text-5xl"
            >
              {page.heading}
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted md:text-lg">{page.intro}</p>
            <div className="mt-8 flex">
              <WaButton href={waUrl} className="w-full sm:w-auto">
                Konsultasi via WhatsApp
              </WaButton>
            </div>
          </div>
        </section>

        {/* ── Isi ──────────────────────────────────────────── */}
        <article className="wrap py-14 md:py-20">
          <div className="max-w-3xl space-y-12">
            {page.emergency && (
              <aside aria-labelledby="darurat-title" className="rounded-panel border border-red-200 bg-red-50 p-6 md:p-8">
                <h2 id="darurat-title" className="text-xl font-extrabold text-red-800">
                  {page.emergency.title}
                </h2>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-[15px] text-red-900">
                  {page.emergency.signs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <p className="mt-4 font-semibold text-red-900">{page.emergency.action}</p>
              </aside>
            )}

            {page.sections.map((s) => (
              <section key={s.title}>
                <h2 className="text-2xl font-extrabold">{s.title}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mt-3">
                    {p}
                  </p>
                ))}
                {s.points && (
                  <ul className="mt-4 flex flex-col gap-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-blue text-primary"
                        >
                          <CheckIcon size={13} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
                {!page.published && s.todo && (
                  <p className="mt-4 rounded-card border border-dashed border-amber-400 bg-amber-50 p-4 text-[14px] text-amber-900">
                    <strong>Untuk fisioterapis:</strong> {s.todo}
                  </p>
                )}
              </section>
            ))}

            <footer className="rounded-card border border-line bg-surface-base p-6 text-[14px]">
              <p className="font-display font-bold text-navy">
                {BUSINESS.therapist}, {BUSINESS.therapistTitle}
              </p>
              <p className="text-muted">Fisioterapis · No. STR {BUSINESS.strNumber}</p>
              {page.published && <p className="text-muted">Diperbarui {dateFormat.format(new Date(page.updatedAt))}</p>}
              <p className="mt-3 text-muted">
                Informasi di halaman ini tidak menggantikan asesmen langsung tenaga kesehatan.
              </p>
            </footer>
          </div>
        </article>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section id="faq" aria-labelledby="kondisi-faq-title" className="bg-surface-base py-20 md:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <SectionHead id="kondisi-faq-title" eyebrow="Pertanyaan Umum" title="Yang sering ditanyakan" />
            <Faq items={page.faq} idPrefix="kondisi-faq" />
          </div>
        </section>

        {/* ── Kondisi lain ─────────────────────────────────── */}
        <nav aria-label="Kondisi lain" className="wrap py-14">
          {others.length > 0 && (
            <ul className="mb-6 flex flex-wrap gap-2">
              {others.map((c) => (
                <li key={c.slug}>
                  <Link href={`/kondisi/${c.slug}`} className="btn btn-ghost">
                    {c.condition}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link href="/kondisi" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            Lihat semua kondisi yang ditangani <ArrowRightIcon size={18} />
          </Link>
        </nav>

        <ClosingCta title="Konsultasikan kondisi Anda atau keluarga" href={waUrl} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
