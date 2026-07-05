import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";
import { SERVICES } from "@/lib/site";
import Reveal from "./Reveal";

export default function ServicesPreview() {
  return (
    <section className="bg-beige-deep px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="label text-[0.62rem] font-medium text-taupe">Services</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-espresso sm:text-5xl">
              A precise, edited menu.
            </h2>
          </div>
          <Link href="/services" className="fine-underline label text-[0.6rem] font-medium text-espresso">
            All Services
          </Link>
        </Reveal>

        <div className="mt-14 border-t hairline">
          {SERVICES.map((service, i) => (
            <Reveal key={service.name} delay={i * 60} as="article">
              <div className="grid gap-4 border-b hairline py-8 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-10">
                <span className="font-display text-lg italic text-taupe">{service.index}</span>
                <div>
                  <h3 className="font-display text-2xl text-espresso">{service.name}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">{service.blurb}</p>
                </div>
                <span className="font-display text-xl text-espresso">
                  {service.from === "—" ? "On request" : `from $${service.from}`}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <Link href="/services" className="group mt-10 inline-flex items-center gap-2 label text-[0.6rem] font-medium text-espresso">
            Full service list
            <TbArrowUpRight className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
