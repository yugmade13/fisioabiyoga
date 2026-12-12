import Image from "next/image";
import type { ReactNode } from "react";
import { WA_URL } from "@/lib/site";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  const cls =
    tone === "dark"
      ? "border-white/15 bg-white/5 text-inverse-muted"
      : "border-line-blue bg-white/80 text-primary";
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] ${cls}`}
    >
      <span aria-hidden="true" className={`size-1.5 rounded-full ${tone === "dark" ? "bg-inverse-muted" : "bg-primary"}`} />
      {children}
    </p>
  );
}

export function SectionHead({
  id,
  eyebrow,
  title,
  desc,
  center = false,
  tone = "light",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  desc?: ReactNode;
  center?: boolean;
  tone?: "light" | "dark";
}) {
  return (
    <div className={`reveal max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 id={id} className={`h2 mt-4 ${tone === "dark" ? "text-white" : ""}`}>
        {title}
      </h2>
      {desc && (
        <p className={`mt-4 text-[17px] ${tone === "dark" ? "text-inverse-muted" : "text-muted"}`}>{desc}</p>
      )}
    </div>
  );
}

export function WaButton({
  children,
  variant = "wa",
  className = "",
  href = WA_URL,
}: {
  href?: string;
  children: ReactNode;
  variant?: "wa" | "ghost" | "white";
  className?: string;
}) {
  return (
    <a href={href} className={`btn btn-${variant} ${className}`} {...external}>
      {variant !== "ghost" && <WhatsAppIcon size={18} />}
      {children}
      {variant === "ghost" && <ArrowRightIcon size={18} />}
    </a>
  );
}

export function IconTile({
  children,
  tone = "light",
  size = "md",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "solid";
  size?: "sm" | "md";
}) {
  const tones = {
    light: "bg-surface-blue text-primary",
    dark: "bg-white/10 text-white ring-1 ring-white/15",
    solid: "bg-primary text-white",
  };
  const sizes = { sm: "size-10 rounded-[10px]", md: "size-12 rounded-btn" };
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center ${sizes[size]} ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/images/logo.png"
        alt=""
        width={44}
        height={44}
        className="size-11 shrink-0 rounded-full bg-white shadow-soft ring-1 ring-line"
      />
      <span className="leading-tight">
        <span className={`block font-display text-[17px] font-extrabold ${tone === "dark" ? "text-white" : "text-navy"}`}>
          Fisioterapi Abiyoga
        </span>
        <span
          className={`mt-1.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em] ${tone === "dark" ? "text-inverse-muted" : "text-muted"}`}
        >
          Caring for every step you take
        </span>
      </span>
    </span>
  );
}
