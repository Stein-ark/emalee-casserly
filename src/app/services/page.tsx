import type { Metadata } from "next";
import { TbArrowUpRight } from "react-icons/tb";
import { SERVICES, SITE } from "@/lib/site";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Services — Emalee Casserly Beauty Studio",
  description: "Brow shaping, lamination, tint and beauty services by Emalee Casserly in Brampton. A precise, edited menu.",
};

export default function ServicesPage() {
  return (
    <>
      <header className="px-6 pt-36 pb-16 lg:px-10 lg:pt-44">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="label text-[0.62rem] font-medium text-taupe">Services</p>
            <h1 className="mt-6 max-w-3xl font-display text-6xl leading-[1.02] text-espresso">
              A precise, edited menu.
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-soft">
              Every service is mapped to your features and finished with fine detail.
              Prices start from the figures shown; the full beauty menu is tailored
              in-studio.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="px-6 pb-24 lg:px-10">
        <div className="mx-auto max-w-7xl border-t hairline">
          {SERVICES.map((service, i) => (
            <Reveal key={service.name} delay={i * 60} as="article">
              <div className="grid gap-6 border-b hairline py-10 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-10">
                <span className="font-display text-xl italic text-taupe">{service.index}</span>
                <div>
                  <h2 className="font-display text-3xl text-espresso">{service.name}</h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">{service.blurb}</p>
                </div>
                <div className="flex items-center justify-between gap-8 md:flex-col md:items-end md:gap-4">
                  <span className="font-display text-2xl text-espresso">
                    {service.from === "—" ? "On request" : `from $${service.from}`}
                  </span>
                  <a
                    href={SITE.fresha}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 border border-espresso px-6 py-2.5 label text-[0.55rem] font-medium text-espresso transition-colors hover:bg-espresso hover:text-beige"
                  >
                    Book
                    <TbArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
