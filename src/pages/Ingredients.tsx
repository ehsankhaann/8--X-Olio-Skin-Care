import { Link } from "../lib/router";
import { IMG, ingredients } from "../lib/data";
import { ActionLink, Container, Eyebrow, Reveal } from "../components/ui";
import { IconLeaf } from "../components/icons";
import Newsletter from "../components/Newsletter";

const excluded = [
  "Silicones",
  "Synthetic fragrance",
  "Mineral oil",
  "Parabens",
  "PEGs",
  "Synthetic dyes",
];

const kept = [
  "First-press olive derivatives",
  "Cold-pressed botanical oils",
  "Sicilian citrus extracts",
  "Olive leaf polyphenols",
  "Naturally derived vitamin E",
  "Spring water & minerals",
];

const studies = [
  { value: "92%", label: "reported softer, more supple skin after four weeks" },
  { value: "89%", label: "saw a more even-looking tone and fewer visible shadows" },
  { value: "97%", label: "would recommend the ritual to a friend" },
];

export default function IngredientsPage() {
  return (
    <>
      <section className="bg-paper pb-14 pt-12 md:pb-20 md:pt-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-muted">
              <li><Link to="/" className="hover:text-olive">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-olive">Ingredients</li>
            </ol>
          </nav>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="animate-fade-rise lg:col-span-7">
              <Eyebrow rule>From the grove</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.7rem,5.6vw,4.6rem)] leading-[1.01] text-ink">
                Grown in Italy.
                <br />
                <span className="italic text-gold">Chosen with restraint.</span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="max-w-sm text-[13.5px] leading-[1.85] text-muted">
                We work with three family groves, each chosen for a single thing it does
                exceptionally well. Every harvest is traceable to the tree.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <IconLeaf className="h-5 w-5 text-gold" />
                <span className="text-[9px] uppercase tracking-[0.18em] text-olive">
                  100% botanical origin
                </span>
              </div>
            </div>
          </div>

          <div className="relative mt-12 aspect-[16/9] overflow-hidden bg-sand md:mt-16 md:aspect-[21/8]">
            <img
              src={IMG.branchShadow}
              alt="Olive branches casting shadows on a sunlit stone wall"
              className="h-full w-full object-cover"
            />
            <p className="absolute bottom-4 left-4 text-[8px] uppercase tracking-[0.22em] text-ink/60 md:bottom-5 md:left-6">
              Puglia, Italia &mdash; late afternoon
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-paper pb-16 md:pb-24">
        <Container>
          <div className="space-y-16 md:space-y-24">
            {ingredients.map((ingredient, index) => (
              <Reveal
                key={ingredient.number}
                className={`grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-16 ${
                  index % 2 === 1 ? "" : ""
                }`}
              >
                <div
                  className={`lg:col-span-5 ${
                    index % 2 === 1 ? "lg:order-2 lg:col-start-8" : ""
                  }`}
                >
                  <div className="aspect-[4/5] overflow-hidden bg-sand">
                    <img
                      src={ingredient.image}
                      alt={ingredient.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div
                  className={`flex flex-col justify-center lg:col-span-6 ${
                    index % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-[46px] leading-none text-beige">
                      {ingredient.number}
                    </span>
                    <span className="h-px flex-1 bg-line" />
                    <span className="text-[9px] uppercase tracking-[0.22em] text-gold">
                      {ingredient.origin}
                    </span>
                  </div>
                  <h2 className="mt-5 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.06] text-ink">
                    {ingredient.name}
                  </h2>
                  <p className="mt-4 font-serif text-[21px] italic leading-snug text-gold">
                    {ingredient.line}
                  </p>
                  <p className="mt-5 max-w-md text-[13.5px] leading-[1.85] text-muted">
                    {ingredient.body}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5">
                    <span className="text-[8.5px] uppercase tracking-[0.2em] text-muted">
                      Found in
                    </span>
                    <Link
                      to="/product/the-radiance-elixir"
                      className="link-underline text-[10px] uppercase tracking-[0.16em] text-olive"
                    >
                      The Radiance Elixir
                    </Link>
                    <span className="h-px w-3 bg-line" />
                    <Link
                      to="/product/the-renewal-serum"
                      className="link-underline text-[10px] uppercase tracking-[0.16em] text-olive"
                    >
                      The Renewal Serum
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Excluded / kept */}
      <section className="bg-olive-deep py-20 text-ivory md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Eyebrow light rule>The standard</Eyebrow>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] text-ivory">
                What we leave out
                <br />
                <span className="italic text-gold-soft">matters as much.</span>
              </h2>
              <p className="mt-6 max-w-sm text-[13px] leading-[1.85] text-ivory/60">
                Our formulas are built by subtraction. If an ingredient only improves how a
                product feels for the first ten seconds, it does not belong here.
              </p>
              <ActionLink to="/shop" variant="outlineLight" className="mt-8">
                Shop the formulas
              </ActionLink>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              <div>
                <p className="border-b border-ivory/20 pb-3 text-[9px] uppercase tracking-[0.22em] text-ivory/45">
                  Never included
                </p>
                <ul className="mt-5 space-y-3">
                  {excluded.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[12.5px] text-ivory/55">
                      <span className="text-ivory/25">&mdash;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="border-b border-ivory/20 pb-3 text-[9px] uppercase tracking-[0.22em] text-gold-soft">
                  Always included
                </p>
                <ul className="mt-5 space-y-3">
                  {kept.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[12.5px] text-ivory/80">
                      <span className="text-gold-soft">/</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Study */}
      <section className="bg-sand py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow rule>Under clinical eyes</Eyebrow>
              <h2 className="mt-4 max-w-xl text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.1] text-ink">
                Thirty-two people. Four weeks. <span className="italic">No filter.</span>
              </h2>
            </div>
            <p className="max-w-[240px] text-[11px] leading-relaxed text-muted">
              Independent dermatological study of The Radiance Elixir, twice daily. Self-reported
              results.
            </p>
          </div>
          <div className="mt-10 grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-3 md:gap-12">
            {studies.map((study) => (
              <div key={study.value}>
                <p className="font-serif text-[clamp(3rem,6vw,4.4rem)] leading-none text-olive">
                  {study.value}
                </p>
                <p className="mt-4 max-w-[240px] text-[12px] leading-relaxed text-muted">
                  {study.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
