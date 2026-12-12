/**
 * Peta skematis wilayah homecare. Posisi relatif disederhanakan, bukan skala.
 */
const AREAS = [
  { name: "Kartasura", x: 60, y: 84, end: false },
  { name: "Laweyan", x: 196, y: 50, end: false },
  { name: "Serengan", x: 318, y: 104, end: true },
  { name: "Gatak", x: 96, y: 152, end: false },
  { name: "Grogol", x: 322, y: 178, end: true },
  { name: "Wonosari", x: 62, y: 248, end: false },
] as const;

const CLINIC = { x: 196, y: 228 };

export function AreaMap() {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-labelledby="peta-homecare"
      className="h-auto w-full rounded-card"
    >
      <title id="peta-homecare">Wilayah homecare: Baki, Gatak, Grogol, dan Kartasura di Kabupaten Sukoharjo, serta Laweyan dan Serengan di Kota Surakarta atau Solo, serta Wonosari di Kabupaten Klaten.</title>
      <defs>
        <pattern id="peta-titik" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="#D4E8F8" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF" />
      <rect width="400" height="300" fill="url(#peta-titik)" />

      {/* Jalan dekoratif */}
      <g fill="none" stroke="#EAF4FC" strokeWidth="12" strokeLinecap="round">
        <path d="M-10 96 C 110 70, 220 112, 410 58" />
        <path d="M70 310 C 130 210, 240 160, 330 -10" />
        <path d="M-10 232 C 140 246, 260 204, 410 256" />
      </g>

      {/* Garis jangkauan dari praktik */}
      <g fill="none" stroke="#1769AA" strokeOpacity="0.45" strokeWidth="1.6" strokeDasharray="4 5">
        {AREAS.map((a) => (
          <line key={a.name} x1={CLINIC.x} y1={CLINIC.y} x2={a.x} y2={a.y} />
        ))}
      </g>

      {AREAS.map((a) => (
        <g key={a.name}>
          <circle cx={a.x} cy={a.y} r="13" fill="#1769AA" fillOpacity="0.12" />
          <circle cx={a.x} cy={a.y} r="6.5" fill="#172B45" stroke="#fff" strokeWidth="2.5" />
          <text x={a.end ? a.x - 18 : a.x + 18} y={a.y + 5} textAnchor={a.end ? "end" : "start"} fontSize="15" fontWeight="700" fill="#172B45" fontFamily="inherit">
            {a.name}
          </text>
        </g>
      ))}

      {/* Praktik Kadilangu, Baki */}
      <circle cx={CLINIC.x} cy={CLINIC.y} r="24" fill="#1769AA" fillOpacity="0.12" />
      <circle cx={CLINIC.x} cy={CLINIC.y} r="11" fill="#1769AA" stroke="#fff" strokeWidth="3" />
      <circle cx={CLINIC.x} cy={CLINIC.y} r="3.5" fill="#fff" />
      <text x={CLINIC.x} y={CLINIC.y + 42} textAnchor="middle" fontSize="16" fontWeight="800" fill="#172B45" fontFamily="inherit">
        Baki
      </text>
      <text x={CLINIC.x} y={CLINIC.y + 60} textAnchor="middle" fontSize="12" fill="#64748B" fontFamily="inherit">
        Praktik · Kadilangu
      </text>

      {/* Arah utara */}
      <g transform="translate(30 34)">
        <circle r="15" fill="#fff" stroke="#E2E8F0" />
        <path d="M0 -9 L5 4 L0 1.5 L-5 4 Z" fill="#1769AA" />
        <text y="13" textAnchor="middle" fontSize="7" fontWeight="700" fill="#64748B" fontFamily="inherit">
          U
        </text>
      </g>
    </svg>
  );
}
