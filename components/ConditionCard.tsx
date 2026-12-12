import Link from "next/link";
import { VISIBLE_CONDITION_PAGES, type ConditionPage } from "@/lib/conditions";
import { CONDITIONS } from "@/lib/site";
import { ArrowRightIcon } from "./Icons";

/** Kartu satu kondisi. Bisa diklik bila halamannya sudah tampil. */
export function ConditionCard({ name }: { name: ConditionPage["condition"] }) {
  const text = CONDITIONS.find(([n]) => n === name)?.[1];
  const page = VISIBLE_CONDITION_PAGES.find((c) => c.condition === name);

  return (
    <li className="reveal group relative overflow-hidden rounded-card border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-line-blue hover:shadow-soft">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-primary transition-transform duration-300 group-hover:scale-y-100"
      />
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
      {page && (
        <Link
          href={`/kondisi/${page.slug}`}
          className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-primary after:absolute after:inset-0"
        >
          Selengkapnya<span className="sr-only"> tentang {name}</span> <ArrowRightIcon size={16} />
        </Link>
      )}
    </li>
  );
}
