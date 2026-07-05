import { TbArrowUpRight } from "react-icons/tb";
import { SITE } from "@/lib/site";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="px-6 py-24 lg:px-10">
      <Reveal>
        <div className="mx-auto max-w-7xl bg-espresso px-8 py-20 text-center lg:px-16 lg:py-28">
          <p className="label text-[0.62rem] font-medium text-taupe">{SITE.tagline}</p>
          <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-tight text-beige sm:text-5xl">
            Brows worth booking for.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-beige/70">
            Appointments are limited and unhurried. Reserve your place with Emalee
            on Fresha.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <a
              href={SITE.fresha}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-beige px-8 py-4 label text-[0.6rem] font-medium text-espresso transition-colors hover:bg-cream"
            >
              Book on Fresha
              <TbArrowUpRight className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <span className="label text-[0.55rem] text-beige/60">{SITE.address}</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
