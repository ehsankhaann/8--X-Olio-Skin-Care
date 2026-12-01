import { Link } from "../lib/router";
import { articles } from "../lib/data";
import { ActionLink, Container, Eyebrow } from "../components/ui";
import { IconArrow } from "../components/icons";
import Newsletter from "../components/Newsletter";

export default function ArticlePage({ slug }: { slug: string }) {
  const article = articles.find((item) => item.slug === slug);
  if (!article) return null;

  const index = articles.findIndex((item) => item.slug === slug);
  const next = articles[(index + 1) % articles.length];

  return (
    <>
      <div className="border-b border-line bg-paper">
        <Container>
          <nav aria-label="Breadcrumb" className="py-4">
            <ol className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-muted">
              <li><Link to="/" className="hover:text-olive">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/journal" className="hover:text-olive">Journal</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-olive">{article.category}</li>
            </ol>
          </nav>
        </Container>
      </div>

      <article>
        <header className="bg-paper pb-10 pt-12 md:pb-14 md:pt-16">
          <Container>
            <div className="mx-auto max-w-3xl animate-fade-rise text-center">
              <Eyebrow>{article.category}</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.4rem,5.2vw,4.2rem)] leading-[1.03] text-ink">
                {article.title}
              </h1>
              <p className="mx-auto mt-6 max-w-xl font-serif text-[20px] leading-snug text-muted md:text-[22px]">
                {article.excerpt}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[8.5px] uppercase tracking-[0.2em] text-muted">
                <span>{article.date}</span>
                <span className="h-px w-4 bg-line" />
                <span>{article.readingTime}</span>
                <span className="h-px w-4 bg-line" />
                <span>Words by X&rsquo;Olio Studio</span>
              </div>
            </div>
          </Container>
        </header>

        <Container>
          <div className="aspect-[4/3] overflow-hidden bg-sand md:aspect-[21/9]">
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </Container>

        <div className="bg-paper py-14 md:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <aside className="lg:col-span-3">
                <div className="space-y-6 border-t border-line pt-5 lg:sticky lg:top-32">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.22em] text-gold">Published</p>
                    <p className="mt-2 text-[12px] text-ink/75">{article.date}</p>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.22em] text-gold">Filed under</p>
                    <p className="mt-2 text-[12px] text-ink/75">{article.category}</p>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.22em] text-gold">Reading</p>
                    <p className="mt-2 text-[12px] text-ink/75">{article.readingTime}</p>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.22em] text-gold">Share</p>
                    <div className="mt-2 flex gap-4 text-[11px] text-ink/70">
                      <button type="button" className="link-underline hover:text-olive">Email</button>
                      <button type="button" className="link-underline hover:text-olive">Pinterest</button>
                    </div>
                  </div>
                </div>
              </aside>

              <div className="lg:col-span-7 lg:col-start-5">
                <div className="max-w-[620px]">
                  <p className="text-[16px] leading-[1.9] text-ink/85 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[64px] first-letter:leading-[0.8] first-letter:text-olive">
                    {article.paragraphs[0]}
                  </p>
                  <p className="mt-6 text-[14px] leading-[1.95] text-muted">
                    {article.paragraphs[1]}
                  </p>

                  <blockquote className="my-10 border-y border-line py-8">
                    <p className="font-serif text-[clamp(1.5rem,2.6vw,2rem)] italic leading-[1.4] text-olive">
                      &ldquo;{article.pullQuote}&rdquo;
                    </p>
                  </blockquote>

                  {article.paragraphs.slice(2).map((paragraph) => (
                    <p key={paragraph} className="mt-6 text-[14px] leading-[1.95] text-muted">
                      {paragraph}
                    </p>
                  ))}

                  <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
                    <Link
                      to="/journal"
                      className="group inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-olive"
                    >
                      <IconArrow className="h-4 w-4 rotate-180 transition-transform duration-500 group-hover:-translate-x-1" />
                      All stories
                    </Link>
                    <Link
                      to="/shop"
                      className="link-underline text-[9px] uppercase tracking-[0.2em] text-muted hover:text-olive"
                    >
                      Shop the ritual
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </article>

      {/* Next */}
      <section className="border-t border-line bg-ivory py-14 md:py-20">
        <Container>
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <Eyebrow rule>Continue reading</Eyebrow>
            </div>
            <Link
              to={`/journal/${next.slug}`}
              className="group flex items-center gap-6 md:col-span-8"
            >
              <div className="h-24 w-32 shrink-0 overflow-hidden bg-sand sm:h-28 sm:w-40">
                <img
                  src={next.image}
                  alt={next.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[8px] uppercase tracking-[0.2em] text-gold">
                  {next.category} &middot; {next.readingTime}
                </p>
                <h2 className="mt-2 font-serif text-[24px] leading-tight text-ink sm:text-[28px]">
                  {next.title}
                </h2>
              </div>
              <IconArrow className="ml-auto hidden h-5 w-5 shrink-0 text-olive transition-transform duration-500 group-hover:translate-x-1 sm:block" />
            </Link>
          </div>
          <div className="mt-12 hidden md:block">
            <ActionLink to="/shop" variant="outline">
              Shop the Collection
            </ActionLink>
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
