"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-semibold text-black transition-transform hover:scale-[1.02]"
    >
      <Printer className="h-4 w-4" />
      <span>Print / Save PDF</span>
    </button>
  );
}
