import type { Metadata } from "next";
import { GALLERY } from "@/lib/images";
import Media from "@/components/Media";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Portfolio — Emalee Casserly Beauty Studio",
  description: "A close-crop editorial portfolio of brow work by Emalee Casserly in Brampton.",
};

export default function GalleryPage() {
  return (
    <>
      <header className="px-6 pt-36 pb-12 lg:px-10 lg:pt-44">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="label text-[0.62rem] font-medium text-taupe">Portfolio</p>
            <h1 className="mt-6 max-w-3xl font-display text-6xl leading-[1.02] text-espresso">
              The work, up close.
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-soft">
              Placeholder imagery for now — Emalee&apos;s own editorial portfolio will live here soon.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="px-6 pb-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl auto-rows-[minmax(0,1fr)] grid-cols-2 gap-4 sm:grid-cols-3">
          {GALLERY.map((img, i) => (
            <Reveal key={img.src} delay={(i % 3) * 80} className={img.span ?? ""}>
              <figure className="group relative h-full min-h-64 overflow-hidden">
                <Media
                  item={img}
                  className="h-full w-full object-cover transition-transform duration-[1.1s] group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-beige/40 px-4 py-3 text-beige">
                  <span className="font-display italic">{img.label}</span>
                  <span className="label text-[0.55rem]">{img.index}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
