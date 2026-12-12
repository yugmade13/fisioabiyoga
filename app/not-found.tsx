import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-screen flex-col items-start justify-center gap-4">
      <h1 className="text-4xl font-bold">Halaman tidak ditemukan</h1>
      <p className="text-muted">Halaman yang Anda cari tidak tersedia.</p>
      <Link href="/" className="btn btn-wa">Kembali ke beranda</Link>
    </main>
  );
}
