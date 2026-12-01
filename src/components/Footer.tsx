import { Link } from "../lib/router";
import { Container } from "./ui";
import { Wordmark } from "./Header";
import { IconArrow } from "./icons";

const columns = [
  {
    title: "The Collection",
    links: [
      { label: "All Products", to: "/shop" },
      { label: "The Radiance Elixir", to: "/product/the-radiance-elixir" },
      { label: "The Ritual Set", to: "/product/the-discovery-ritual" },
      { label: "The Journal", to: "/journal" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "Our Story", to: "/our-story" },
      { label: "Ingredients", to: "/ingredients" },
      { label: "Journal", to: "/journal" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-olive-deep text-ivory">
      <Container>
        <div className="grid gap-12 pb-14 pt-16 md:grid-cols-12 md:gap-8 md:pt-20">
          <div className="md:col-span-4 lg:col-span-5">
            <Link to="/" aria-label="X'Olio home">
              <Wordmark light />
            </Link>
            <p className="mt-7 max-w-[280px] font-serif text-[22px] leading-[1.35] text-ivory/85">
              First-press Mediterranean skincare, blended in the Florida sun.
            </p>
            <div className="mt-8 flex items-center gap-5 text-[9px] uppercase tracking-[0.2em] text-ivory/50">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="link-underline hover:text-ivory">
                Instagram
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="link-underline hover:text-ivory">
                Pinterest
              </a>
              <a href="https://www.xolio.us" className="link-underline hover:text-ivory">
                www.xolio.us
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="md:col-span-2 lg:col-span-2">
              <h3 className="eyebrow text-gold-soft">{column.title}</h3>
              <ul className="mt-6 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[12.5px] text-ivory/65 transition-colors duration-300 hover:text-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-4 lg:col-span-3">
            <h3 className="eyebrow text-gold-soft">Client Care</h3>
            <div className="mt-6 space-y-4 text-[12.5px] leading-relaxed text-ivory/65">
              <p>
                X&rsquo;Olio Studio
                <br />
                7450 NE 4th Court
                <br />
                Miami, Florida 33138
              </p>
              <p>
                <a href="mailto:care@xolio.us" className="link-underline hover:text-ivory">
                  care@xolio.us
                </a>
                <br />
                <a href="tel:+13055550148" className="hover:text-ivory">
                  +1 305 555 0148
                </a>
              </p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-ivory/40">
                Monday &ndash; Friday, 9&ndash;5 EST
              </p>
            </div>
            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-ivory/80 hover:text-ivory"
            >
              Write to us
              <IconArrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="border-t border-ivory/12 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-[10px] uppercase tracking-[0.16em] text-ivory/50">
              &copy; {new Date().getFullYear()} X&rsquo;Olio Skin, LLC. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[9px] uppercase tracking-[0.16em] text-ivory/50">
              <Link to="/contact" className="hover:text-ivory/80">Privacy</Link>
              <Link to="/contact" className="hover:text-ivory/80">Terms</Link>
              <Link to="/contact" className="hover:text-ivory/80">Shipping &amp; Returns</Link>
              <span className="hidden sm:inline">Made in Miami, Florida</span>
            </div>
          </div>
          <p className="mt-5 max-w-2xl text-[9.5px] leading-relaxed text-ivory/45">
            *Independent dermatological study, 32 participants over four weeks. Results reported
            after twice-daily use of The Radiance Elixir. This is a demonstration storefront;
            product details are illustrative.
          </p>
        </div>
      </Container>
    </footer>
  );
}
