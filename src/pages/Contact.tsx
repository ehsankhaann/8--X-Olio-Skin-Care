import { useState, type FormEvent } from "react";
import { Link } from "../lib/router";
import { IMG } from "../lib/data";
import {
  Accordion,
  AppButton,
  Container,
  Eyebrow,
  Reveal,
} from "../components/ui";
import { IconArrow, IconCheck, IconChevron } from "../components/icons";
import Newsletter from "../components/Newsletter";

const faqs = [
  {
    title: "Where is X'Olio made?",
    content:
      "Every formula is blended, filled and labelled by hand in our studio in Miami, Florida. Our olive oil and botanical extracts are harvested and pressed in Italy.",
  },
  {
    title: "Which product should I begin with?",
    content:
      "The Radiance Elixir is the natural first step, and the formula the house was built on. If you would like the complete ritual, The Discovery Ritual offers all four essentials in travel size.",
  },
  {
    title: "Do you ship internationally?",
    content:
      "We currently ship within the United States and to Canada. International shipping to the EU and UK is planned; write to us and we will let you know when it opens.",
  },
  {
    title: "What is your returns policy?",
    content:
      "Unopened products may be returned within thirty days of delivery. If a formula is not right for your skin, contact client care and we will find a solution — even if the bottle is open.",
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "Product question", message: "" });

  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name || !form.email.includes("@") || !form.message) return;
    setSent(true);
  };

  const inputClass =
    "w-full border-b border-line bg-transparent py-3 text-[13.5px] text-ink placeholder:text-muted/50 transition-colors focus:border-olive";

  return (
    <>
      <section className="bg-paper pb-10 pt-12 md:pb-14 md:pt-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-muted">
              <li><Link to="/" className="hover:text-olive">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-olive">Contact</li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="animate-fade-rise lg:col-span-7">
              <Eyebrow rule>Client care</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.8rem,6vw,4.8rem)] leading-[1.0] text-ink">
                We read every
                <br />
                <span className="italic text-gold">note ourselves.</span>
              </h1>
              <p className="mt-6 max-w-md text-[13.5px] leading-[1.85] text-muted">
                Questions about a formula, an order, or which ritual to begin with — write to us.
                A person in Miami will reply, usually within two business days.
              </p>
            </div>
            <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
              <div className="aspect-[4/3] overflow-hidden bg-sand">
                <img
                  src={IMG.bottleSpray}
                  alt="An amber X'Olio bottle held in warm afternoon light"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[8px] uppercase tracking-[0.2em] text-muted">
                <span>Care, answered personally</span>
                <span>Miami, FL</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper pb-16 md:pb-24">
        <Container>
          <div className="grid gap-12 border-t border-line pt-10 lg:grid-cols-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-7">
              {sent ? (
                <div className="flex min-h-[380px] flex-col justify-center border border-line bg-ivory px-6 py-12 sm:px-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-olive/30 text-olive">
                    <IconCheck className="h-5 w-5" />
                  </span>
                  <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.6rem)] leading-tight text-ink">
                    Thank you, {form.name.split(" ")[0] || "friend"}.
                  </h2>
                  <p className="mt-4 max-w-md text-[13.5px] leading-[1.85] text-muted">
                    Your note is with us. We will write back to {form.email} within two business
                    days. In the meantime, the Journal is a good place to wait.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setForm({ name: "", email: "", subject: "Product question", message: "" });
                      }}
                      className="border border-olive px-7 py-3.5 text-[9.5px] uppercase tracking-[0.2em] text-olive transition-colors hover:bg-olive hover:text-ivory"
                    >
                      Write another note
                    </button>
                    <Link
                      to="/journal"
                      className="group inline-flex items-center gap-2 text-[9.5px] uppercase tracking-[0.2em] text-muted hover:text-olive"
                    >
                      Go to the Journal
                      <IconArrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="max-w-2xl">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-gold">Write to us</p>
                  <div className="mt-7 grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="text-[9px] uppercase tracking-[0.18em] text-muted">
                        Name
                      </label>
                      <input
                        id="name"
                        required
                        value={form.name}
                        onChange={(event) => update("name", event.target.value)}
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-[9px] uppercase tracking-[0.18em] text-muted">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(event) => update("email", event.target.value)}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="mt-7">
                    <label htmlFor="subject" className="text-[9px] uppercase tracking-[0.18em] text-muted">
                      Subject
                    </label>
                    <div className="relative">
                      <select
                        id="subject"
                        value={form.subject}
                        onChange={(event) => update("subject", event.target.value)}
                        className={`${inputClass} appearance-none pr-8`}
                      >
                        <option>Product question</option>
                        <option>Order or shipping</option>
                        <option>Press &amp; partnerships</option>
                        <option>Something else</option>
                      </select>
                      <IconChevron className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    </div>
                  </div>

                  <div className="mt-7">
                    <label htmlFor="message" className="text-[9px] uppercase tracking-[0.18em] text-muted">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(event) => update("message", event.target.value)}
                      placeholder="How can we help?"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <AppButton type="submit" showArrow>
                      Send Message
                    </AppButton>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
                      Replies within two business days
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Studio info */}
            <Reveal className="lg:col-span-4 lg:col-start-9">
              <div className="bg-ivory px-6 py-8 sm:px-8">
                <p className="text-[9px] uppercase tracking-[0.22em] text-gold">The Studio</p>
                <p className="mt-5 font-serif text-[24px] leading-tight text-ink">
                  X&rsquo;Olio Skin
                </p>
                <address className="mt-3 not-italic text-[13px] leading-[1.8] text-muted">
                  7450 NE 4th Court
                  <br />
                  Miami, Florida 33138
                  <br />
                  United States
                </address>

                <div className="mt-7 space-y-3 border-t border-line pt-6 text-[13px]">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.2em] text-muted">Client care</p>
                    <a href="mailto:care@xolio.us" className="mt-1 block text-ink/80 hover:text-olive">
                      care@xolio.us
                    </a>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.2em] text-muted">Telephone</p>
                    <a href="tel:+13055550148" className="mt-1 block text-ink/80 hover:text-olive">
                      +1 305 555 0148
                    </a>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.2em] text-muted">Hours</p>
                    <p className="mt-1 text-ink/80">Monday &ndash; Friday, 9&ndash;5 EST</p>
                  </div>
                </div>

                <div className="mt-7 flex gap-5 border-t border-line pt-5 text-[9px] uppercase tracking-[0.18em] text-olive">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="link-underline">
                    Instagram
                  </a>
                  <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="link-underline">
                    Pinterest
                  </a>
                </div>
              </div>

              <div className="mt-6 aspect-[4/3] overflow-hidden bg-sand">
                <img
                  src={IMG.minimalTable}
                  alt="A quiet corner of the X'Olio studio in natural light"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-[8px] uppercase tracking-[0.2em] text-muted">
                The studio, Design District &mdash; by appointment
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-paper py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow rule>Considered answers</Eyebrow>
              <h2 className="mt-5 text-[clamp(2rem,3.6vw,2.8rem)] leading-[1.08] text-ink">
                Before you write,
                <br />
                <span className="italic">perhaps this helps.</span>
              </h2>
              <p className="mt-5 max-w-xs text-[12.5px] leading-relaxed text-muted">
                The questions we are asked most often. Anything else, client care is a note away.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Accordion items={faqs} defaultOpen={null} />
            </div>
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
