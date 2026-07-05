import { REVIEWS, SITE } from "@/lib/site";
import Reveal from "./Reveal";

export default function Reviews() {
  return (
    <section className="bg-beige-deep px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="label text-[0.62rem] font-medium text-taupe">Client Words</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-espresso sm:text-5xl">
            {SITE.rating} on Fresha.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px border hairline bg-[rgba(58,46,37,0.16)] md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.quote} delay={i * 90} as="article">
              <figure className="flex h-full flex-col bg-beige p-8">
                <blockquote className="flex-1 font-display text-xl italic leading-relaxed text-espresso">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 border-t hairline pt-4 label text-[0.55rem] text-ink-soft">
                  {review.author} — {review.meta}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
