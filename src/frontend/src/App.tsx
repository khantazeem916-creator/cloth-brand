import { Toaster } from "@/components/ui/sonner";
import {
  ArrowRight,
  Heart,
  Instagram,
  Menu,
  Search,
  ShoppingBag,
  Twitter,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiPinterest } from "react-icons/si";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ── Hardcoded product data ──────────────────────────────────────────────────
const FEATURED_PRODUCTS = [
  {
    id: "1",
    name: "Ivory Wrap Dress",
    price: "$285",
    image: "/assets/generated/product-women-dress.dim_600x750.jpg",
    category: "Women",
  },
  {
    id: "2",
    name: "Camel Cashmere Turtleneck",
    price: "$195",
    image: "/assets/generated/product-women-sweater.dim_600x750.jpg",
    category: "Women",
  },
  {
    id: "3",
    name: "Charcoal Wool Overcoat",
    price: "$420",
    image: "/assets/generated/product-men-coat.dim_600x750.jpg",
    category: "Men",
  },
  {
    id: "4",
    name: "Navy Linen Suit",
    price: "$380",
    image: "/assets/generated/product-men-suit.dim_600x750.jpg",
    category: "Men",
  },
];

const NAV_LINKS = [
  { label: "New Arrivals", href: "#hero" },
  { label: "Women", href: "#collections" },
  { label: "Men", href: "#collections" },
  { label: "Accessories", href: "#categories" },
  { label: "Journal", href: "#about" },
  { label: "About", href: "#about" },
];

const FOOTER_NAV = [
  { label: "Shop", href: "#collections" },
  { label: "Women", href: "#collections" },
  { label: "Men", href: "#collections" },
  { label: "Accessories", href: "#categories" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#newsletter" },
];

// ── Header ──────────────────────────────────────────────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ivory shadow-xs border-b border-warmgray" : "bg-ivory/95"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo — slightly wider tracking than section titles to feel like a signature mark */}
          <a
            href="#hero"
            className="font-serif text-[22px] lg:text-[26px] font-semibold text-foreground uppercase flex-shrink-0"
            style={{ letterSpacing: "0.22em" }}
            data-ocid="nav.link"
          >
            ELÉGANCE
          </a>

          {/* Center Nav */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[10px] font-medium uppercase text-foreground/65 hover:text-foreground transition-colors duration-200"
                style={{ letterSpacing: "0.18em" }}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Search"
              className="hidden lg:block text-foreground/60 hover:text-foreground transition-colors"
            >
              <Search size={17} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Wishlist"
              className="hidden lg:block text-foreground/60 hover:text-foreground transition-colors"
            >
              <Heart size={17} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Shopping bag"
              className="relative text-foreground/60 hover:text-foreground transition-colors"
            >
              <ShoppingBag size={17} strokeWidth={1.5} />
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-foreground text-background text-[9px] flex items-center justify-center font-medium">
                2
              </span>
            </button>
            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label="Menu"
              className="lg:hidden text-foreground/60 hover:text-foreground transition-colors ml-1"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full pt-16"
      style={{ minHeight: "calc(100svh - 64px)" }}
    >
      <div className="relative w-full h-full" style={{ minHeight: "560px" }}>
        {/* Background image */}
        <img
          src="/assets/generated/hero-banner.dim_1400x700.jpg"
          alt="ELÉGANCE new collection banner"
          className="w-full h-full object-cover absolute inset-0"
          style={{ minHeight: "560px", maxHeight: "780px" }}
        />

        {/* FIX P0: Deeper base overlay + directional gradient for left-panel legibility */}
        <div className="absolute inset-0 bg-black/55" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.08) 100%)",
          }}
        />

        {/* Overlay panel - left side */}
        <div
          className="relative z-10 flex items-center h-full"
          style={{ minHeight: "560px" }}
        >
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8 w-full py-24 lg:py-32">
            <div className="max-w-sm lg:max-w-lg">
              {/* FIX P2: Standardised eyebrow tracking */}
              <p
                className="text-[10px] uppercase text-white/75 mb-6 font-medium"
                style={{ letterSpacing: "0.28em" }}
              >
                New Collection 2026
              </p>
              <h1
                className="font-serif text-[40px] sm:text-[54px] lg:text-[66px] font-semibold text-white uppercase leading-[1.05] mb-6"
                style={{
                  letterSpacing: "0.02em",
                  textShadow: "0 2px 24px rgba(0,0,0,0.35)",
                }}
              >
                Dressed For
                <br />
                The Moment
              </h1>
              <p
                className="text-[15px] text-white/80 mb-10 leading-relaxed"
                style={{ textShadow: "0 1px 8px rgba(0,0,0,0.3)" }}
              >
                Timeless pieces crafted for the modern wardrobe.
              </p>

              {/* FIX P0: Solid CTA — white with near-black text, inverts on hover */}
              <a
                href="#collections"
                data-ocid="hero.primary_button"
                className="inline-flex items-center gap-3 bg-white text-foreground text-[10px] uppercase font-semibold px-9 py-4 hover:bg-foreground hover:text-white transition-all duration-300"
                style={{ letterSpacing: "0.18em" }}
              >
                Shop Collection
                <ArrowRight size={13} strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Category Banners ─────────────────────────────────────────────────────────
