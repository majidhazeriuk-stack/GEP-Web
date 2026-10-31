import UseCasesSection from "@/components/UseCasesSection";
import { useQuote } from "@/components/QuoteProvider";
import { ArrowUpRight } from "lucide-react";

export default function Applications() {
  const { openQuote } = useQuote();
  return (
    <main id="main-content" className="sales-applications">
      <header className="sales-wrap applications-heading">
        <span className="sales-eyebrow">GEP NEST 600 / APPLICATIONS</span>
        <h1>
          Take power
          <br />
          <span>somewhere new.</span>
        </h1>
        <p>
          Portable solar energy for events, charging points and the next place
          you need to work.
        </p>
      </header>
      <UseCasesSection />
      <section className="sales-wrap sales-closing">
        <span className="sales-eyebrow">LET’S MAKE IT HAPPEN</span>
        <h2>
          Your project.
          <br />
          Our next conversation.
        </h2>
        <button className="sales-button" onClick={() => openQuote()}>
          Find your power setup <ArrowUpRight size={19} />
        </button>
        <p>Pricing and availability are confirmed by our team.</p>
      </section>
    </main>
  );
}
