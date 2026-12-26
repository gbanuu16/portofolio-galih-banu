"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden pixel-btn cursor-pointer gap-2 px-4 py-2.5 font-pixel text-[11px] uppercase"
    >
      <Printer className="h-3.5 w-3.5 text-[var(--color-accent-cyan)]" />
      <span>Print / PDF</span>
    </button>
  );
}
