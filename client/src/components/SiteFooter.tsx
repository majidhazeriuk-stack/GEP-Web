import { Link } from "wouter";
import { ArrowUp } from "lucide-react";
import { assets } from "@/lib/assets";
import { useQuote } from "@/components/QuoteProvider";

export default function SiteFooter() {
  const { openQuote } = useQuote();
  return (
    <footer className="sales-footer">
      <div className="sales-wrap">
        <div className="sales-footer-top">
          <div>
            <Link className="sales-brand" href="/" aria-label="GEP Innovation home">
              <span className="sales-brand-chip">
                <img src={assets.logo} alt="GEP Innovation" />
              </span>
            </Link>
            <h2>
              Power that
              <br />
              goes places.
            </h2>
            <button className="footer-quote" onClick={() => openQuote()}>
              Find your power setup <span>↗</span>
            </button>
          </div>
          <div className="footer-link-columns">
            <nav aria-label="Product links">
              <span className="sales-mono">EXPLORE</span>
              <Link href="/gep-nest-600">GEP Nest 600</Link>
              <Link href="/applications">Use cases</Link>
              <Link href="/product-category/solar-power-stations">
                Solar power stations
              </Link>
              <Link href="/about-us">Our story</Link>
              <Link href="/contact">Support & contact</Link>
            </nav>
            <nav aria-label="Future project links">
              <span className="sales-mono">WHAT’S NEXT</span>
              <Link href="/future-plans">Future projects</Link>
              <Link href="/e-bike-and-scooter-sharing">E-bike sharing</Link>
              <Link href="/gep-nest-1200">GEP Nest 1200</Link>
              <Link href="/gep-nest-3600">GEP Nest 3600</Link>
              <Link href="/hybrid-contra-rotating-propeller-enigne">
                Hybrid aviation
              </Link>
            </nav>
          </div>
        </div>
        <div className="sales-footer-bottom">
          <p>GEP Innovation Ltd. · UK company no. 16623374</p>
          <span>Green energy. Greater possibilities.</span>
          <button
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
