import { RouterProvider, useRouter } from "./lib/router";
import { StoreProvider, useStore } from "./lib/store";
import { articles, getProduct } from "./lib/data";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import { ActionLink, Container } from "./components/ui";
import { IconCheck } from "./components/icons";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductPage from "./pages/Product";
import Story from "./pages/Story";
import IngredientsPage from "./pages/Ingredients";
import Journal from "./pages/Journal";
import ArticlePage from "./pages/Article";
import Contact from "./pages/Contact";

function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-paper py-20">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow text-gold">Page not found &mdash; 404</p>
          <h1 className="mt-5 text-[clamp(2.5rem,5vw,4rem)] leading-[1.03] text-ink">
            This page has gone quiet.
          </h1>
          <p className="mx-auto mt-5 max-w-sm text-[13.5px] leading-relaxed text-muted">
            The page you were looking for has moved, or perhaps never existed. The collection,
            however, is exactly where you left it.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <ActionLink to="/shop">Shop the Collection</ActionLink>
            <ActionLink to="/" variant="outline" showArrow={false}>
              Return Home
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Routes() {
  const { path } = useRouter();
  const segments = path.split("/").filter(Boolean);

  if (segments.length === 0) return <Home />;

  const [section, detail] = segments;

  if (section === "shop") return <Shop />;
  if (section === "product") {
    if (!detail || !getProduct(detail)) return <NotFound />;
    return <ProductPage slug={detail} />;
  }
  if (section === "our-story") return <Story />;
  if (section === "ingredients") return <IngredientsPage />;
  if (section === "journal") {
    if (detail) {
      if (!articles.some((article) => article.slug === detail)) return <NotFound />;
      return <ArticlePage slug={detail} />;
    }
    return <Journal />;
  }
  if (section === "contact") return <Contact />;

  return <NotFound />;
}

function Toast() {
  const { toast, isOpen, openCart } = useStore();
  const visible = Boolean(toast) && !isOpen;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={`fixed bottom-5 left-5 right-5 z-[45] transition-all duration-500 sm:right-auto sm:w-[380px] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      {toast && (
        <div className="flex items-center gap-3 bg-olive px-4 py-4 text-ivory shadow-lg sm:px-5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-ivory/90">
            <IconCheck className="h-3.5 w-3.5" />
          </span>
          <p className="flex-1 text-[11px] leading-snug text-ivory/90">{toast}</p>
          <button
            type="button"
            onClick={openCart}
            className="shrink-0 text-[9px] uppercase tracking-[0.18em] text-gold-soft underline underline-offset-4 hover:text-ivory"
          >
            View bag
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <StoreProvider>
        <div className="flex min-h-screen flex-col bg-paper">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-olive focus:px-5 focus:py-3 focus:text-[10px] focus:uppercase focus:tracking-[0.2em] focus:text-ivory"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            <Routes />
          </main>
          <Footer />
          <CartDrawer />
          <Toast />
        </div>
      </StoreProvider>
    </RouterProvider>
  );
}
