import { useMemo, useState } from "react";
import { Link } from "../lib/router";
import {
  IMG,
  categories,
  concerns,
  formatPrice,
  getProduct,
  products,
} from "../lib/data";
import {
  ActionLink,
  Container,
  Eyebrow,
  ProductCard,
  Reveal,
} from "../components/ui";
import { IconArrow, IconChevron } from "../components/icons";
import Newsletter from "../components/Newsletter";

type SortKey = "featured" | "price-asc" | "price-desc";

export default function Shop() {
  const [category, setCategory] = useState("All");
  const [concern, setConcern] = useState("All concerns");
  const [sort, setSort] = useState<SortKey>("featured");

  const visible = useMemo(() => {
    const list = products.filter(
      (product) =>
        (category === "All" || product.category === category) &&
        (concern === "All concerns" || product.concern === concern)
    );
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, concern, sort]);

  const ritual = getProduct("the-discovery-ritual");

  return (
    <>
      <div className="border-b border-line bg-paper">
        <Container>
          <nav aria-label="Breadcrumb" className="py-4">
            <ol className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-muted">
              <li>
                <Link to="/" className="hover:text-olive">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-olive">Shop</li>
            </ol>
          </nav>
        </Container>
      </div>

      <section className="bg-paper pb-12 pt-12 md:pb-16 md:pt-16">
        <Container>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="animate-fade-rise lg:col-span-7">
              <Eyebrow rule>The Collection</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.7rem,5.6vw,4.6rem)] leading-[1.01] text-ink">
                Considered essentials
                <br />
                <span className="italic text-gold">for Mediterranean skin.</span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="max-w-sm text-[13.5px] leading-[1.8] text-muted">
                Eight formulas. Each one earned its place. Everything is made in small batches
                in Miami, from oil pressed in Italy.
              </p>
              <div className="mt-6 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-muted">
                <span>8 products</span>
                <span className="h-px w-6 bg-line" />
                <span>Free shipping over $95</span>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-12 lg:items-end">
            <div className="relative aspect-[16/9] overflow-hidden bg-sand lg:col-span-8">
              <img
                src={IMG.marbleToiletries}
                alt="The X'Olio collection arranged on marble"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="font-serif text-[24px] leading-[1.35] text-ink md:text-[27px]">
                &ldquo;A shelf you can understand at a glance.&rdquo;
              </p>
              <p className="mt-4 max-w-xs text-[12.5px] leading-relaxed text-muted">
                Begin with one formula, or with the complete ritual. Both are equally valid
                places to start.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Filter bar */}
      <div className="sticky top-[68px] z-30 border-y border-line bg-paper/95 backdrop-blur-md md:top-[82px]">
        <Container>
          <div className="flex flex-col gap-2 py-3 lg:flex-row lg:items-center lg:justify-between">
            <span className="eyebrow hidden pb-1 text-muted/70 lg:hidden">
              Refine the collection
            </span>
            <div className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`shrink-0 border-b px-3 py-2 text-[9.5px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    category === item
                      ? "border-olive text-olive"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {item}
                </button>
              ))}
              <span className="mx-2 hidden h-4 w-px shrink-0 bg-line sm:block" />
              <div className="relative flex shrink-0 items-center gap-2 px-3">
                <label htmlFor="concern" className="eyebrow hidden shrink-0 text-muted/80 sm:inline">
                  Concern
                </label>
                <select
                  id="concern"
                  value={concern}
                  onChange={(event) => setConcern(event.target.value)}
                  className="appearance-none bg-transparent pr-6 text-[9.5px] uppercase tracking-[0.18em] text-olive"
                >
                  {concerns.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <IconChevron className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-muted" />
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-5 border-t border-line px-1 pt-2 lg:border-t-0 lg:pt-0">
              <span className="text-[9px] uppercase tracking-[0.18em] text-muted">
                {visible.length} {visible.length === 1 ? "product" : "products"}
              </span>
              <div className="relative flex items-center gap-2">
                <select
                  aria-label="Sort products"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortKey)}
                  className="appearance-none bg-transparent pr-6 text-[9px] uppercase tracking-[0.18em] text-olive"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price, low to high</option>
                  <option value="price-desc">Price, high to low</option>
                </select>
                <IconChevron className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-muted" />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Grid */}
      <section className="bg-paper py-12 md:py-16">
        <Container>
          {visible.length === 0 ? (
            <div className="border border-line px-8 py-20 text-center">
              <p className="font-serif text-[28px] text-ink">Nothing here just yet.</p>
              <p className="mx-auto mt-3 max-w-sm text-[13px] text-muted">
                We may not have a formula for that combination. Try a different concern.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setConcern("All concerns");
                }}
                className="mt-7 border border-olive px-7 py-3 text-[9.5px] uppercase tracking-[0.2em] text-olive transition-colors hover:bg-olive hover:text-ivory"
              >
                View everything
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-16">
              {visible.map((product, index) => (
                <Reveal key={product.slug} delay={(index % 4) * 60}>
                  <ProductCard product={product} showAdd priority={index < 4} />
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Ritual upsell */}
      {ritual && (
        <section className="bg-ivory py-16 md:py-20">
          <Container>
            <div className="grid overflow-hidden lg:grid-cols-2">
              <div className="relative min-h-[320px] bg-sand lg:min-h-[460px]">
                <img
                  src={ritual.image}
                  alt={ritual.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center bg-olive px-6 py-12 text-ivory sm:px-12 lg:px-16 lg:py-16">
                <Eyebrow light rule>The introduction</Eyebrow>
                <h2 className="mt-5 text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.08] text-ivory">
                  Begin with
                  <br />
                  <span className="italic text-gold-soft">the complete ritual.</span>
                </h2>
                <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-ivory/65">
                  Four essentials in travel size, wrapped in linen. The considered way to
                  discover what your skin has been missing.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <ActionLink to={`/product/${ritual.slug}`} variant="light">
                    Discover the set
                  </ActionLink>
                  <span className="text-[11px] tracking-wide text-ivory/60">
                    {formatPrice(ritual.price)} &middot; {ritual.size}
                  </span>
                </div>
                <Link
                  to="/product/the-radiance-elixir"
                  className="group mt-8 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-ivory/60 hover:text-ivory"
                >
                  Or begin with the elixir
                  <IconArrow className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      )}

      <Newsletter />
    </>
  );
}
