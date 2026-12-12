import { Eyebrow, WaButton } from "./ui";
import { WA_URL } from "@/lib/site";

export function ClosingCta({
  title = "Mulai konsultasikan kebutuhan fisioterapi Anda",
  href = WA_URL,
}: {
  title?: string;
  href?: string;
}) {
  return (
        <section aria-labelledby="cta-title" className="pb-20 md:pb-28">
          <div className="wrap">
            <div className="reveal relative overflow-hidden rounded-panel bg-linear-to-br from-primary via-[#14598f] to-navy px-7 py-12 md:px-14 md:py-16">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full border-[40px] border-white/5" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-40 size-72 rounded-full border-[30px] border-white/5" />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <Eyebrow tone="dark">Reservasi Minimal H-1</Eyebrow>
                  <h2 id="cta-title" className="mt-4 text-[28px] font-extrabold leading-tight text-white md:text-[40px]">
                    {title}
                  </h2>
                  <p className="mt-3 text-inverse-muted">
                    Senin–Sabtu, 10.00–17.00 WIB · Klinik di Kadilangu, Baki · Homecare Sukoharjo, Solo &amp; Klaten
                  </p>
                </div>
                <WaButton href={href} variant="white" className="w-full shrink-0 px-7 sm:w-auto">
                  Reservasi via WhatsApp
                </WaButton>
              </div>
            </div>
          </div>
        </section>
  );
}
