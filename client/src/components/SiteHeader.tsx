import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useQuote } from "@/components/QuoteProvider";
import "./SiteHeader.css";

const entries = [
  {
    title: "GEP Nest 600",
    description: "Meet the portable solar energy hub.",
    href: "/gep-nest-600",
    keywords: "product solar nest600 specifications",
  },
  {
    title: "Use cases",
    description: "Find where portable power fits your world.",
    href: "/applications",
    keywords: "events popups business applications",
  },
  {
    title: "Our story",
    description: "Meet the people behind GEP.",
    href: "/about-us",
    keywords: "about company team",
  },
  {
    title: "Support & contact",
    description: "Talk to the GEP team.",
    href: "/contact",
    keywords: "email phone enquiry help support",
  },
  {
    title: "Future projects",
    description: "See what we are exploring next.",
    href: "/future-plans",
    keywords: "future innovation projects",
  },
  {
    title: "E-bike & scooter sharing",
    description: "Solar-powered station-based mobility.",
    href: "/e-bike-and-scooter-sharing",
    keywords: "ebike e-bike scooter mobility",
  },
  {
    title: "GEP Nest 1200",
    description: "Towable off-grid energy platform, in development.",
    href: "/gep-nest-1200",
    keywords: "product nest1200 trailer solar tracking battery",
  },
  {
    title: "GEP Nest 3600",
    description: "Off-grid solar energy shelter, in development.",
    href: "/gep-nest-3600",
    keywords: "nest3600 shelter ev charging lithium",
  },
  {
    title: "Hybrid aviation",
    description: "Explore our hybrid propulsion concept.",
    href: "/hybrid-contra-rotating-propeller-enigne",
    keywords: "aircraft engine propeller hybrid aviation",
  },
  {
    title: "Solar power stations",
    description: "Explore the product collection.",
    href: "/product-category/solar-power-stations",
    keywords: "catalogue collection solar stations",
  },
];
type NavLink = {
  label: string;
  href: string;
  /** Extra routes that should highlight this entry. */
  matchPrefixes?: readonly string[];
};

const links: NavLink[] = [
  { label: "Nest 600", href: "/gep-nest-600", matchPrefixes: ["/product/"] },
  { label: "Nest 1200", href: "/gep-nest-1200" },
  { label: "Nest 3600", href: "/gep-nest-3600" },
  { label: "Use cases", href: "/applications" },
  {
    label: "Future",
    href: "/future-plans",
    matchPrefixes: [
      "/e-bike-and-scooter-sharing",
      "/hybrid-contra-rotating-propeller-enigne",
    ],
  },
  { label: "Our story", href: "/about-us" },
  { label: "Support", href: "/contact" },
];

function isActiveLink(link: NavLink, location: string): boolean {
  if (location === link.href) return true;
  return link.matchPrefixes?.some(prefix => location.startsWith(prefix)) ?? false;
}

export default function SiteHeader({ logo }: { logo: string }) {
  const [location] = useLocation();
  const { openQuote } = useQuote();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const searchDialog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const searchOpener = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setQuery("");
  }, [location]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const pointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node))
        setMenuOpen(false);
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", pointer);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", pointer);
      document.removeEventListener("keydown", key);
    };
  }, [menuOpen]);
  useEffect(() => {
    const dialog = searchDialog.current;
    if (!dialog) return;
    if (searchOpen) {
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => searchInput.current?.focus());
    } else {
      if (dialog.open) dialog.close();
      if (wasOpen.current)
        requestAnimationFrame(() => searchOpener.current?.focus());
    }
    wasOpen.current = searchOpen;
  }, [searchOpen]);
  const results = entries.filter(
    entry =>
      !query.trim() ||
      `${entry.title} ${entry.description} ${entry.keywords}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  );
  return (
    <header
      ref={headerRef}
      className={`sales-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " menu-open" : ""}`}
    >
      <div className="sales-header-inner sales-wrap">
        <Link href="/" className="sales-brand" aria-label="GEP Innovation home">
          <img className="sales-brand-logo" src={logo} alt="GEP Innovation" />
          <small>POWER, ON THE MOVE.</small>
        </Link>
        <nav
          className="sales-main-nav"
          id="sales-navigation"
          aria-label="Main navigation"
        >
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActiveLink(link, location) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="sales-header-actions">
          <button
            className="sales-header-search"
            aria-label="Search the site"
            onClick={() => {
              searchOpener.current = document.activeElement as HTMLElement;
              setMenuOpen(false);
              setSearchOpen(true);
            }}
          >
            <Search size={19} />
          </button>
          <button
            className="sales-button header-quote"
            onClick={() => {
              setMenuOpen(false);
              openQuote();
            }}
          >
            Get a quote <ArrowUpRight size={17} />
          </button>
          <button
            className="sales-menu-toggle"
            ref={menuButton}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="sales-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      <dialog
        ref={searchDialog}
        className="sales-search-dialog"
        aria-labelledby="sales-search-title"
        onCancel={() => setSearchOpen(false)}
        onClose={() => setSearchOpen(false)}
        onKeyDown={event => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            setSearchOpen(false);
          }
        }}
        onClick={event => {
          if (event.target === event.currentTarget) setSearchOpen(false);
        }}
      >
        <div className="sales-search-top">
          <div>
            <span className="sales-eyebrow">FIND YOUR NEXT MOVE</span>
            <h2 id="sales-search-title">What are you looking for?</h2>
          </div>
          <button
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
          >
            <X size={22} />
          </button>
        </div>
        <div className="sales-search-input">
          <Search size={21} />
          <input
            ref={searchInput}
            type="search"
            aria-label="Search GEP"
            placeholder="Products, applications, support…"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </div>
        <span className="sales-search-count sales-mono" aria-live="polite">
          {query ? `${results.length} RESULTS` : "EXPLORE GEP"}
        </span>
        <ul>
          {results.map(entry => (
            <li key={entry.href}>
              <Link href={entry.href} onClick={() => setSearchOpen(false)}>
                <div>
                  <strong>{entry.title}</strong>
                  <small>{entry.description}</small>
                </div>
                <ArrowUpRight size={18} />
              </Link>
            </li>
          ))}
        </ul>
        {!results.length && (
          <p className="sales-no-results">
            No matches. Try “Nest 600”, “events” or “support”.
          </p>
        )}
      </dialog>
    </header>
  );
}
