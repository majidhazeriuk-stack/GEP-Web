import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  Sparkles,
  Sun,
  Zap,
} from "lucide-react";
import { useQuote, type ProductId } from "@/components/QuoteProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { salesAssets } from "@/lib/salesAssets";
import { pageAssets } from "@/lib/pageAssets";
import "./ProductLineup.css";

type LineupItem = {
  id: ProductId;
  code: string;
  name: string;
  tagline: string;
  statusLabel: string;
  isFlagship: boolean;
  href: string;
  image: string;
  imageAlt: string;
  isCutout?: boolean;
  solarLabel: string;
  solarPercent: number;
  batteryLabel: string;
  batteryPercent: number;
  outputLabel: string;
  outputPercent: number;
  highlights: readonly string[];
  ctaLabel: string;
};

const LINEUP: readonly LineupItem[] = [
  {
    id: "GEP Nest 600",
    code: "01 / FLAGSHIP",
    name: "GEP Nest 600",
    tagline:
      "The wheeled portable solar kiosk with 17″ smart screen, 40 W audio and multi-port charging — ready to deploy in under 10 minutes.",
    statusLabel: "Ready for deployment",
    isFlagship: true,
    href: "/gep-nest-600",
    image: salesAssets.productCutoutTight,
    imageAlt: "GEP Nest 600 portable solar power station",
    isCutout: true,
    solarLabel: "600 W",
    solarPercent: 25,
    batteryLabel: "1.2 kWh",
    batteryPercent: 22,
    outputLabel: "1.2 kW",
    outputPercent: 30,
    highlights: [
      "USB-A, USB-C, 20 W wireless, 12 V DC & 220 V AC",
      "Built-in 17-inch digital display & 40 W Bluetooth speakers",
      "55 kg wheeled unit · deploys in under 10 minutes",
    ],
    ctaLabel: "Request a quote",
  },
  {
    id: "GEP Nest 1200",
    code: "02 / MOBILE TRAILER",
    name: "GEP Nest 1200",
    tagline:
      "A towable off-grid solar trailer with dual-axis sun tracking and 4 kWh storage for UAVs, e-mobility and remote sites.",
    statusLabel: "In development · Enquire now",
    isFlagship: false,
    href: "/gep-nest-1200",
    image: pageAssets.nest1200[0],
    imageAlt: "GEP Nest 1200 mobile off-grid energy platform",
    solarLabel: "1.2 kWp",
    solarPercent: 52,
    batteryLabel: "4 kWh",
    batteryPercent: 48,
    outputLabel: "3 kW",
    outputPercent: 65,
    highlights: [
      "Electric linear actuators track the sun through the day",
      "220–230 V AC, 12–60 V DC & 5 V USB multi-voltage output",
      "~200 kg folded trailer · towable by passenger vehicle",
    ],
    ctaLabel: "Register interest / Quote",
  },
  {
    id: "GEP Nest 3600",
    code: "03 / SOLAR SHELTER",
    name: "GEP Nest 3600",
    tagline:
      "An unfolding 3.6 kWp off-grid solar shelter with 10 kWh LiFePO₄ battery bank — built for EV charging and covered field workspaces.",
    statusLabel: "In development · Enquire now",
    isFlagship: false,
    href: "/gep-nest-3600",
    image: pageAssets.nest3600[0],
    imageAlt: "GEP Nest 3600 off-grid solar energy shelter",
    solarLabel: "3.6 kWp",
    solarPercent: 100,
    batteryLabel: "10 kWh",
    batteryPercent: 100,
    outputLabel: "4 / 6 kW",
    outputPercent: 100,
    highlights: [
      "Unfolds into a 5.5 × 2.5 × 2.5 m sheltered working & charging bay",
      "10 kWh LiFePO₄ storage · 4 kW continuous / 6 kW peak AC",
      "~400 kg folded towable unit for EV, drone & emergency sites",
    ],
    ctaLabel: "Register interest / Quote",
  },
] as const;

