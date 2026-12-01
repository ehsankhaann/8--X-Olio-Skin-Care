import { IMG, timeline, values } from "../lib/data";
import { ActionLink, Container, Eyebrow, Reveal, SectionHeading } from "../components/ui";
import Newsletter from "../components/Newsletter";

export default function Story() {
  return (
    <>
      <section className="relative flex min-h-[66vh] items-end overflow-hidden md:min-h-[76vh]">
        <img
          src={IMG.tuscanHouse}
          alt="A rustic house among olive trees in the Tuscan countryside at sunset"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-olive-deep/80 via-olive-deep/35 to-olive-deep/10" />
        <Container className="relative z-10 pb-12 pt-32 md:pb-16 md:pt-48">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="max-w-2xl animate-fade-rise lg:col-span-8">
              <Eyebrow light rule>Our story</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.6rem,6vw,4.9rem)] font-light leading-[1.0] text-ivory">
                Born of olive groves.
                <br />
                <span className="italic text-sand">Raised by the sea.</span>
              </h1>
            </div>
            <div className="max-w-xs lg:col-span-3 lg:col-start-10 lg:pb-2">
              <p className="text-[12.5px] leading-[1.8] text-ivory/70">
                One family, two countries, and a single conviction: that the Mediterranean has
                already given skin everything it needs.
              </p>
            </div>
          </div>
        </Container>
        <p className="absolute bottom-6 right-5 hidden text-[8px] uppercase tracking-[0.24em] text-ivory/50 md:right-14 md:block">
          The Rossi grove &middot; Liguria, Italia
        </p>
      </section>

      {/* Statement */}
      <section className="bg-paper py-20 md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <Eyebrow rule>Since 2018 &middot; Miami, Florida</Eyebrow>
              <p className="mt-6 font-serif text-[clamp(1.8rem,3.2vw,2.7rem)] font-light leading-[1.32] text-ink">
                X&rsquo;Olio began in a small Miami kitchen, with a bottle of oil carried back
                from Liguria and a suspicion that skincare had become far too complicated.
              </p>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
              <div className="space-y-4 text-[13px] leading-[1.85] text-muted">
                <p>
                  Our founder, Elena Rossi, grew up between two kitchens: her grandmother&rsquo;s
                  in Liguria, where olive oil was used for everything, and her mother&rsquo;s in
                  Miami, where the sun asked for something lighter.
                </p>
                <p>
                  The first batch was twelve bottles. The second, forty. We have grown slowly on
                  purpose, and we still make every formula in the same studio, by hand.
                </p>
              </div>
              <div className="mt-8 border-t border-line pt-5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-muted">The house today</p>
                <p className="mt-2 font-serif text-[20px] text-olive">
                  Three groves. Eight formulas. One studio.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Founder */}
      <section className="bg-ivory py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative lg:col-span-6">
              <div className="aspect-[4/5] overflow-hidden bg-sand">
                <img
                  src={IMG.womanSun}
                  alt="Elena Rossi, founder of X'Olio, in natural sunlight"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -right-3 bottom-6 hidden max-w-[210px] bg-paper p-5 lg:block">
                <p className="font-serif text-[19px] italic leading-snug text-olive">
                  &ldquo;Use less. Notice more.&rdquo;
                </p>
                <p className="mt-3 text-[8px] uppercase tracking-[0.2em] text-muted">
                  Elena Rossi
                </p>
              </div>
            </Reveal>
            <div className="lg:col-span-5 lg:col-start-8">
              <Eyebrow rule>The founder</Eyebrow>
              <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.06] text-ink">
                A family recipe,
                <br />
                <span className="italic">properly made.</span>
              </h2>
              <div className="mt-7 space-y-4 text-[13.5px] leading-[1.85] text-muted">
                <p>
                  Elena trained as a formulator in Milan before moving to Miami in 2014. She spent
                  two years working with cosmetic chemists to translate her grandmother&rsquo;s
                  instinct into formulas that hold up under a Florida sun.
                </p>
                <p>
                  The brief was simple: nothing that does not serve the skin. No fragrance to hide
                  a weak formula, no filler to make a texture feel more expensive than it is.
                </p>
                <p>
                  She still signs off every batch, in pencil, on the studio wall.
                </p>
              </div>
              <p className="mt-8 font-serif text-[24px] italic text-olive">Elena Rossi</p>
              <p className="mt-1 text-[8.5px] uppercase tracking-[0.22em] text-muted">
                Founder &amp; Formulator
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-olive-deep py-20 text-ivory md:py-28">
        <Container>
          <SectionHeading
            light
            eyebrow="Our philosophy"
            title={
              <>
                Quiet by design.
                <br />
                <span className="italic text-gold-soft">Deliberate by habit.</span>
              </>
            }
            className="mb-14"
          />
          <div className="grid gap-10 border-t border-ivory/15 pt-10 md:grid-cols-3 md:gap-12">
            {values.map((value) => (
              <div key={value.number}>
                <span className="text-[10px] tracking-[0.2em] text-gold-soft">{value.number}</span>
                <h3 className="mt-4 max-w-xs font-serif text-[24px] leading-[1.25] text-ivory">
                  {value.title}
                </h3>
                <p className="mt-4 max-w-xs text-[12.5px] leading-[1.8] text-ivory/55">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="bg-sand py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="A slow history"
            title={
              <>
                Nothing was rushed.
                <br />
                <span className="italic text-gold">Nothing was skipped.</span>
              </>
            }
            className="mb-14"
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((entry, index) => (
              <Reveal key={entry.year} delay={index * 80} className="border-t border-ink/20 pt-5">
                <p className="font-serif text-[38px] leading-none text-olive">{entry.year}</p>
                <h3 className="mt-4 font-serif text-[20px] leading-snug text-ink">{entry.title}</h3>
                <p className="mt-3 text-[12px] leading-[1.8] text-muted">{entry.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-paper py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow rule>The house, today</Eyebrow>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] leading-[1.08] text-ink">
                Still small.
                <br />
                <span className="italic">Still ours.</span>
              </h2>
              <p className="mt-5 max-w-sm text-[13.5px] leading-[1.85] text-muted">
                We have no plans to be everywhere. Only to keep making the thing we would want on
                our own shelf.
              </p>
              <ActionLink to="/shop" className="mt-8">
                Shop the Collection
              </ActionLink>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="aspect-[16/11] overflow-hidden bg-sand">
                <img
                  src={IMG.oliveShadowWood}
                  alt="Olive branches casting shadows on a warm wooden wall"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
