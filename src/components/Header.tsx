import { useEffect, useState } from "react";
import { Link, useRouter } from "../lib/router";
import { useStore } from "../lib/store";
import { Container } from "./ui";
import { IconBag, IconClose, IconMenu } from "./icons";

const nav = [
  { label: "Shop", to: "/shop" },
  { label: "Our Story", to: "/our-story" },
  { label: "Ingredients", to: "/ingredients" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
];

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex flex-col items-start leading-none">
      <span
        className={`font-serif text-[26px] leading-none tracking-[0.04em] sm:text-[30px] ${
          light ? "text-ivory" : "text-ink"
        }`}
      >
        X&rsquo;Olio
      </span>
      <span
        className={`mt-1.5 text-[7px] uppercase tracking-[0.36em] ${
          light ? "text-ivory/50" : "text-muted/80"
        }`}
      >
        Milano &middot; Miami
      </span>
    </span>
  );
}

export default function Header() {
  const { path } = useRouter();
  const { count, openCart } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (to: string) =>
    to === "/shop" ? path.startsWith("/shop") || path.startsWith("/product") : path === to;

  return (
    <>
      <div className="bg-olive-deep text-ivory">
        <Container>
          <div className="flex h-9 items-center justify-center gap-3 text-center text-[8.5px] uppercase tracking-[0.2em] text-ivory/75 sm:text-[9px] sm:tracking-[0.24em]">
            <span className="hidden sm:inline">Complimentary U.S. shipping over $95</span>
            <span className="hidden h-px w-4 bg-ivory/25 sm:inline" />
            <span>Blended &amp; hand-filled in Miami</span>
          </div>
        </Container>
      </div>

      <header
        className={`sticky top-0 z-40 border-b transition-all duration-500 ${
          scrolled
            ? "border-line/80 bg-paper/95 backdrop-blur-md"
            : "border-line/50 bg-paper"
        }`}
      >
        <Container>
          <div className="grid h-[68px] grid-cols-[1fr_auto] items-center gap-4 md:h-[82px] md:grid-cols-[1fr_auto_1fr]">
            <Link to="/" aria-label="X'Olio home" className="justify-self-start">
              <Wordmark />
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`link-underline text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive(item.to) ? "text-olive" : "text-ink/70 hover:text-olive"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-5">
              <button
                type="button"
                onClick={openCart}
                className="group flex items-center gap-2.5 text-ink/80 transition-colors hover:text-olive"
                aria-label={`Open bag, ${count} items`}
              >
                <IconBag className="h-[21px] w-[21px]" />
                <span className="hidden text-[10px] uppercase tracking-[0.18em] sm:inline">
                  Bag ({count})
                </span>
                <span className="text-[10px] tabular-nums sm:hidden">({count})</span>
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="text-ink/80 transition-colors hover:text-olive md:hidden"
                aria-label="Open menu"
              >
                <IconMenu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-50 bg-paper transition-opacity duration-500 md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-full flex-col">
          <div className="border-b border-line/70">
            <div className="flex h-[82px] items-center justify-between px-5 sm:px-8">
              <Link to="/" onClick={() => setMenuOpen(false)}>
                <Wordmark />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-ink/70"
              >
                <IconClose className="h-6 w-6" />
              </button>
            </div>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-10 sm:px-8">
            <ul className="space-y-1">
              {nav.map((item, index) => (
                <li key={item.to} className="border-b border-line/60">
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between py-5"
                  >
                    <span className="font-serif text-[32px] leading-none text-ink">{item.label}</span>
                    <span className="text-[9px] tracking-[0.2em] text-gold">
                      0{index + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-line/70 px-5 py-7 sm:px-8">
            <p className="eyebrow text-gold">Client care</p>
            <a href="mailto:hello@xolio.us" className="mt-3 block font-serif text-xl text-ink">
              hello@xolio.us
            </a>
            <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted">
              Miami, Florida
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
