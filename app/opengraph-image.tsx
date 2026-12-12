import { ImageResponse } from "next/og";

export const alt = "Fisioterapi Sukoharjo & Solo | Homecare Abiyoga";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#172B45",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#C5D8EA" }}>FISIOTERAPI ABIYOGA</div>
        <div style={{ fontSize: 68, fontWeight: 800, marginTop: 24, lineHeight: 1.1 }}>
          Praktik Mandiri Fisioterapi di Sukoharjo
        </div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#C5D8EA" }}>
          Klinik di Baki · Homecare Sukoharjo, Solo &amp; Klaten · Reservasi H-1
        </div>
      </div>
    ),
    size,
  );
}
