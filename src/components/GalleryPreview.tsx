import Link from "next/link";
import { GALLERY } from "@/lib/images";
import Media from "./Media";
import Reveal from "./Reveal";

export default function GalleryPreview() {
  const preview = GALLERY.slice(0, 3);

  return (
    <section className="px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-[0.62rem] font-medium text-taupe">Portfolio</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-espresso sm:text-5xl">
              The work, up close.
            </h2>
          </div>
          <Link href="/gallery" className="fine-underline label text-[0.6rem] font-medium text-espresso">
            Full Portfolio
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {preview.map((img, i) => (
            <Reveal key={img.src} delay={i * 80}>
              <figure className="group relative aspect-[4/5] overflow-hidden">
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
      </div>
    </section>
  );
}
