import { BUSINESS, FAQ, SERVICE_AREAS, SITE_URL } from "./site";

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
    hasMap: BUSINESS.mapsUrl,
    areaServed,
    employee: {
      "@type": "Person",
      name: BUSINESS.therapist,
      honorificSuffix: BUSINESS.therapistTitle,
      image: `${SITE_URL}/images/muhammad-alifudhin-abiyoga.webp`,
      jobTitle: "Fisioterapis",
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

/** Halaman /homecare: Service homecare berdiri sendiri, bisnis merujuknya lewat @id. */
export function homecareJsonLd(faq: readonly { q: string; a: string }[]) {
  const url = `${SITE_URL}/homecare`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessNode({ "@type": "Offer", itemOffered: { "@id": homecareServiceId } }),
      homecareServiceNode,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "Fisioterapi Homecare Solo & Sukoharjo",
        inLanguage: "id-ID",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": homecareServiceId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Homecare", item: url },
        ],
      },
      faqNode(`${url}#faq`, faq),
      websiteNode,
    ],
  };
}
