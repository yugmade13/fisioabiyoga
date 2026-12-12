import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { OG_IMAGE, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const TITLE = "Fisioterapi Sukoharjo & Solo | Homecare Abiyoga";
const DESCRIPTION =
  "Fisioterapi Abiyoga menyediakan layanan fisioterapi di Baki, Sukoharjo, dan kunjungan homecare di Sukoharjo dan Solo. Reservasi via WhatsApp minimal H-1.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  applicationName: "Fisioterapi Abiyoga",
  keywords: [
    "Fisioterapi Sukoharjo",
    "Fisioterapi Baki",
    "Praktik Mandiri Fisioterapi Sukoharjo",
    "Fisioterapi Homecare Sukoharjo",
    "Fisioterapi Solo",
    "Fisioterapi Surakarta",
    "Fisioterapi Homecare Solo",
    "Fisioterapi Kartasura",
    "Fisioterapi Grogol",
    "Fisioterapi Wonosari Klaten",
    "Fisioterapi Panggilan ke Rumah",
  ],
  authors: [{ name: "Muhammad Alifudhin Abiyoga" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "Fisioterapi Abiyoga",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "health",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1769AA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
