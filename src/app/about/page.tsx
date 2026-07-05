import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { ABOUT_PORTRAIT } from "@/lib/images";
import Reveal from "@/components/Reveal";
import Reviews from "@/components/Reviews";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About — Emalee Casserly Beauty Studio",
  description: "Meet Emalee Casserly — a Brampton brow artist with an editorial eye for line, symmetry and detail.",
};

const PRINCIPLES = [
  { k: "Line", v: "Every brow begins with a precise map to your bone structure. Structure before anything else." },
  { k: "Symmetry", v: "Balanced, considered, and matched to your face — never a template, always tailored." },
  { k: "Detail", v: "The fine finishing touches that separate a good brow from an editorial one." },
];

export default function AboutPage() {
  return (
    <>
      <header className="px-6 pt-36 pb-16 lg:px-10 lg:pt-44">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <p className="label text-[0.62rem] font-medium text-taupe">About</p>
            <h1 className="mt-6 font-display text-6xl leading-[1.02] text-espresso">
              The artist behind
              <br />
              <span className="italic">the brows.</span>
            </h1>
            <div className="mt-7 space-y-4 text-sm leading-relaxed text-ink-soft">
              <p>
                Emalee Casserly approaches brows the way an editor approaches a
                page: with restraint, precision, and an eye for what to leave out.
                The result is brows that look intentional — refined, symmetrical
                and entirely your own.
              </p>
              <p>
                From her Brampton studio, Emalee offers shaping, lamination and
                fine detail work, with ambitions to bring the same editorial
                standard to more locations. The name is the brand — and the
                standard behind it doesn&apos;t move.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-8 label text-[0.55rem] text-ink-soft">
              <span>{SITE.rating} · {SITE.reviewCount} reviews</span>
              <span className="border-l hairline pl-8">{SITE.location}</span>
              <span className="border-l hairline pl-8">By appointment</span>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ABOUT_PORTRAIT.src} alt={ABOUT_PORTRAIT.alt} className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </header>

      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl border-t hairline md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.k} delay={i * 90} as="article">
              <div className={`px-2 py-10 md:px-8 ${i !== 0 ? "md:border-l hairline" : ""}`}>
                <h3 className="font-display text-3xl italic text-espresso">{p.k}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reviews />
      <CTA />
    </>
  );
}
