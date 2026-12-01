import { useState, type FormEvent } from "react";
import { Container, Eyebrow } from "./ui";
import { IconArrow, IconCheck } from "./icons";

export default function Newsletter({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
  };

  return (
    <section className={`bg-sand ${compact ? "" : "border-y border-line"}`}>
      <Container>
        <div className="grid gap-10 py-16 md:grid-cols-12 md:items-center md:gap-16 md:py-20">
          <div className="md:col-span-6">
            <Eyebrow rule>The Correspondence</Eyebrow>
            <h2 className="mt-4 max-w-md text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.06] text-ink">
              A letter from Miami, <span className="italic text-gold">occasionally.</span>
            </h2>
          </div>
          <div className="md:col-span-6 lg:pl-10">
            <p className="max-w-md text-[13.5px] leading-relaxed text-ink/65">
              Notes on the harvest, quiet rituals and new formulas. Two letters a month, never
              more, always worth opening.
            </p>
            {done ? (
              <div className="mt-6 flex items-center gap-3 border-b border-olive/30 pb-4 text-[11px] uppercase tracking-[0.18em] text-olive">
                <IconCheck className="h-4 w-4" />
                Thank you. You are on the list.
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 flex items-center gap-4 border-b border-ink/25 pb-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent text-[13px] text-ink placeholder:text-muted/70"
                />
                <button
                  type="submit"
                  className="group flex shrink-0 items-center gap-2 text-[9.5px] uppercase tracking-[0.22em] text-olive"
                >
                  Subscribe
                  <IconArrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </button>
              </form>
            )}
            <p className="mt-3 text-[10px] leading-relaxed text-muted/80">
              By subscribing you agree to our privacy policy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
