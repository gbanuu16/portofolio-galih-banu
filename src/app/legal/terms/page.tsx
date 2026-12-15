import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-transparent px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 md:px-8 md:pt-36 lg:px-12">
      <article className="mx-auto max-w-3xl space-y-6 text-white/70">
        <p className="font-mono text-xs tracking-[0.35em] text-white/40 uppercase">
          Legal
        </p>
        <h1 className="font-[family-name:var(--font-big-shoulders)] text-5xl font-extrabold tracking-tight text-white uppercase sm:text-6xl">
          Terms of Use
        </h1>
        <p className="text-sm leading-relaxed font-light">
          All original showcase works, designs, motion graphics, and software
          demos presented on this site belong to {siteConfig.name} unless
          otherwise credited. Please reach out for licensing or collaboration
          inquiries.
        </p>
      </article>
    </main>
  );
}
