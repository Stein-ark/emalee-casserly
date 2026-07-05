import Link from "next/link";
import { TbArrowUpRight, TbStarFilled } from "react-icons/tb";
import { SITE } from "@/lib/site";
import { HERO } from "@/lib/images";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="px-6 pt-32 pb-16 lg:px-10 lg:pt-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <p className="label text-[0.62rem] font-medium text-taupe">
                Brow Artistry · Est. Brampton
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-6xl leading-[1.04] tracking-tight text-espresso sm:text-7xl">
                Brows are about
                <br />
                <span className="italic">line, symmetry</span>
                <br />
                &amp; detail.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-md text-sm leading-relaxed text-ink-soft">
                Emalee Casserly is a Brampton brow artist with an editorial eye —
                shaping, lamination and fine finishing detail, mapped precisely to
                your features. Considered, never overdone.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href={SITE.fresha}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-espresso px-8 py-4 label text-[0.6rem] font-medium text-beige transition-colors hover:bg-espresso-deep"
                >
                  Book on Fresha
                  <TbArrowUpRight className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <Link href="/services" className="fine-underline label text-[0.6rem] font-medium text-espresso">
                  View Services
                </Link>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t hairline pt-7">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-taupe">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <TbStarFilled key={i} className="text-xs" />
                    ))}
                  </div>
                  <span className="label text-[0.55rem] text-ink-soft">
                    {SITE.rating} · {SITE.reviewCount} reviews
                  </span>
                </div>
                <span className="label text-[0.55rem] text-ink-soft">By appointment</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              {HERO.type === "video" ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={HERO.poster}
                  aria-label={HERO.alt}
                  className="h-full w-full object-cover"
                >
                  <source src={HERO.src} type="video/mp4" />
                </video>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={HERO.src} alt={HERO.alt} className="h-full w-full object-cover" />
              )}
              <div className="absolute left-5 top-5 border hairline bg-beige/70 px-3 py-1 label text-[0.5rem] text-espresso backdrop-blur-sm">
                Editorial · No. 01
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