function CategoryBanners() {
  const categories = [
    {
      label: "Women",
      bg: "oklch(0.82 0.028 68)",
      text: "oklch(0.145 0 0)",
      href: "#collections",
    },
    {
      label: "Men",
      bg: "oklch(0.35 0.008 60)",
      text: "oklch(0.962 0.009 85)",
      href: "#collections",
    },
    {
      label: "Accessories",
      bg: "oklch(0.92 0.018 85)",
      text: "oklch(0.145 0 0)",
      href: "#categories",
    },
  ];

  return (
    <section id="categories" className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-3">
        {categories.map((cat) => (
          <a
            key={cat.label}
            href={cat.href}
            data-ocid="categories.link"
            className="group relative flex flex-col items-center justify-center py-20 lg:py-28 overflow-hidden cursor-pointer"
            style={{ backgroundColor: cat.bg }}
          >
            <div className="flex flex-col items-center gap-4 transition-transform duration-300 group-hover:-translate-y-1">
              <span
                className="font-serif text-[32px] lg:text-[40px] font-semibold uppercase"
                style={{ color: cat.text, letterSpacing: "0.15em" }}
              >
                {cat.label}
              </span>
              <span
                className="text-[10px] uppercase font-medium flex items-center gap-2 opacity-70 group-hover:opacity-100 transition-opacity"
                style={{ color: cat.text, letterSpacing: "0.22em" }}
              >
                Explore
                <ArrowRight size={11} strokeWidth={1.5} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

// ── Product Card ──────────────────────────────────────────────────────────────
function ProductCard({
  product,
  idx,
}: {
  product: (typeof FEATURED_PRODUCTS)[number];
  idx: number;
}) {
  return (
    // FIX P1: Card lifts on hover; no text underline; "Add to Bag" bar slides up
    <article
      className="group cursor-pointer transition-all duration-400 hover:-translate-y-1"
      style={{
        transition:
          "transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.35s ease",
      }}
      data-ocid={`collections.item.${idx + 1}`}
    >
      {/* Image container with overflow-hidden for zoom + slide-up bar */}
      <div
        className="relative overflow-hidden mb-4"
        style={{ aspectRatio: "4/5" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Slide-up "Add to Bag" bar */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-foreground/90 py-3.5 flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out"
          style={{ transition: "transform 0.32s cubic-bezier(0.33,1,0.68,1)" }}
        >
          <ShoppingBag
            size={13}
            strokeWidth={1.5}
            className="text-background"
          />
          <span
            className="text-[9.5px] uppercase text-background font-medium"
            style={{ letterSpacing: "0.2em" }}
          >
            Add to Bag
          </span>
        </div>
      </div>

      {/* Details — FIX P2: product name lifted to text-[13px] font-medium */}
      <div className="space-y-1.5">
        <p
          className="text-[10px] text-muted-foreground uppercase font-medium"
          style={{ letterSpacing: "0.22em" }}
        >
          {product.category}
        </p>
        <h3
          className="text-[13px] font-medium uppercase text-foreground leading-snug"
          style={{ letterSpacing: "0.1em" }}
        >
          {product.name}
        </h3>
        <p className="text-[13px] text-muted-foreground">{product.price}</p>
        <a
          href="#collections"
          data-ocid={`collections.link.${idx + 1}`}
          className="inline-block text-[10px] uppercase font-medium text-foreground/55 hover:text-foreground transition-colors pt-1"
          style={{ letterSpacing: "0.18em" }}
        >
          Shop Now
        </a>
      </div>
    </article>
  );
}

// ── Featured Collections ──────────────────────────────────────────────────────
function FeaturedCollections() {
  return (
    <section id="collections" className="py-20 lg:py-28 bg-background">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          {/* FIX P2: Standardised eyebrow tracking */}
          <p
            className="text-[10px] uppercase text-muted-foreground font-medium mb-3"
            style={{ letterSpacing: "0.28em" }}
          >
            Curated Pieces
          </p>
          <h2
            className="font-serif text-[30px] lg:text-[36px] font-semibold text-foreground uppercase"
            style={{ letterSpacing: "0.15em" }}
          >
            Featured Collections
          </h2>
        </div>

        {/* Product grid */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          data-ocid="collections.list"
        >
          {FEATURED_PRODUCTS.map((product, idx) => (
            <ProductCard key={product.id} product={product} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── About / Our Story ────────────────────────────────────────────────────────
function AboutStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 lg:py-28 bg-ivory-dark">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Text */}
          <div
            className={`transition-all duration-700 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
            }`}
          >
            <p
              className="text-[10px] uppercase text-muted-foreground font-medium mb-5"
              style={{ letterSpacing: "0.28em" }}
            >
              About
            </p>
            <h2 className="font-serif text-[36px] lg:text-[48px] font-semibold text-foreground leading-tight mb-8">
              Our Story.
            </h2>
            <p className="text-[15px] text-muted-foreground leading-relaxed mb-5">
              Founded in 2008, ELÉGANCE was born from a belief that great style
              should feel effortless. We partner with family-run ateliers across
              Italy and France to produce garments of exceptional
              quality—designed to be worn, cherished, and passed on.
            </p>
            <p className="text-[15px] text-muted-foreground leading-relaxed mb-8">
              Each season, our creative team distills the essence of
              contemporary living into a tightly edited collection: versatile
              silhouettes, considered fabrications, and a quiet attention to
              detail that reveals itself over time.
            </p>
            <a
              href="#about"
              data-ocid="about.link"
              className="inline-flex items-center gap-2 text-[10px] uppercase font-medium text-foreground border-b border-foreground pb-0.5 hover:opacity-70 transition-opacity"
              style={{ letterSpacing: "0.18em" }}
            >
              Discover Our Heritage
              <ArrowRight size={13} strokeWidth={1.5} />
            </a>
          </div>

          {/* Image */}
          <div
            className={`transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
            }`}
          >
            <img
              src="/assets/generated/about-story.dim_800x600.jpg"
              alt="ELÉGANCE atelier craftsmanship"
              className="w-full h-auto object-cover"
              style={{ aspectRatio: "4/3" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Newsletter Form ───────────────────────────────────────────────────────────
function NewsletterForm({
  onDark,
  ocidPrefix,
}: {
  onDark?: boolean;
  ocidPrefix: string;
}) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { actor } = useActor();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !actor) return;
    setLoading(true);
    try {
      await actor.subscribeToNewsletter(email.trim());
      toast.success("You're on the list!", {
        description: "Welcome to the world of ELÉGANCE.",
      });
      setEmail("");
    } catch {
      toast.error("Something went wrong.", {
        description: "Please try again shortly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex border ${
        onDark ? "border-background/30" : "border-foreground"
      }`}
      data-ocid={`${ocidPrefix}.section`}
    >
      <input
        type="email"
        placeholder={onDark ? "Email address" : "Your email address"}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        data-ocid={`${ocidPrefix}.input`}
        className={`flex-1 px-4 py-4 text-[13px] outline-none min-w-0 ${
          onDark
            ? "bg-transparent text-background placeholder:text-background/40"
            : "bg-background text-foreground placeholder:text-muted-foreground border-0"
        }`}
      />
      <button
        type="submit"
        disabled={loading || !actor}
        data-ocid={`${ocidPrefix}.submit_button`}
        className={`px-6 py-4 text-[10px] uppercase font-medium transition-colors disabled:opacity-50 flex-shrink-0 ${
          onDark
            ? "bg-background text-foreground hover:bg-background/85"
            : "bg-foreground text-background hover:bg-foreground/85"
        }`}
        style={{ letterSpacing: "0.16em" }}
      >
        {loading ? "Subscribing…" : "Subscribe"}
      </button>
    </form>
  );
}

// ── Newsletter Section ────────────────────────────────────────────────────────
function Newsletter() {
  return (
    <section
      id="newsletter"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "oklch(0.925 0.012 85)" }}
    >
      <div className="max-w-[600px] mx-auto px-6 text-center">
        <p
          className="text-[10px] uppercase text-muted-foreground font-medium mb-5"
          style={{ letterSpacing: "0.28em" }}
        >
          Stay Connected
        </p>
        <h2
          className="font-serif text-[28px] lg:text-[36px] font-semibold text-foreground uppercase mb-4"
          style={{ letterSpacing: "0.15em" }}
        >
          Join the World of ELÉGANCE
        </h2>
        <p className="text-[15px] text-muted-foreground leading-relaxed mb-10">
          Be the first to discover new arrivals, exclusive events, and stories
          from our ateliers.
        </p>
        <div className="max-w-md mx-auto">
          <NewsletterForm ocidPrefix="newsletter" />
        </div>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main footer */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand + Social */}
          <div>
            <p
              className="font-serif text-[22px] font-semibold uppercase text-background mb-5"
              style={{ letterSpacing: "0.22em" }}
            >
              ELÉGANCE
            </p>
            <p className="text-[13px] text-background/60 leading-relaxed mb-7 max-w-xs">
              Timeless style for the modern individual. Crafted with purpose,
              worn with intention.
            </p>
            <div className="flex items-center gap-5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-background/60 hover:text-background transition-colors"
              >
                <Instagram size={17} strokeWidth={1.5} />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="text-background/60 hover:text-background transition-colors"
              >
                <SiPinterest size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="text-background/60 hover:text-background transition-colors"
              >
                <Twitter size={17} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <p
              className="text-[9.5px] uppercase font-medium text-background/40 mb-5"
              style={{ letterSpacing: "0.28em" }}
            >
              Explore
            </p>
            <ul className="space-y-3">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    data-ocid="footer.link"
                    className="text-[13px] text-background/70 hover:text-background transition-colors uppercase"
                    style={{ letterSpacing: "0.1em" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p
              className="text-[9.5px] uppercase font-medium text-background/40 mb-5"
              style={{ letterSpacing: "0.28em" }}
            >
              Newsletter
            </p>
            <p className="text-[13px] text-background/60 leading-relaxed mb-5">
              New arrivals and exclusive stories, delivered to your inbox.
            </p>
            <NewsletterForm onDark ocidPrefix="footer" />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-background/40">
            © {new Date().getFullYear()} ELÉGANCE. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#hero"
              className="text-[11px] text-background/40 hover:text-background/70 transition-colors uppercase tracking-wider"
            >
              Terms
            </a>
            <a
              href="#hero"
              className="text-[11px] text-background/40 hover:text-background/70 transition-colors uppercase tracking-wider"
            >
              Privacy
            </a>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-background/30 hover:text-background/50 transition-colors"
            >
              Built with ♥ caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster position="bottom-right" />
      <Header />
      <main>
        <Hero />
        <CategoryBanners />
        <FeaturedCollections />
        <AboutStory />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
