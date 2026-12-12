import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { ConditionCard } from "@/components/ConditionCard";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { CONDITION_GROUPS } from "@/lib/conditions";
import { conditionIndexJsonLd } from "@/lib/schema";
import { BUSINESS, OG_IMAGE } from "@/lib/site";

const TITLE = "Kondisi yang Ditangani Fisioterapi Sukoharjo | Abiyoga";
const DESCRIPTION =
  "Stroke, Bell's Palsy, frozen shoulder, nyeri lutut, leher, dan punggung: kondisi yang ditangani Fisioterapi Abiyoga di Baki, Sukoharjo, dan homecare.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/kondisi" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/kondisi",
    siteName: BUSINESS.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

export default function ConditionIndexPage() {
  return (
    <>
      <JsonLd data={conditionIndexJsonLd()} />
      <Navbar current="/kondisi" />

      <main>
        <section aria-labelledby="kondisi-title" className="hero-bg">
          <div className="wrap py-12 md:py-16">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-sm text-muted">
                <li>
                  <Link href="/" className="hover:text-primary hover:underline">
                    Beranda
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-navy">
                  Kondisi
                </li>
              </ol>
            </nav>
            <h1
              id="kondisi-title"
              className="mt-5 max-w-3xl text-[34px] font-extrabold leading-[1.1] tracking-[-0.035em] sm:text-5xl"
            >
              Kondisi yang Ditangani
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted md:text-lg">
              Pilih keluhan yang paling mendekati kondisi Anda. Penanganan dilakukan berdasarkan hasil asesmen, tanpa
              menjanjikan hasil atau kesembuhan tertentu. Keluhan di luar daftar dapat dikonsultasikan melalui WhatsApp.
            </p>
          </div>
        </section>

        <div className="wrap space-y-14 py-14 md:py-20">
          {CONDITION_GROUPS.map((g) => (
            <section key={g.title}>
              <h2 className="text-2xl font-extrabold">{g.title}</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.conditions.map((name) => (
                  <ConditionCard key={name} name={name} />
                ))}
              </ul>
            </section>
          ))}
        </div>

        <ClosingCta />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
