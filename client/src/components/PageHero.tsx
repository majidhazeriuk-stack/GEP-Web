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
      <div className="section-wrap">
        <nav className="page-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={12} />
          {backLink && (
            <>
              <Link href={backLink.href}>{backLink.label}</Link>
              <ChevronRight size={12} />
            </>
          )}
          <span aria-current="page">{title}</span>
        </nav>
        <motion.div
          initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.7 }}
        >
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
