import type { ConditionPage } from "./conditions";
import { BUSINESS, FAQ, SERVICE_AREAS, SITE_URL, THERAPIST_EDUCATION } from "./site";

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const SUKOHARJO = { "@type": "AdministrativeArea", name: "Kabupaten Sukoharjo" };
const SURAKARTA = { "@type": "City", name: "Surakarta", alternateName: "Solo" };
const KLATEN = { "@type": "AdministrativeArea", name: "Kabupaten Klaten" };
const PARENTS = [SUKOHARJO, SURAKARTA, KLATEN];

/** Kecamatan yang dilayani homecare, masing-masing di dalam kabupaten/kota induknya. */
export const areaServed = SERVICE_AREAS.flatMap((g, i) =>
  g.places.map((p) => ({
    "@type": "AdministrativeArea",
    name: "Kecamatan " + p,
    containedInPlace: PARENTS[i],
  })),
);

const HOMECARE_DESCRIPTION =
  "Terapis datang ke rumah pasien di Baki, Gatak, Grogol, dan Kartasura (Kabupaten Sukoharjo), Laweyan dan Serengan (Kota Surakarta/Solo), serta Wonosari (Kabupaten Klaten).";

export const homecareServiceId = `${SITE_URL}/homecare#service`;

const clinicOffer = {
  "@type": "Offer",
  itemOffered: {
    "@type": "Service",
    name: "Fisioterapi Klinik",
    serviceType: "Fisioterapi",
    description: "Layanan fisioterapi terjadwal di tempat praktik Kadilangu, Baki, Sukoharjo.",
    areaServed: { "@type": "AdministrativeArea", name: "Kecamatan Baki", containedInPlace: SUKOHARJO },
    provider: { "@id": BUSINESS_ID },
  },
};

const homecareServiceNode = {
  "@type": "Service",
  "@id": homecareServiceId,
  name: "Fisioterapi Homecare",
  serviceType: "Fisioterapi panggilan ke rumah",
  description: HOMECARE_DESCRIPTION,
  areaServed,
  provider: { "@id": BUSINESS_ID },
  url: `${SITE_URL}/homecare`,
};

function businessNode(homecareOffer: object) {
  return {
    "@type": ["LocalBusiness", "Physiotherapy"],
    "@id": BUSINESS_ID,
    name: BUSINESS.legalName,
    alternateName: BUSINESS.name,
    slogan: BUSINESS.tagline,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/fisioterapi-abiyoga-hero.webp`,
    logo: `${SITE_URL}/images/logo.png`,
    description:
      "Praktik mandiri fisioterapi di Kadilangu, Baki, Sukoharjo, dengan layanan klinik dan homecare. Reservasi via WhatsApp minimal H-1.",
    telephone: BUSINESS.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.district,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude,
    },
    hasMap: BUSINESS.mapsUrl,
    areaServed,
    employee: {
      "@type": "Person",
      name: BUSINESS.therapist,
      honorificSuffix: BUSINESS.therapistTitle,
      image: `${SITE_URL}/images/muhammad-alifudhin-abiyoga.webp`,
      jobTitle: "Fisioterapis",
      alumniOf: THERAPIST_EDUCATION.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
      identifier: { "@type": "PropertyValue", name: "Nomor STR", value: BUSINESS.strNumber },
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "17:00",
      },
    ],
    amenityFeature: ["Akses kursi roda", "Parkir gratis", "Toilet tersedia"].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    sameAs: [BUSINESS.instagramUrl, BUSINESS.threadsUrl, BUSINESS.facebookUrl].filter(Boolean),
    makesOffer: [clinicOffer, homecareOffer],
  };
}

const websiteNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: BUSINESS.name,
  inLanguage: "id-ID",
  publisher: { "@id": BUSINESS_ID },
};

export function faqNode(id: string, items: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Beranda: LocalBusiness + Service + FAQPage + WebSite. */
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    businessNode({ "@type": "Offer", itemOffered: homecareServiceNode }),
    faqNode(`${SITE_URL}/#faq`, FAQ),
    websiteNode,
  ],
};

/** Halaman turunan beranda: bisnis, Service homecare, WebPage, breadcrumb, dan FAQ. */
function subPageJsonLd({
  path,
  name,
  crumb,
  about,
  faq,
  parents = [],
  pageType = "WebPage",
}: {
  path: string;
  name: string;
  crumb: string;
  about?: object;
  faq?: readonly { q: string; a: string }[];
  /** Tingkat breadcrumb di antara Beranda dan halaman ini. */
  parents?: readonly { name: string; path: string }[];
  pageType?: string;
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessNode({ "@type": "Offer", itemOffered: { "@id": homecareServiceId } }),
      homecareServiceNode,
      {
        "@type": pageType,
        "@id": `${url}#webpage`,
        url,
        name,
        inLanguage: "id-ID",
        isPartOf: { "@id": WEBSITE_ID },
        about,
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [{ name: "Beranda", path: "/" }, ...parents, { name: crumb, path }].map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `${SITE_URL}${c.path}`,
        })),
      },
      ...(faq ? [faqNode(`${url}#faq`, faq)] : []),
      websiteNode,
    ],
  };
}

/** Halaman /tentang. */
export function aboutJsonLd() {
  return subPageJsonLd({
    path: "/tentang",
    name: "Tentang Fisioterapi Abiyoga",
    crumb: "Tentang Kami",
    pageType: "AboutPage",
    about: { "@id": BUSINESS_ID },
  });
}

/** Halaman /kondisi. */
export function conditionIndexJsonLd() {
  return subPageJsonLd({ path: "/kondisi", name: "Kondisi yang Ditangani", crumb: "Kondisi" });
}

/** Halaman /homecare: Service homecare berdiri sendiri, bisnis merujuknya lewat @id. */
export function homecareJsonLd(faq: readonly { q: string; a: string }[]) {
  return subPageJsonLd({
    path: "/homecare",
    name: "Fisioterapi Homecare Solo & Sukoharjo",
    crumb: "Homecare",
    about: { "@id": homecareServiceId },
    faq,
  });
}

/** Halaman /kondisi/[slug]. */
export function conditionJsonLd(page: ConditionPage) {
  return subPageJsonLd({
    path: `/kondisi/${page.slug}`,
    name: page.heading,
    crumb: page.heading,
    parents: [{ name: "Kondisi", path: "/kondisi" }],
    about: { "@type": "MedicalCondition", name: page.condition },
    faq: page.faq,
  });
}
