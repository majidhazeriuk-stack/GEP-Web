import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type PageHeroProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  backLink?: { href: string; label: string };
};

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  backLink,
}: PageHeroProps) {
  const reduced = usePrefersReducedMotion();
  return (
    <section className="page-hero">
      <div className="page-hero__aura" aria-hidden="true">
        <span className="page-hero__grid" />
        <span className="page-hero__orb page-hero__orb--green" />
        <span className="page-hero__orb page-hero__orb--canopy" />
        <span className="page-hero__orb page-hero__orb--accent" />
      </div>
      <div className="section-wrap page-hero__inner">
        <nav className="page-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          {backLink && (
            <>
              <Link href={backLink.href}>{backLink.label}</Link>
              <ChevronRight size={14} />
            </>
          )}
          <span aria-current="page">{title}</span>
        </nav>
        <motion.div
          initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && (
            <span className="eyebrow page-hero__eyebrow">
              <span className="signal-dot" />
              {eyebrow}
            </span>
          )}
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
