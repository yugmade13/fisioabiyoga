import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fisioterapi Abiyoga",
    short_name: "Abiyoga",
    description: "Praktik mandiri fisioterapi klinik dan homecare di Baki, Sukoharjo.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#1769AA",
    lang: "id",
    icons: [
      { src: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
