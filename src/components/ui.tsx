import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "../lib/router";
import { formatPrice, type Product } from "../lib/data";
import { useStore } from "../lib/store";
import { IconArrow, IconMinus, IconPlus } from "./icons";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  className = "",
  light = false,
  rule = false,
}: {
  children: ReactNode;
  className?: string;
  light?: boolean;
  rule?: boolean;
}) {
  return (
    <span
      className={`eyebrow inline-flex items-center gap-3 ${
        light ? "text-ivory/70" : "text-gold"
      } ${className}`}
    >
      {rule && <span className={`h-px w-8 ${light ? "bg-ivory/40" : "bg-gold/60"}`} />}
      {children}
    </span>
  );
}

type Variant = "primary" | "light" | "outline" | "outlineLight" | "quiet";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-olive text-ivory hover:bg-olive-deep border border-olive hover:border-olive-deep",
  light: "bg-ivory text-olive-deep hover:bg-sand border border-ivory hover:border-sand",
  outline: "border border-olive/30 text-olive-deep hover:bg-olive hover:text-ivory hover:border-olive",
  outlineLight:
    "border border-ivory/35 text-ivory hover:bg-ivory hover:text-olive-deep hover:border-ivory",
  quiet: "border border-transparent text-olive-deep hover:border-olive/25",
};

export function buttonClasses(variant: Variant = "primary", full = false) {
  return [
    "group inline-flex items-center justify-center gap-3 px-8 py-4 text-[10px] font-medium uppercase tracking-[0.22em] transition-all duration-500",
    variantClass[variant],
    full ? "w-full" : "",
  ].join(" ");
}

export function ActionLink({
  to,
  children,
  variant = "primary",
  className = "",
  full = false,
  showArrow = true,
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  full?: boolean;
  showArrow?: boolean;
}) {
  return (
    <Link to={to} className={`${buttonClasses(variant, full)} ${className}`}>
      <span>{children}</span>
      {showArrow && (
        <IconArrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
      )}
    </Link>
  );
}

export function AppButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  full = false,
  showArrow = false,
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  full?: boolean;
  showArrow?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${buttonClasses(variant, full)} disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <span>{children}</span>
      {showArrow && (
        <IconArrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
      )}
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  link,
  linkTo,
  light = false,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  link?: string;
  linkTo?: string;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-6 ${
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-xl"}>
        {eyebrow && <Eyebrow rule light={light}>{eyebrow}</Eyebrow>}
        <h2
          className={`mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] ${
            light ? "text-ivory" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-5 max-w-md text-[14px] leading-relaxed ${
              light ? "text-ivory/65" : "text-muted"
            } ${align === "center" ? "mx-auto" : ""}`}
          >
            {description}
          </p>
        )}
      </div>
      {link && linkTo && (
        <Link
          to={linkTo}
          className={`link-underline eyebrow shrink-0 pb-1 ${
            light ? "text-ivory/80" : "text-olive-deep"
          }`}
        >
          {link}
        </Link>
      )}
    </div>
  );
}

export function ProductCard({
  product,
  priority = false,
  showAdd = false,
}: {
  product: Product;
  priority?: boolean;
  showAdd?: boolean;
}) {
  const { addItem } = useStore();
  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-sand">
        <Link to={`/product/${product.slug}`} aria-label={product.name} className="block">
          <div className="aspect-[4/5] w-full overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading={priority ? "eager" : "lazy"}
              className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-olive-deep/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </Link>
        <span className="absolute left-4 top-4 text-[9px] uppercase tracking-[0.24em] text-ivory/90 mix-blend-difference">
          {product.number}
        </span>
        {!showAdd && (
          <button
            type="button"
            onClick={() => addItem(product.slug)}
            className="absolute inset-x-4 bottom-4 translate-y-2 bg-ivory/95 py-3 text-[9px] font-medium uppercase tracking-[0.24em] text-olive-deep opacity-0 transition-all duration-500 hover:bg-ivory group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
          >
            Add to bag
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-[22px] leading-tight text-ink">
            <Link to={`/product/${product.slug}`} className="link-underline">
              {product.name}
            </Link>
          </h3>
          <span className="shrink-0 text-[13px] text-ink/80">{formatPrice(product.price)}</span>
        </div>
        <p className="mt-2 min-h-[38px] text-[12.5px] leading-relaxed text-muted">
          {product.descriptor}
        </p>
        <div className="mt-4 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-muted/80">
          <span>{product.category}</span>
          <span className="h-px w-3 bg-line" />
          <span>{product.size}</span>
        </div>
        {showAdd && (
          <button
            type="button"
            onClick={() => addItem(product.slug)}
            className="mt-4 w-full border-t border-line pt-3 text-left text-[9px] uppercase tracking-[0.22em] text-olive transition-colors duration-300 hover:text-gold"
          >
            Add to bag
            <span aria-hidden="true" className="ml-2">
              +
            </span>
          </button>
        )}
      </div>
    </article>
  );
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 9,
  label = "Quantity",
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string;
}) {
  return (
    <div className="flex h-[52px] items-center border border-line">
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="flex h-full w-12 items-center justify-center text-ink/60 transition-colors hover:text-olive"
      >
        <IconMinus className="h-3.5 w-3.5" />
      </button>
      <span className="w-8 text-center text-[13px] tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="flex h-full w-12 items-center justify-center text-ink/60 transition-colors hover:text-olive"
      >
        <IconPlus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function Accordion({
  items,
  defaultOpen = 0,
  light = false,
}: {
  items: { title: string; content: ReactNode }[];
  defaultOpen?: number | null;
  light?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className={`border-t ${light ? "border-ivory/15" : "border-line"}`}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.title} className={`border-b ${light ? "border-ivory/15" : "border-line"}`}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span
                className={`text-[11px] uppercase tracking-[0.18em] ${
                  light ? "text-ivory/90" : "text-ink/90"
                }`}
              >
                {item.title}
              </span>
              <span
                className={`relative flex h-6 w-6 shrink-0 items-center justify-center ${
                  light ? "text-ivory/70" : "text-ink/60"
                }`}
              >
                <span className={`absolute h-px w-3 ${light ? "bg-ivory/70" : "bg-ink/60"}`} />
                <span
                  className={`absolute h-3 w-px transition-transform duration-300 ${
                    light ? "bg-ivory/70" : "bg-ink/60"
                  } ${isOpen ? "rotate-90 opacity-0" : ""}`}
                />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className={`pb-6 pr-8 text-[13.5px] leading-relaxed ${
                    light ? "text-ivory/65" : "text-muted"
                  }`}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`animate-fade-rise ${
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      }`}
    >
      <Eyebrow rule className={align === "center" ? "justify-center" : ""}>{eyebrow}</Eyebrow>
      <h1 className="mt-5 text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02] text-ink">{title}</h1>
      {description && (
        <p
          className={`mt-6 max-w-xl text-[14.5px] leading-relaxed text-muted ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
