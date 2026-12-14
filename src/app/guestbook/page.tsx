import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { GuestbookBoard } from "@/components/GuestbookBoard";

export const metadata: Metadata = {
  title: "Guestbook",
  description: `Leave a note on ${siteConfig.name}'s portfolio guestbook.`,
};

export default function GuestbookPage() {
  return (
    <main className="min-h-screen bg-transparent px-4 pt-28 pb-24 sm:px-6 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-14">
        <MotionReveal>
          <p className="mb-5 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
            Community Wall
          </p>
          <h1 className="font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.86] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
            Guestbook<span className="text-[var(--color-accent)]">.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-light text-white/60">
            Drop a hello, share feedback, or leave your mark on{" "}
            {siteConfig.name}&apos;s digital wall.
          </p>
        </MotionReveal>

        <GuestbookBoard />
      </div>
    </main>
  );
}
