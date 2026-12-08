import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpRight, Leaf, Sun, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import TeamSection from "@/components/TeamSection";
import { useQuote } from "@/components/QuoteProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { assets } from "@/lib/assets";

export default function About() {
  const reduced = usePrefersReducedMotion();
  const { openQuote } = useQuote();

  const reveal = (delay = 0) => ({
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: {
      duration: reduced ? 0 : 0.62,
      delay: reduced ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Our story & mission"
        title="About us"
        subtitle="Green Energy & Power. A shared vision for a sustainable world."
      />
      <div className="inner-page-sheet">
        <section className="section-wrap about-intro">
          <motion.div {...reveal()}>
            <span className="eyebrow">GEP INNOVATION LTD.</span>
            <h2>
              Small steps.
              <br />
              Meaningful change.
            </h2>
            <p>
              GEP Innovation Ltd. is a UK company developing portable solar
              energy, micromobility and hybrid propulsion solutions. Our work
              brings together engineering and practical design to make clean,
              independent energy more accessible.
            </p>
            <p>
              From our flagship GEP Nest 600 smart energy unit to the towable
              Nest 1200, the Nest 3600 solar shelter and our future mobility and
              aviation projects, our focus is on useful innovations for a more
              sustainable world.
            </p>
            <span className="company-number">UK company number: 16623374</span>
            <Link className="text-link" href="/future-plans">
              Explore our future plans <ArrowUpRight size={18} />
            </Link>
          </motion.div>
          <motion.div {...reveal(0.12)} className="about-brand">
            <span className="about-brand__glow" aria-hidden="true" />
            <span className="about-brand__orbit" aria-hidden="true" />
            <img src={assets.logo} alt="GEP Innovation" />
            <span>Green Energy & Power</span>
          </motion.div>
        </section>
        <section className="section-wrap about-values" aria-label="Our focus">
          {[
            {
              Icon: Sun,
              title: "Renewable energy",
              text: "Practical solar-powered solutions for everyday energy needs — from 600 W portable hubs to 3.6 kWp solar shelters.",
            },
            {
              Icon: Users,
              title: "People and places",
              text: "Independent charging, digital displays and shelter designed around real life and shared public spaces.",
            },
            {
              Icon: Leaf,
              title: "Future innovation",
              text: "New ideas in portable solar tracking, station-based micromobility and more efficient hybrid propulsion.",
            },
          ].map(({ Icon, title, text }, index) => (
            <motion.article key={title} {...reveal(index * 0.1)}>
              <span className="about-values__icon" aria-hidden="true">
                <Icon size={28} strokeWidth={1.5} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </section>
        <TeamSection />
        <motion.section {...reveal()} className="section-wrap page-cta">
          <div>
            <h2>Let’s build a greener future.</h2>
            <p>Have a question, deployment project or opportunity to collaborate?</p>
          </div>
          <div className="page-cta__actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => openQuote()}
            >
              Request a quote <ArrowUpRight size={18} />
            </button>
            <Link className="secondary-button" href="/contact">
              Get in touch <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
