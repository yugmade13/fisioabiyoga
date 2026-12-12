"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Cadangan untuk browser tanpa Clipboard API atau konteks tidak aman.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function onClick() {
    const ok = await copyText(text);
    setState(ok ? "done" : "error");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  }

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-btn border px-4 text-[14px] font-semibold transition-colors ${
          state === "done"
            ? "border-wa bg-wa/10 text-wa"
            : "border-line-blue bg-white text-primary hover:border-primary hover:bg-surface-blue"
        }`}
      >
        {state === "done" ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        {state === "done" ? "Tersalin" : state === "error" ? "Gagal" : "Salin"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "done" ? "Nomor STR tersalin ke papan klip" : state === "error" ? "Gagal menyalin" : ""}
      </span>
    </>
  );
}
