import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-transparent px-4 text-center text-white">
      <p className="mb-4 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
        Page Not Found
      </p>
      <h1 className="font-[family-name:var(--font-big-shoulders)] text-8xl leading-[0.84] font-black tracking-tight text-[var(--color-accent-lime)] uppercase sm:text-9xl md:text-[11rem]">
        404<span className="text-[var(--color-accent)]">.</span>
      </h1>
      <p className="mt-6 max-w-md text-base font-light text-white/60">
        The frame or route you&apos;re looking for doesn&apos;t exist. Head back
        home or explore the selected projects.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-light text-white/80 hover:border-white/35 hover:text-white"
        >
          <span>View Projects</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
