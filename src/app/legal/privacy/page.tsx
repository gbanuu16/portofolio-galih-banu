import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-transparent px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 md:px-8 md:pt-36 lg:px-12">
      <article className="mx-auto max-w-3xl space-y-6 text-white/70">
        <p className="font-mono text-xs tracking-[0.35em] text-white/40 uppercase">
          Legal
        </p>
        <h1 className="font-[family-name:var(--font-big-shoulders)] text-5xl font-extrabold tracking-tight text-white uppercase sm:text-6xl">
          Privacy Policy
        </h1>
        <p className="text-sm leading-relaxed font-light">
          This portfolio website for {siteConfig.fullName} does not collect
          personal information on external servers, set advertising cookies, or
          sell visitor data. Notes submitted on the Guestbook page are stored
          locally in your browser via{" "}
          <code className="font-mono text-xs text-white/85">localStorage</code>{" "}
          and remain on your device. Any contact initiated via email or
          external social links is subject to the respective platform&apos;s
          privacy policy.
        </p>
      </article>
    </main>
  );
}
