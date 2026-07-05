import Link from "next/link";
import { TbBrandInstagram } from "react-icons/tb";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t hairline bg-beige-deep px-6 py-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl tracking-tight text-espresso">Emalee Casserly</p>
          <p className="mt-2 label text-[0.55rem] font-medium text-taupe">Beauty Studio · {SITE.tagline}</p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-soft">
            An editorial approach to brows — line, symmetry, detail. Shaping,
            lamination and refined beauty services in Brampton.
          </p>
        </div>

        <div>
          <p className="label text-[0.55rem] font-medium text-taupe">Studio</p>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-ink-soft transition-colors hover:text-espresso">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label text-[0.55rem] font-medium text-taupe">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-ink-soft">
            <li>{SITE.address}</li>
            <li>
              <a href={SITE.fresha} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-espresso">
                Book on Fresha
              </a>
            </li>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-espresso">
                <TbBrandInstagram /> {SITE.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-4 border-t hairline pt-8 text-xs text-ink-soft sm:flex-row">
        <p>© {new Date().getFullYear()} {SITE.studio}. All rights reserved.</p>
        <p className="label text-[0.55rem]">{SITE.location} · By appointment</p>
      </div>
    </footer>
  );
}
