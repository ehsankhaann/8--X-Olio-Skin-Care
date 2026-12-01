import { Link } from "../lib/router";
import { IMG, featuredSlugs, getProduct, ingredients, promises, testimonials } from "../lib/data";
import {
  ActionLink,
  Container,
  Eyebrow,
  ProductCard,
  Reveal,
  SectionHeading,
} from "../components/ui";
import { IconArrow, IconBranch, IconFlask, IconSun } from "../components/icons";
import Newsletter from "../components/Newsletter";

const promiseIcons = {
  branch: IconBranch,
  flask: IconFlask,
  sun: IconSun,
};

export default function Home() {
  const featured = featuredSlugs.map((slug) => getProduct(slug)).filter(Boolean);
  const hero = getProduct("the-radiance-elixir");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div className="mx-auto grid w-full max-w-[1680px] lg:min-h-[calc(100svh-117px)] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="relative z-10 flex flex-col justify-center px-5 pb-10 pt-14 sm:px-8 lg:px-12 lg:pb-20 lg:pt-24 xl:px-20">
            <div className="animate-fade-rise max-w-[540px]">
              <Eyebrow rule>Italian heritage &middot; Miami made</Eyebrow>
              <h1 className="mt-7 text-[clamp(3.5rem,7vw,6.4rem)] font-light leading-[0.92] tracking-[-0.02em] text-ink">
                The Italian
                <br />
                <span className="italic text-gold">Glowing</span>
                <br />
                Elixir
              </h1>
              <p className="mt-8 max-w-[360px] text-[14px] leading-[1.8] text-ink/65">
                First-press olive squalane and Sicilian blood orange. A quiet ritual for skin
                that looks lit from within.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                <ActionLink to="/shop">Shop the Collection</ActionLink>
              </div>
            </div>

            <div className="mt-12 grid max-w-[470px] grid-cols-3 gap-4 border-t border-line pt-6 lg:mt-16">
              {[
                ["100%", "Botanical origin"],
                ["4 wks", "Clinically tested"],
                ["Miami", "Hand-filled"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-serif text-[21px] leading-none text-olive">{value}</p>
                  <p className="mt-2 text-[8.5px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[64vh] lg:min-h-full">
            <img
              src={IMG.amberMarble}
              alt="X'Olio Radiance Elixir on marble with olive branches"
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-olive-deep/25 via-transparent to-transparent" />

            <div className="absolute bottom-5 right-5 left-5 sm:bottom-9 sm:left-auto sm:right-9 sm:w-[330px]">
              <Link
                to="/product/the-radiance-elixir"
                className="group flex w-full items-center gap-4 bg-paper/95 p-4 pr-6 backdrop-blur-sm transition-colors duration-500 hover:bg-paper"
              >
                <div className="h-[70px] w-[56px] shrink-0 overflow-hidden bg-sand">
                  <img src={IMG.amberFlatlay} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[8px] uppercase tracking-[0.24em] text-gold">
                    The signature &middot; N&deg;01
                  </p>
                  <p className="mt-1 font-serif text-[18px] leading-tight text-ink">
                    {hero?.name}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted">
                    30 ml &nbsp;&middot;&nbsp; $148
                  </p>
                </div>
                <IconArrow className="h-4 w-4 shrink-0 text-olive transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>

            <p className="absolute right-6 top-8 hidden text-[8.5px] uppercase tracking-[0.3em] text-olive/55 [writing-mode:vertical-rl] lg:block">
              Cold-pressed &middot; Hand-filled &middot; Miami, FL
            </p>
          </div>
        </div>
      </section>

      {/* Brand promise */}
      <section className="border-y border-line bg-paper">
        <Container>
          <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {promises.map((promise) => {
              const Icon = promiseIcons[promise.icon];
              return (
                <div
                  key={promise.title}
                  className="flex items-start gap-5 py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
                >
                  <Icon className="mt-0.5 h-7 w-7 shrink-0 text-gold" />
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.22em] text-olive">
                      {promise.title}
                    </h3>
                    <p className="mt-2 max-w-[240px] text-[12px] leading-relaxed text-muted">
                      {promise.line}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Featured products */}
      <section className="bg-paper py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="The Collection"
            title={
              <>
                Four essentials.
                <br />
                <span className="italic text-gold">Nothing superfluous.</span>
              </>
            }
            link="View all eight"
            linkTo="/shop"
            className="mb-12 md:mb-16"
          />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
            {featured.map((product, index) =>
              product ? (
                <Reveal key={product.slug} delay={index * 70}>
                  <ProductCard product={product} priority={index < 2} />
                </Reveal>
              ) : null
            )}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-line pt-7 sm:flex-row sm:items-center">
            <p className="max-w-md text-[12px] leading-relaxed text-muted">
              Each harvest is traceable to the grove. Each bottle is filled by hand, in batches of
              no more than eight hundred.
            </p>
            <Link
              to="/ingredients"
              className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-olive"
            >
              Our ingredients
              <IconArrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Our story */}
      <section className="overflow-hidden bg-ivory py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="relative">
                <div className="aspect-[4/5] w-full overflow-hidden bg-sand">
                  <img
                    src={IMG.handsDropper}
                    alt="Hands holding the X'Olio dropper in warm light"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-10 -left-6 hidden w-[40%] border-[10px] border-ivory lg:block">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={IMG.olivePour}
                      alt="Cold-pressed olive oil being poured"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[8.5px] uppercase tracking-[0.24em] text-muted">
                Liguria, Italia &mdash; the first pressing
              </p>
            </Reveal>

            <div className="lg:col-span-5 lg:col-start-8">
              <Eyebrow rule>Our story &middot; Est. 2018</Eyebrow>
              <h2 className="mt-5 text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.04] text-ink">
                Rooted in Liguria.
                <br />
                <span className="italic">Bottled in Miami.</span>
              </h2>
              <div className="mt-7 space-y-4 text-[13.5px] leading-[1.85] text-muted">
                <p>
                  In 2016, Elena Rossi began pressing her grandmother&rsquo;s olive oil with
                  Sicilian citrus in a Miami kitchen. What began as a family remedy became a
                  conviction: the Mediterranean has already given skin everything it needs.
                </p>
                <p>
                  Today, every formula is still blended and hand-filled in our Miami studio, in
                  small batches that never leave the family.
                </p>
              </div>
              <p className="mt-8 font-serif text-[22px] italic text-olive">Elena Rossi</p>
              <p className="mt-1 text-[8.5px] uppercase tracking-[0.22em] text-muted">
                Founder &amp; Formulator
              </p>
              <ActionLink to="/our-story" variant="outline" className="mt-8">
                Read our story
              </ActionLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Ingredients */}
      <section className="bg-olive-deep py-20 text-ivory md:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <Reveal>
              <Eyebrow rule light>
                From the grove
              </Eyebrow>
              <h2 className="mt-5 text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.04] text-ivory">
                Three ingredients.
                <br />
                <span className="italic text-gold-soft">One long tradition.</span>
              </h2>
              <p className="mt-6 max-w-[380px] text-[13.5px] leading-[1.85] text-ivory/60">
                We buy whole harvests from three family groves, then press, infuse and blend them
                with the restraint the ingredients deserve.
              </p>
              <div className="mt-9 aspect-[16/10] w-full overflow-hidden">
                <img
                  src={IMG.branchShadow}
                  alt="Olive branch shadows on a sunlit wall"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <ActionLink to="/ingredients" variant="outlineLight" className="mt-9">
                Explore the ingredients
              </ActionLink>
            </Reveal>

            <div className="border-t border-ivory/15">
              {ingredients.map((ingredient) => (
                <Link
                  key={ingredient.number}
                  to="/ingredients"
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-ivory/15 py-6 md:grid-cols-[auto_auto_1fr_auto] md:gap-7 md:py-8"
                >
                  <span className="self-start pt-1 text-[9px] tracking-[0.2em] text-gold-soft">
                    {ingredient.number}
                  </span>
                  <div className="hidden h-[92px] w-[76px] overflow-hidden bg-olive-soft/40 md:block">
                    <img
                      src={ingredient.image}
                      alt={ingredient.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-[24px] leading-tight text-ivory">
                      {ingredient.name}
                    </p>
                    <p className="mt-1 text-[8.5px] uppercase tracking-[0.22em] text-ivory/40">
                      {ingredient.origin}
                    </p>
                    <p className="mt-2.5 max-w-[300px] text-[12.5px] leading-relaxed text-ivory/60">
                      {ingredient.line}
                    </p>
                  </div>
                  <IconArrow className="h-5 w-5 self-center text-ivory/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-ivory" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Editorial quote band */}
      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden md:min-h-[540px]">
        <img
          src={IMG.tuscany}
          alt="The Tuscan countryside at golden hour"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-olive-deep/55" />
        <Container className="relative z-10 py-20 text-center">
          <Eyebrow light className="justify-center">
            A note from Elena
          </Eyebrow>
          <blockquote className="mx-auto mt-6 max-w-3xl font-serif text-[clamp(1.9rem,4vw,3.4rem)] font-light leading-[1.2] text-ivory">
            &ldquo;Luminous skin is not a trend.
            <br />
            <span className="italic">It is a birthright.</span>&rdquo;
          </blockquote>
          <p className="mt-7 text-[8.5px] uppercase tracking-[0.26em] text-ivory/60">
            Elena Rossi, Founder
          </p>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="bg-paper py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <Reveal>
              <Eyebrow rule>Word of mouth</Eyebrow>
              <h2 className="mt-5 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.06] text-ink">
                Written to us,
                <br />
                <span className="italic text-gold">unedited.</span>
              </h2>
              <p className="mt-5 max-w-[280px] text-[12.5px] leading-relaxed text-muted">
                A few notes from the people who keep coming back. No incentives, no scripts.
              </p>
            </Reveal>
            <div className="grid gap-y-10 md:grid-cols-3 md:gap-x-10">
              {testimonials.map((testimonial, index) => (
                <figure
                  key={testimonial.name}
                  className="border-t border-line pt-6 md:border-l md:border-t-0 md:pl-7 md:pt-0 md:first:border-l-0 md:first:pl-0"
                >
                  <span className="font-serif text-[38px] leading-none text-gold/60">&ldquo;</span>
                  <blockquote className="mt-2 font-serif text-[18px] leading-[1.5] text-ink/85">
                    {testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-6 text-[8.5px] uppercase tracking-[0.22em] text-muted">
                    {testimonial.name} &nbsp;&mdash;&nbsp; {testimonial.city}
                  </figcaption>
                  <span className="mt-4 block text-[8px] uppercase tracking-[0.2em] text-muted/50">
                    Verified client &middot; No. {String(index + 1).padStart(2, "0")}
                  </span>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Service strip */}
      <section className="border-t border-line bg-paper">
        <Container>
          <div className="grid divide-y divide-line py-2 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              ["Complimentary Shipping", "On U.S. orders over $95"],
              ["Samples With Every Order", "Two to try, chosen by us"],
              ["Thirty-Day Returns", "Kept simple, always"],
            ].map(([title, line]) => (
              <div key={title} className="px-0 py-7 md:px-8 md:first:pl-0 md:last:pr-0">
                <p className="text-[9px] uppercase tracking-[0.22em] text-olive">{title}</p>
                <p className="mt-2 text-[12px] text-muted">{line}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
