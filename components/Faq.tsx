"use client";

import { useState } from "react";
import { FAQ } from "@/lib/site";
import { PlusIcon } from "./Icons";

type FaqItem = { readonly q: string; readonly a: string };

export function Faq({ items = FAQ, idPrefix = "faq" }: { items?: readonly FaqItem[]; idPrefix?: string }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => {
        const open = openIdx === i;
        return (
          <li
            key={item.q}
            className={`rounded-card border bg-white transition-[border-color,box-shadow] duration-300 ${
              open ? "border-line-blue shadow-soft" : "border-line hover:border-line-blue"
            }`}
          >
            <h3 className="text-base">
              <button
                type="button"
                id={`${idPrefix}-btn-${i}`}
                aria-expanded={open}
                aria-controls={`${idPrefix}-panel-${i}`}
                onClick={() => setOpenIdx(open ? null : i)}
                className="flex min-h-16 w-full items-center justify-between gap-4 rounded-card px-5 py-4 text-left font-display text-[16px] font-bold text-navy md:px-6"
              >
                {item.q}
                <span
                  aria-hidden="true"
                  className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-300 ${
                    open ? "rotate-45 bg-primary text-white" : "bg-surface-blue text-primary"
                  }`}
                >
                  <PlusIcon size={18} />
                </span>
              </button>
            </h3>
            <div
              id={`${idPrefix}-panel-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-btn-${i}`}
              inert={!open}
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-[15px] leading-relaxed text-muted md:px-6">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
