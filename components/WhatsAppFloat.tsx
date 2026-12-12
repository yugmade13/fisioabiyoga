import { WA_URL } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppFloat() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Reservasi via WhatsApp"
      className="group fixed z-40 flex size-14 items-center justify-center rounded-full bg-wa text-white shadow-glow transition-transform hover:scale-105 hover:bg-wa-dark"
      style={{
        right: "max(20px, calc(env(safe-area-inset-right) + 12px))",
        bottom: "max(20px, calc(env(safe-area-inset-bottom) + 12px))",
      }}
    >
      <span aria-hidden="true" className="wa-ping absolute inset-0 rounded-full bg-wa" />
      <WhatsAppIcon size={28} className="relative" />
    </a>
  );
}
