const PRODUCTION_URL = "https://www.fisioabiyoga.my.id";

/**
 * URL dasar situs untuk canonical, sitemap, robots, dan JSON-LD.
 * Urutan: NEXT_PUBLIC_SITE_URL, lalu domain produksi saat build production,
 * lalu localhost saat pengembangan.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000")
).replace(/\/$/, "");

export const BUSINESS = {
  name: "Fisioterapi Abiyoga",
  legalName: "Praktik Mandiri Fisioterapi Abiyoga",
  tagline: "Caring for Every Step You Take",
  // Nama dan gelar sesuai Surat Izin Praktik Fisioterapis (SIPF).
  therapist: "Muhammad Alifudhin Abiyoga",
  therapistTitle: "S.Tr.Kes., Ftr",
  strNumber: "FC00001748252967",
  phone: "+6285927542042",
  phoneDisplay: "+62 859-2754-2042",
  street: "Kadilangu RT 1 RW 2",
  village: "Kadilangu",
  district: "Baki",
  city: "Kabupaten Sukoharjo",
  region: "Jawa Tengah",
  postalCode: "57556",
  // Titik tempat praktik dari Google Maps.
  latitude: -7.60433,
  longitude: 110.790476,
  hours: "Senin–Sabtu, 10.00–17.00 WIB",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Praktik+Mandiri+Fisioterapi+Abiyoga+Kadilangu+Baki+Sukoharjo",
  instagramUrl: "https://www.instagram.com/fisioterapiabiyoga",
  threadsUrl: "https://www.threads.com/@fisioterapiabiyoga",
  facebookUrl: "https://www.facebook.com/profile.php?id=61590041715733",
} as const;

/** Riwayat pendidikan fisioterapis. */
export const THERAPIST_EDUCATION = [
  { program: "D4 Fisioterapi", school: "Universitas 'Aisyiyah Surakarta" },
  { program: "Pendidikan Profesi Fisioterapis", school: "Poltekkes Kemenkes Surakarta" },
] as const;

export const OG_IMAGE = {
  url: "/images/og-fisioterapi-abiyoga.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Fisioterapi Abiyoga: fisioterapi di Sukoharjo dan Solo, klinik dan homecare",
} as const;

/** Chat WhatsApp tanpa pesan bawaan. */
export const WA_PLAIN_URL = `https://wa.me/${BUSINESS.phone.slice(1)}`;

export const WA_MESSAGE =
  "Halo Fisioterapi Abiyoga, saya ingin melakukan reservasi fisioterapi. Mohon informasi jadwal yang tersedia.";

export const WA_HOMECARE_MESSAGE =
  "Halo Fisioterapi Abiyoga, saya ingin bertanya tentang layanan fisioterapi homecare. Mohon informasi apakah area saya terjangkau dan jadwal yang tersedia.";

export const WA_HOMECARE_URL = `${WA_PLAIN_URL}?text=${encodeURIComponent(WA_HOMECARE_MESSAGE)}`;

export const WA_URL = `${WA_PLAIN_URL}?text=${encodeURIComponent(WA_MESSAGE)}`;

/** `direct`: di beranda pun menuju `page`, bukan anchor. */
export const NAV: readonly { href: string; label: string; page?: string; direct?: boolean }[] = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang-kami", label: "Tentang Kami", page: "/tentang", direct: true },
  { href: "#layanan", label: "Layanan" },
  { href: "#kondisi", label: "Kondisi", page: "/kondisi", direct: true },
  { href: "#homecare", label: "Homecare", page: "/homecare" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontak", label: "Kontak" },
];

export const CONDITIONS = [
  ["Stroke", "Pendampingan latihan gerak dan fungsi untuk membantu proses rehabilitasi pascastroke."],
  ["Bell's Palsy", "Program fisioterapi yang disesuaikan untuk membantu fungsi otot wajah."],
  ["Carpal Tunnel Syndrome", "Penanganan fisioterapi untuk keluhan pada pergelangan tangan dan tangan."],
  ["Frozen Shoulder", "Latihan terarah untuk membantu mobilitas bahu dan aktivitas fungsional."],
  ["Osteoarthritis Lutut", "Program latihan untuk membantu fungsi gerak dan pengelolaan keluhan lutut."],
  ["Nyeri Leher", "Asesmen dan latihan sesuai kondisi untuk keluhan pada area leher."],
  ["Nyeri Punggung Bawah", "Pendekatan fisioterapi untuk membantu gerak dan aktivitas sehari-hari."],
  ["Ischialgia", "Penanganan fisioterapi berdasarkan asesmen untuk keluhan menjalar pada tungkai."],
  ["Rehabilitasi Operasi", "Pendampingan sebelum maupun sesudah operasi sesuai arahan medis dan kondisi pasien."],
] as const;

