import { Link } from "../lib/router";
import { formatPrice, getProduct } from "../lib/data";
import { useStore } from "../lib/store";
import { QuantityStepper } from "./ui";
import { IconBag, IconClose } from "./icons";

export default function CartDrawer() {
  const { isOpen, closeCart, lines, count, subtotal, setQuantity, removeItem } = useStore();

  return (
    <div
      className={`fixed inset-0 z-[60] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        onClick={closeCart}
        aria-label="Close bag"
        className={`absolute inset-0 bg-olive-deep/35 backdrop-blur-[2px] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        tabIndex={isOpen ? 0 : -1}
      />
      <aside
        aria-label="Shopping bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-paper shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5 sm:px-8">
          <div className="flex items-baseline gap-3">
            <h2 className="font-serif text-[24px] text-ink">Your Bag</h2>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
              {count} {count === 1 ? "item" : "items"}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="p-1 text-ink/60 transition-colors hover:text-olive"
          >
            <IconClose className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-10 text-center">
            <IconBag className="h-9 w-9 text-stone" strokeWidth={1} />
            <p className="mt-6 font-serif text-[26px] text-ink">Your bag is empty.</p>
            <p className="mt-3 max-w-[240px] text-[13px] leading-relaxed text-muted">
              Begin with the elixir that started it all, or discover the complete ritual.
            </p>
            <Link
              to="/shop"
              onClick={closeCart}
              className="mt-8 border border-olive px-8 py-4 text-[10px] uppercase tracking-[0.22em] text-olive transition-colors hover:bg-olive hover:text-ivory"
            >
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 sm:px-8">
              <ul className="divide-y divide-line">
                {lines.map((line) => {
                  const product = getProduct(line.slug);
                  if (!product) return null;
                  return (
                    <li key={line.slug} className="flex gap-4 py-6">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={closeCart}
                        className="block h-[104px] w-[84px] shrink-0 overflow-hidden bg-sand"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-3">
                          <div>
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={closeCart}
                              className="font-serif text-[18px] leading-tight text-ink"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted">
                              {product.size}
                            </p>
                          </div>
                          <span className="text-[12px] text-ink/80">
                            {formatPrice(product.price * line.quantity)}
                          </span>
                        </div>
                        <div className="mt-auto flex items-end justify-between pt-4">
                          <QuantityStepper
                            value={line.quantity}
                            onChange={(next) => setQuantity(line.slug, next)}
                          />
                          <button
                            type="button"
                            onClick={() => removeItem(line.slug)}
                            className="link-underline mb-1 text-[9px] uppercase tracking-[0.18em] text-muted hover:text-olive"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-line px-6 py-6 sm:px-8">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow text-muted">Subtotal</span>
                <span className="font-serif text-[24px] text-ink">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                {subtotal >= 95
                  ? "Complimentary shipping has been applied."
                  : `You are ${formatPrice(95 - subtotal)} from complimentary shipping.`}
              </p>
              <div className="mt-5 h-px w-full bg-line">
                <div
                  className="h-px bg-gold transition-all duration-700"
                  style={{ width: `${Math.min(100, (subtotal / 95) * 100)}%` }}
                />
              </div>
              <button
                type="button"
                className="mt-5 flex w-full items-center justify-center gap-3 bg-olive px-8 py-4 text-[10px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-olive-deep"
              >
                Proceed to checkout
              </button>
              <p className="mt-3 text-center text-[9px] uppercase tracking-[0.18em] text-muted">
                Shipping &amp; taxes calculated at checkout
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mx-auto mt-4 block text-[10px] uppercase tracking-[0.2em] text-olive link-underline"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
