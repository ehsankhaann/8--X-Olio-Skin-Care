import { Link } from "../lib/router";
import { articles, journalFeatured } from "../lib/data";
import { Container, Eyebrow, Reveal } from "../components/ui";
import { IconArrow } from "../components/icons";
import Newsletter from "../components/Newsletter";

export default function Journal() {
  const rest = articles.filter((article) => article.slug !== journalFeatured.slug);

  return (
    <>
      <section className="bg-paper pb-12 pt-12 md:pb-16 md:pt-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-muted">
              <li><Link to="/" className="hover:text-olive">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-olive">Journal</li>
            </ol>
          </nav>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="animate-fade-rise lg:col-span-7">
              <Eyebrow rule>Notes from the house</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.8rem,6vw,4.8rem)] leading-[1.0] text-ink">
                The Journal
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="max-w-sm text-[13.5px] leading-[1.85] text-muted">
                On the harvest, the formula, the ritual. A slower kind of reading, published when
                there is something worth saying.
              </p>
            </div>
          </div>
          <div className="mt-10 border-t border-line" />
        </Container>
      </section>

      {/* Featured */}
      <section className="bg-paper pb-16 md:pb-24">
        <Container>
          <Link to={`/journal/${journalFeatured.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:col-span-7 lg:aspect-[16/11]">
              <img
                src={journalFeatured.image}
                alt={journalFeatured.title}
                className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 bg-paper/90 px-3 py-2 text-[8px] uppercase tracking-[0.22em] text-olive">
                Featured
              </span>
            </div>
            <div className="flex flex-col justify-center lg:col-span-4 lg:col-start-9">
              <div className="flex items-center gap-3 text-[8.5px] uppercase tracking-[0.2em] text-gold">
                <span>{journalFeatured.category}</span>
                <span className="h-px w-4 bg-gold/50" />
                <span className="text-muted">{journalFeatured.readingTime}</span>
              </div>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] text-ink">
                {journalFeatured.title}
              </h2>
              <p className="mt-5 text-[13.5px] leading-[1.85] text-muted">
                {journalFeatured.excerpt}
              </p>
              <span className="group mt-7 inline-flex items-center gap-3 text-[9.5px] uppercase tracking-[0.2em] text-olive">
                Read the story
                <IconArrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
              <p className="mt-8 border-t border-line pt-4 text-[8.5px] uppercase tracking-[0.2em] text-muted">
                {journalFeatured.date}
              </p>
            </div>
          </Link>
        </Container>
      </section>

      {/* Articles */}
      <section className="border-t border-line bg-paper py-16 md:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-[clamp(1.7rem,3vw,2.3rem)] text-ink">More from the Journal</h2>
            <span className="hidden text-[9px] uppercase tracking-[0.2em] text-muted sm:block">
              {rest.length} stories
            </span>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3 md:gap-x-7">
            {rest.map((article, index) => (
              <Reveal key={article.slug} delay={index * 80}>
                <Link to={`/journal/${article.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden bg-sand">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-5 flex items-center gap-3 text-[8px] uppercase tracking-[0.2em] text-gold">
                    <span>{article.category}</span>
                    <span className="h-px w-3 bg-line" />
                    <span className="text-muted">{article.readingTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-[23px] leading-tight text-ink">
                    <span className="link-underline">{article.title}</span>
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{article.excerpt}</p>
                  <span className="mt-4 block text-[8.5px] uppercase tracking-[0.2em] text-muted/70">
                    {article.date}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