export default function ProductLineup({
  currentProduct,
}: {
  currentProduct?: ProductId;
}) {
  const reduced = usePrefersReducedMotion();
  const { openQuote } = useQuote();

  return (
    <section
      className="product-lineup sales-wrap"
      aria-labelledby="product-lineup-heading"
    >
      <div className="product-lineup__aura" aria-hidden="true" />
      <div className="product-lineup__header">
        <div>
          <span className="sales-eyebrow">
            <span className="signal-dot" /> THE GEP NEST PRODUCT FAMILY
          </span>
          <h2 id="product-lineup-heading">
            Three scales of independent
            <br />
            solar power.
          </h2>
        </div>
        <p>
          Start with our flagship <strong>GEP Nest 600</strong> portable solar
          hub for events, micromobility and pop-up sites — or explore{" "}
          <strong>Nest 1200</strong> and <strong>Nest 3600</strong> for
          trailer-scale and EV shelter deployments.
        </p>
      </div>

      <div className="product-lineup__grid">
        {LINEUP.map((item, index) => {
          const isCurrent = currentProduct === item.id;
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduced ? 0 : 0.6,
                delay: reduced ? 0 : index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`product-lineup__card${
                item.isFlagship ? " is-flagship" : ""
              }${isCurrent ? " is-current" : ""}`}
            >
              <div className="product-lineup__media">
                <div className="product-lineup__media-top">
                  <span className="sales-mono">{item.code}</span>
                  <span
                    className={`product-lineup__badge${
                      item.isFlagship ? " is-flagship" : " is-dev"
                    }`}
                  >
                    {item.isFlagship && (
                      <Sparkles size={12} aria-hidden="true" />
                    )}
                    {item.statusLabel}
                  </span>
                </div>
                <Link
                  href={item.href}
                  className={`product-lineup__img-wrap${
                    item.isCutout ? " is-cutout" : ""
                  }`}
                  aria-label={`Explore ${item.name}`}
                >
                  <span
                    className="product-lineup__img-glow"
                    aria-hidden="true"
                  />
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                  />
                </Link>
              </div>

              <div className="product-lineup__body">
                <h3>
                  <Link href={item.href}>{item.name}</Link>
                </h3>
                <p className="product-lineup__tagline">{item.tagline}</p>

                <div
                  className="product-lineup__bars"
                  aria-label={`${item.name} capacity overview`}
                >
                  <div className="product-lineup__bar-row">
                    <div className="product-lineup__bar-meta">
                      <span>
                        <Sun size={14} aria-hidden="true" /> Solar array
                      </span>
                      <strong>{item.solarLabel}</strong>
                    </div>
                    <div className="product-lineup__bar-track">
                      <motion.div
                        className="product-lineup__bar-fill"
                        initial={{ width: reduced ? `${item.solarPercent}%` : 0 }}
                        whileInView={{ width: `${item.solarPercent}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: reduced ? 0 : 0.8,
                          delay: reduced ? 0 : 0.15 + index * 0.1,
                        }}
                      />
                    </div>
                  </div>

                  <div className="product-lineup__bar-row">
                    <div className="product-lineup__bar-meta">
                      <span>
                        <BatteryCharging size={14} aria-hidden="true" /> Battery
                        storage
                      </span>
                      <strong>{item.batteryLabel}</strong>
                    </div>
                    <div className="product-lineup__bar-track">
                      <motion.div
                        className="product-lineup__bar-fill"
                        initial={{
                          width: reduced ? `${item.batteryPercent}%` : 0,
                        }}
                        whileInView={{ width: `${item.batteryPercent}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: reduced ? 0 : 0.8,
                          delay: reduced ? 0 : 0.22 + index * 0.1,
                        }}
                      />
                    </div>
                  </div>

                  <div className="product-lineup__bar-row">
                    <div className="product-lineup__bar-meta">
                      <span>
                        <Zap size={14} aria-hidden="true" /> Power output
                      </span>
                      <strong>{item.outputLabel}</strong>
                    </div>
                    <div className="product-lineup__bar-track">
                      <motion.div
                        className="product-lineup__bar-fill"
                        initial={{
                          width: reduced ? `${item.outputPercent}%` : 0,
                        }}
                        whileInView={{ width: `${item.outputPercent}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: reduced ? 0 : 0.8,
                          delay: reduced ? 0 : 0.3 + index * 0.1,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <ul className="product-lineup__highlights">
                  {item.highlights.map(point => (
                    <li key={point}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="product-lineup__actions">
                  <button
                    type="button"
                    className="sales-button"
                    onClick={() => openQuote({ product: item.id })}
                  >
                    {item.ctaLabel} <ArrowUpRight size={18} />
                  </button>
                  {!isCurrent && (
                    <Link href={item.href} className="sales-button secondary">
                      Explore {item.name.replace("GEP ", "")}{" "}
                      <ArrowRight size={17} />
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
