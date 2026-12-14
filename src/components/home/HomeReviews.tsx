import { MotionReveal } from "@/components/MotionReveal";

interface ReviewItem {
  name: string;
  initials: string;
  role: string;
  quote: string;
}

const reviewsRow1: ReviewItem[] = [
  {
    name: "Raka Pratama",
    initials: "RP",
    role: "Founder, Studio Aksara",
    quote:
      "Galih bridges clean engineering with sharp graphic direction. Our launch website and motion teaser felt like they came from a single cohesive creative team.",
  },
  {
    name: "Nadia Kusuma",
    initials: "NK",
    role: "Creative Lead, Luma Media",
    quote:
      "His AI-native video editing pipeline cut our short-form turnaround in half without losing pacing, visual rhythm, or editorial polish.",
  },
  {
    name: "Dimas Wijaya",
    initials: "DW",
    role: "Product Manager, PulseLabs",
    quote:
      "Rarely do you find a software engineer who obsesses equally over TypeScript architecture and micro-interactions. Collaboration was effortless.",
  },
];

const reviewsRow2: ReviewItem[] = [
  {
    name: "Siti Rahma",
    initials: "SR",
    role: "Brand Strategist, Karsa",
    quote:
      "From typography systems to kinetic motion reels, Galih translated our brand identity into high-impact visuals that stood out immediately.",
  },
  {
    name: "Kevin Santoso",
    initials: "KS",
    role: "Content Director, FrameShift",
    quote:
      "The custom Remotion caption and motion graphics rig Galih built saved our editors dozens of hours every single month.",
  },
  {
    name: "Alya Putri",
    initials: "AP",
    role: "Co-Founder, Vektor Collective",
    quote:
      "Dependable, fast, and visually bold. Every deliverable came back sharper than the original brief.",
  },
];

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="w-[285px] shrink-0 rounded-2xl border border-white/10 bg-[#0b0b0b] p-5 sm:w-[400px] sm:p-7">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] font-mono text-xs font-semibold text-[var(--color-accent-lime)]">
            {review.initials}
          </div>
          <div>
            <h3 className="font-mono text-xs font-semibold tracking-wider text-white uppercase">
              {review.name}
            </h3>
            <p className="mt-0.5 font-mono text-[10px] tracking-wider text-white/45 uppercase">
              {review.role}
            </p>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="font-serif text-4xl leading-none text-white/15"
        >
          “
        </span>
      </div>
      <p className="text-sm leading-relaxed font-light text-white/75">
        &ldquo;{review.quote}&rdquo;
      </p>
    </article>
  );
}

export function HomeReviews() {
  return (
    <section className="relative overflow-hidden bg-black/50 py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        <MotionReveal>
          <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2
              style={{ letterSpacing: "var(--tracking-heading)" }}
              className="font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.88] font-extrabold text-white uppercase sm:text-7xl md:text-8xl"
            >
              Client reviews
              <span className="text-[var(--color-accent)]">.</span>
            </h2>
            <p className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">
              Sample Testimonials · Replace Anytime
            </p>
          </div>
        </MotionReveal>
      </div>

      {/* Dual-direction smooth infinite review marquee */}
      <div className="relative space-y-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent sm:w-28" />

        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-5">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 gap-5">
                {reviewsRow1.map((review) => (
                  <ReviewCard key={`${dup}-${review.name}`} review={review} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-reverse flex w-max gap-5">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 gap-5">
                {reviewsRow2.map((review) => (
                  <ReviewCard key={`${dup}-${review.name}`} review={review} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
