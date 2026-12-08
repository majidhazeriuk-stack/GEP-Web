import { motion } from "framer-motion";
import UseCasesSection from "@/components/UseCasesSection";
import PowerCalculator from "@/components/PowerCalculator";
import ProductLineup from "@/components/ProductLineup";
import { useQuote } from "@/components/QuoteProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ArrowUpRight } from "lucide-react";

export default function Applications() {
  const { openQuote } = useQuote();
  const reduced = usePrefersReducedMotion();

  return (
    <main id="main-content" className="sales-applications">
      <header className="sales-wrap applications-heading">
        <div className="hero-aura" aria-hidden="true">
          <span className="hero-aura__grid" />
          <span className="hero-aura__orb hero-aura__orb--green" />
          <span className="hero-aura__orb hero-aura__orb--accent" />
        </div>
        <motion.div
          className="applications-heading__content"
          initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="sales-eyebrow hero-kicker">
            <span className="signal-dot" /> GEP NEST LINEUP / APPLICATIONS
          </span>
          <h1>
            Take power
            <br />
            <span>somewhere new.</span>
          </h1>
          <p>
            Portable solar energy for events, charging points and the next place
            you need to work — powered by GEP Nest 600, 1200 and 3600.
          </p>
        </motion.div>
      </header>
      <div
        className="sales-ticker"
        aria-label="Portable solar power applications"
      >
        <div>
          {[0, 1].map(n => (
            <span key={n} aria-hidden={n === 1}>
              EVENTS & POP-UPS <i>+</i> E-BIKE & SCOOTER CHARGING <i>+</i>{" "}
              OFF-GRID WORKSPACES <i>+</i> DRONE & EV OPERATIONS <i>+</i>
            </span>
          ))}
        </div>
      </div>
      <UseCasesSection />
      <PowerCalculator />
      <ProductLineup />
      <section className="sales-wrap sales-closing">
        <span className="sales-eyebrow">LET’S MAKE IT HAPPEN</span>
        <h2>
          Your project.
          <br />
          Our next conversation.
        </h2>
        <button className="sales-button" onClick={() => openQuote()}>
          Find your power setup <ArrowUpRight size={20} />
        </button>
        <p>Pricing and availability are confirmed by our team.</p>
      </section>
    </main>
  );
}