/** Wilayah kunjungan homecare (kecamatan). */
export const SERVICE_AREAS = [
  { region: "Kabupaten Sukoharjo", places: ["Baki", "Gatak", "Grogol", "Kartasura"] },
  { region: "Kota Surakarta (Solo)", places: ["Laweyan", "Serengan"] },
  { region: "Kabupaten Klaten", places: ["Wonosari"] },
] as const;

export const SERVICE_AREA_COUNT = SERVICE_AREAS.reduce((n, g) => n + g.places.length, 0);

export const AREA_TEXT =
  "Kabupaten Sukoharjo (Baki, Gatak, Grogol, Kartasura), Kota Surakarta/Solo (Laweyan, Serengan), dan Kabupaten Klaten (Wonosari)";

export const STEPS = [
  ["Hubungi WhatsApp", "Kirim pesan ke nomor reservasi."],
  ["Sampaikan Keluhan", "Ceritakan keluhan dan kebutuhan Anda."],
  ["Pilih Layanan", "Tentukan klinik atau homecare."],
  ["Atur Jadwal", "Pilih waktu yang tersedia."],
  ["Dapatkan Layanan", "Datang atau terima kunjungan terapis."],
] as const;

export const FAQ = [
  {
    q: "Apa itu fisioterapi?",
    a: "Fisioterapi adalah layanan kesehatan yang membantu mengoptimalkan fungsi gerak dan aktivitas melalui asesmen, latihan terapeutik, edukasi, serta intervensi yang sesuai dengan kebutuhan setiap pasien.",
  },
  {
    q: "Keluhan apa yang dapat ditangani?",
    a: "Kami mendampingi pasien dengan stroke, Bell's Palsy, carpal tunnel syndrome, frozen shoulder, osteoarthritis lutut, nyeri leher, nyeri punggung bawah, ischialgia, serta rehabilitasi sebelum dan sesudah operasi. Untuk keluhan lain, konsultasikan terlebih dahulu melalui WhatsApp.",
  },
  {
    q: "Apakah tersedia layanan homecare?",
    a: `Ya. Terapis datang ke rumah Anda pada jadwal yang telah disepakati, melayani ${AREA_TEXT}. Konfirmasi lokasi dan jadwal melalui WhatsApp.`,
  },
  {
    q: "Apakah harus melakukan reservasi?",
    a: "Ya. Reservasi dilakukan melalui WhatsApp minimal satu hari sebelumnya (H-1) agar kebutuhan dan jadwal layanan dapat dikonfirmasi.",
  },
  {
    q: "Wilayah mana yang dilayani?",
    a: `Layanan klinik berada di Kadilangu, Baki, Sukoharjo. Layanan homecare menjangkau ${AREA_TEXT}. Area di luar daftar dapat dikonsultasikan terlebih dahulu.`,
  },
  {
    q: "Berapa jam operasional Fisioterapi Abiyoga?",
    a: "Senin–Sabtu, pukul 10.00–17.00 WIB. Reservasi wajib dilakukan minimal H-1.",
  },
] as const;

export const HOMECARE_FAQ = [
  {
    q: "Apakah rumah saya terjangkau layanan homecare?",
    a: `Layanan homecare saat ini melayani ${AREA_TEXT}. Jika lokasi Anda di luar daftar, hubungi kami melalui WhatsApp. Ketersediaan layanan menyesuaikan jarak dan jadwal terapis.`,
  },
  {
    q: "Bagaimana cara memesan fisioterapi homecare?",
    a: "Kirim pesan ke WhatsApp Fisioterapi Abiyoga minimal satu hari sebelumnya (H-1). Sampaikan keluhan, alamat atau kecamatan, dan waktu yang Anda inginkan. Kami akan mengonfirmasi area dan jadwal kunjungan.",
  },
  {
    q: "Apa yang dilakukan pada kunjungan pertama?",
    a: "Layanan diawali dengan komunikasi dan asesmen kondisi, agar program latihan dapat disesuaikan dengan kebutuhan fungsi gerak, aktivitas, dan kenyamanan pasien.",
  },
  {
    q: "Keluhan apa yang dapat dikonsultasikan untuk homecare?",
    a: "Kondisi yang kami dampingi di praktik, seperti stroke, Bell's Palsy, carpal tunnel syndrome, frozen shoulder, osteoarthritis lutut, nyeri leher, nyeri punggung bawah, ischialgia, serta rehabilitasi sebelum dan sesudah operasi, dapat dikonsultasikan untuk kunjungan rumah. Kelayakan dan program ditentukan setelah asesmen.",
  },
  {
    q: "Kapan jadwal kunjungan homecare?",
    a: "Praktik beroperasi Senin–Sabtu, pukul 10.00–17.00 WIB. Jadwal kunjungan rumah disepakati bersama melalui WhatsApp.",
  },
  {
    q: "Apakah ada jaminan kesembuhan?",
    a: "Tidak. Fisioterapi membantu mengoptimalkan fungsi gerak dan aktivitas, dan hasilnya berbeda pada setiap pasien. Kami tidak menjanjikan hasil atau kesembuhan tertentu.",
  },
] as const;
