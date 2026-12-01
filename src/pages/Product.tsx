import { useEffect, useState } from "react";
import { Link } from "../lib/router";
import { IMG, formatPrice, getProduct, products, type Product } from "../lib/data";
import {
  Accordion,
  AppButton,
  Container,
  Eyebrow,
  ProductCard,
  QuantityStepper,
} from "../components/ui";
import { IconArrow, IconBag, IconFlask, IconLeaf, IconSun } from "../components/icons";
import { useStore } from "../lib/store";

export default function ProductPage({ slug }: { slug: string }) {
  const product = getProduct(slug);
  const { addItem } = useStore();
  const [active, setActive] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActive(0);
    setQuantity(1);
  }, [slug]);

  if (!product) return null;

  const others = products
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  const detail = (item: Product) => (
    <dl className="space-y-2.5">
      {item.details.map((row) => (
        <div key={row.label} className="flex gap-6">
          <dt className="w-24 shrink-0 text-[10px] uppercase tracking-[0.15em] text-muted">
            {row.label}
          </dt>
          <dd className="text-[12.5px] text-ink/75">{row.value}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <>
      <div className="border-b border-line bg-paper">
        <Container>
          <nav aria-label="Breadcrumb" className="py-4">
            <ol className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-muted">
              <li><Link to="/" className="hover:text-olive">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/shop" className="hover:text-olive">Shop</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-olive">{product.name}</li>
            </ol>
          </nav>
        </Container>
      </div>

      <section className="bg-paper py-8 md:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Gallery */}
            <div className="lg:col-span-7">
              <div className="flex flex-col-reverse gap-4 sm:flex-row">
                <div className="no-scrollbar flex gap-3 overflow-x-auto sm:w-[78px] sm:shrink-0 sm:flex-col">
                  {product.gallery.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`View image ${index + 1} of ${product.name}`}
                      className={`relative aspect-[4/5] w-[68px] shrink-0 overflow-hidden border bg-sand transition-colors duration-300 sm:w-full ${
                        active === index ? "border-olive" : "border-transparent hover:border-stone"
                      }`}
                    >
                      <img src={image} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>

                <div className="relative flex-1">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-sand">
                    <img
                      key={product.gallery[active]}
                      src={product.gallery[active]}
                      alt={`${product.name} — view ${active + 1}`}
                      className="animate-soft-fade h-full w-full object-cover"
                      fetchPriority="high"
                    />
                  </div>
                  <span className="absolute left-4 top-4 bg-paper/90 px-3 py-2 text-[8px] uppercase tracking-[0.22em] text-olive">
                    {product.number} &middot; {product.size}
                  </span>
                  <span className="absolute bottom-4 right-4 text-[8px] uppercase tracking-[0.2em] text-ivory/90 mix-blend-difference">
                    Made in Miami
                  </span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <div className="flex items-center gap-3">
                  <Eyebrow>{product.category === "Sets" ? "The Sets" : `${product.category} Ritual`}</Eyebrow>
                  <span className="h-px w-6 bg-line" />
                  <span className="text-[9px] uppercase tracking-[0.2em] text-muted">
                    {product.number}
                  </span>
                </div>
                <h1 className="mt-4 text-[clamp(2.2rem,4vw,3.1rem)] leading-[1.04] text-ink">
                  {product.name}
                </h1>
                <p className="mt-4 font-serif text-[20px] leading-snug text-gold">
                  {product.tagline}
                </p>

                <div className="mt-5 flex items-baseline gap-4">
                  <span className="font-serif text-[25px] text-ink">{formatPrice(product.price)}</span>
                  <span className="h-3 w-px bg-line" />
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    {product.size}
                  </span>
                </div>

                <p className="mt-6 max-w-[420px] text-[13.5px] leading-[1.85] text-muted">
                  {product.description}
                </p>

                <div className="mt-7 border-y border-line py-5">
                  <p className="text-[8.5px] uppercase tracking-[0.22em] text-muted">Size</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="border border-olive bg-olive px-5 py-2.5 text-[9.5px] uppercase tracking-[0.16em] text-ivory">
                      {product.size}
                    </span>
                    <span className="border border-line px-5 py-2.5 text-[9.5px] uppercase tracking-[0.16em] text-muted/60">
                      Travel &mdash; 15 ml
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-stretch gap-3">
                  <QuantityStepper value={quantity} onChange={setQuantity} />
                  <AppButton
                    full
                    onClick={() => addItem(product.slug, quantity)}
                    className="flex-1"
                  >
                    Add to Bag
                  </AppButton>
                </div>
                <p className="mt-3 text-[10.5px] text-muted">
                  Complimentary shipping on U.S. orders over $95. Ships within two business days.
                </p>

                <div className="mt-5 grid gap-2.5 border-t border-line pt-5">
                  {[
                    ["Dermatologist tested", "Independent four-week study"],
                    ["100% botanical origin", "No silicones, no synthetic fragrance"],
                    ["Hand-filled in Miami", "Batches of eight hundred"],
                  ].map(([title, line]) => (
                    <div key={title} className="flex items-center justify-between gap-4">
                      <span className="text-[11px] text-ink/75">{title}</span>
                      <span className="text-[10px] text-muted">{line}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Accordion
                    defaultOpen={0}
                    items={[
                      {
                        title: "Benefits",
                        content: (
                          <ul className="space-y-2">
                            {product.benefits.map((benefit) => (
                              <li key={benefit} className="flex gap-3">
                                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        ),
                      },
                      {
                        title: "Key ingredients",
                        content: (
                          <div>
                            <ul className="space-y-1.5">
                              {product.ingredients.map((ingredient) => (
                                <li key={ingredient} className="flex gap-3">
                                  <span className="text-gold/70">/</span>
                                  {ingredient}
                                </li>
                              ))}
                            </ul>
                            <p className="mt-3 text-[11px] text-muted/80">
                              Full INCI list on the bottle. Patch test before first use.
                            </p>
                          </div>
                        ),
                      },
                      {
                        title: "How to use",
                        content: <p>{product.ritual}</p>,
                      },
                      {
                        title: "Details & shipping",
                        content: detail(product),
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Editorial formula band */}
      <section className="bg-ivory py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="relative lg:col-span-6">
              <div className="aspect-[5/4] overflow-hidden bg-sand">
                <img
                  src={IMG.goldBubbles}
                  alt="Golden oil texture, close up"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden w-40 border-[8px] border-ivory sm:block">
                <img src={IMG.oliveCup} alt="Olive oil and olives" loading="lazy" className="aspect-square w-full object-cover" />
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <Eyebrow rule>The formula</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.08] text-ink">
                Nothing to hide.
                <br />
                <span className="italic">Nothing to spare.</span>
              </h2>
              <p className="mt-5 text-[13.5px] leading-[1.85] text-muted">
                Each ingredient is chosen for a reason and listed in plain language. What is not
                needed does not go in — no filler, no fragrance to mask, no promises we cannot
                keep.
              </p>
              <div className="mt-7 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
                {[
                  { icon: IconLeaf, label: "Botanical" },
                  { icon: IconFlask, label: "Tested" },
                  { icon: IconSun, label: "Miami made" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <Icon className="h-6 w-6 text-gold" />
                    <span className="text-[9px] uppercase tracking-[0.18em] text-olive">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* You may also like */}
      <section className="bg-paper py-16 md:py-24">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <Eyebrow rule>Continue the ritual</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.08] text-ink">
                You may also like
              </h2>
            </div>
            <Link
              to="/shop"
              className="group hidden items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-olive sm:inline-flex"
            >
              All products
              <IconArrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-7">
            {others.map((item, index) => (
              <ProductCard key={item.slug} product={item} showAdd priority={index === 0} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-paper py-8">
        <Container>
          <div className="flex items-center justify-center gap-3 text-[9px] uppercase tracking-[0.2em] text-muted">
            <IconBag className="h-4 w-4 text-gold" strokeWidth={1} />
            Complimentary samples with every order
          </div>
        </Container>
      </section>
    </>
  );
}
