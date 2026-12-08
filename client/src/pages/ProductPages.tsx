import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  BatteryCharging,
  Download,
  ExternalLink,
  Monitor,
  Plus,
  Sparkles,
  Speaker,
  Sun,
  Zap,
} from "lucide-react";
import { Link } from "wouter";
import ImageGallery from "@/components/ImageGallery";
import CountUp from "@/components/CountUp";
import PowerCalculator from "@/components/PowerCalculator";
import ProductLineup from "@/components/ProductLineup";
import { useQuote, type ProductId } from "@/components/QuoteProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { assets } from "@/lib/assets";
import { pageAssets } from "@/lib/pageAssets";
import { salesAssets } from "@/lib/salesAssets";
import "./ProductPages.css";

type ProductTab = "overview" | "specifications" | "resources";

const productRoute = "/product/gep-nest-600";
const productGallery = [assets.product, ...pageAssets.nest600];

const specifications = [
  ["Solar power", "600 W maximum"],
  ["Protected output", "1,200 W"],
  ["Battery", "1,200 Wh · 12 V"],
  ["Voltages", "12 V DC · 5 V DC · 220 V AC"],
  [
    "Ports",
    "2 × USB-A · 2 × USB-C · 40 W · 20 W wireless · 12 V XT90 · 220 V AC",
  ],
  ["Weight", "55 kg with solar panels · 30 kg without panels"],
  ["Dimensions, undeployed", "55 × 60 × 110 cm"],
  ["Display", "17-inch display"],
  ["Speakers", "40 W speakers"],
  ["Setup", "Under 10 minutes"],
] as const;

const featurePoints = [
  {
    Icon: Sun,
    title: "Solar, stored",
    copy: "Generate and store energy in one compact, independently deployable unit.",
  },
  {
    Icon: Zap,
    title: "Ready for devices",
    copy: "Connect everyday equipment through a considered range of power and charging ports.",
  },
  {
    Icon: Monitor,
    title: "Visible by design",
    copy: "A 17-inch display makes the Nest a useful point of information in shared spaces.",
  },
  {
    Icon: Speaker,
    title: "Made to gather",
    copy: "40 W speakers help turn a practical utility into a point of connection.",
  },
] as const;

const resourceLinks = [
  {
    label: "GEP Nest 600 pitch PDF",
    meta: "Product overview",
    href: "https://gepinnovation.com/wp-content/uploads/2026/01/GEP-Nest-V11-Pitch-_-VK-202601-1.pdf",
    Icon: Download,
  },
  {
    label: "GEP poster collection PDF",
    meta: "Product materials",
    href: "https://gepinnovation.com/wp-content/uploads/2026/02/All-posters-1.pdf",
    Icon: Download,
  },
  {
    label: "Watch the Nest 600 clip",
    meta: "Product video",
    href: "https://gepinnovation.com/wp-content/uploads/2026/07/GEP_nest_600_clip_25MB.mp4",
    Icon: ExternalLink,
  },
] as const;

function useReveal() {
  const reducedMotion = usePrefersReducedMotion();

  return {
    initial: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: {
      duration: reducedMotion ? 0 : 0.58,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };
}

function QuoteButton({
  className = "",
  product = "GEP Nest 600",
}: {
  className?: string;
  product?: ProductId;
}) {
  const { openQuote } = useQuote();

  return (
    <button
      type="button"
      className={`sales-button ${className}`.trim()}
      onClick={() => openQuote({ product })}
    >
      Request a quote <ArrowUpRight size={18} aria-hidden="true" />
    </button>
  );
}

function ProductTabs({
  activeTab,
  onChange,
}: {
  activeTab: ProductTab;
  onChange: (tab: ProductTab) => void;
}) {
  const tabs: Array<{ id: ProductTab; label: string }> = [
    { id: "overview", label: "Overview" },
    { id: "specifications", label: "Specifications" },
    { id: "resources", label: "Resources" },
  ];

  return (
    <div
      className="sales-tabs"
      role="tablist"
      aria-label="GEP Nest 600 details"
    >
      {tabs.map(tab => (
        <button
          key={tab.id}
          id={`nest600-tab-${tab.id}`}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`nest600-panel-${tab.id}`}
          tabIndex={activeTab === tab.id ? 0 : -1}
          className={activeTab === tab.id ? "is-active" : ""}
          onClick={() => onChange(tab.id)}
          onKeyDown={event => {
            const index = tabs.findIndex(item => item.id === tab.id);
            let next = index;
            if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
            else if (event.key === "ArrowLeft")
              next = (index + tabs.length - 1) % tabs.length;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = tabs.length - 1;
            else return;
            event.preventDefault();
            onChange(tabs[next].id);
            document.getElementById(`nest600-tab-${tabs[next].id}`)?.focus();
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

function ProductDetails({
  activeTab,
  onChange,
}: {
  activeTab: ProductTab;
  onChange: (tab: ProductTab) => void;
}) {
  const [faqOpen, setFaqOpen] = useState(false);
  const reveal = useReveal();

  return (
    <section
      id="specifications"
      className="sales-details sales-wrap"
      aria-label="GEP Nest 600 product details"
    >
      <motion.div {...reveal} className="sales-details-heading">
        <span className="sales-eyebrow">IN THE FIELD</span>
        <h2>Compact on the move. Considered in every connection.</h2>
      </motion.div>

      <ProductTabs activeTab={activeTab} onChange={onChange} />

      {activeTab === "overview" && (
        <motion.div
          {...reveal}
          id="nest600-panel-overview"
          role="tabpanel"
          aria-labelledby="nest600-tab-overview"
          className="sales-tab-panel sales-overview-panel"
        >
          <div className="sales-overview-lede">
            <p className="sales-mono">A MOBILE POWER POINT</p>
            <p>
              GEP Nest 600 brings solar generation, battery storage, charging
              and shelter together in a portable platform. It is made for the
              places that need flexible energy without a fixed connection.
            </p>
          </div>
          <div className="sales-feature-grid">
            {featurePoints.map(({ Icon, title, copy }) => (
              <article key={title} className="sales-feature-card">
                <Icon size={24} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === "specifications" && (
        <motion.div
          {...reveal}
          id="nest600-panel-specifications"
          role="tabpanel"
          aria-labelledby="nest600-tab-specifications"
          className="sales-tab-panel sales-specifications-panel"
        >
          <div className="sales-spec-intro">
            <span className="sales-mono">VERIFIED SPECIFICATION</span>
            <p>Everything required to understand the Nest 600 at a glance.</p>
          </div>
          <div className="sales-table-wrap" tabIndex={0}>
            <table className="sales-specification-table">
              <caption>GEP Nest 600 specifications</caption>
              <tbody>
                {specifications.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {activeTab === "resources" && (
        <motion.div
          {...reveal}
          id="nest600-panel-resources"
          role="tabpanel"
          aria-labelledby="nest600-tab-resources"
          className="sales-tab-panel sales-resources-panel"
        >
          <div className="sales-resource-grid">
            {resourceLinks.map(({ label, meta, href, Icon }) => (
              <a
                key={label}
                className="sales-resource-card"
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="sales-mono">{meta}</span>
                <strong>{label}</strong>
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="sales-faq">
            <button
              type="button"
              aria-expanded={faqOpen}
              aria-controls="nest600-faq-answer"
              onClick={() => setFaqOpen(open => !open)}
            >
              <span>Need help choosing a configuration?</span>
              <Plus size={20} aria-hidden="true" />
            </button>
            {faqOpen && (
              <p id="nest600-faq-answer">
                Tell our team about your location, use case and power
                requirements. We will help you understand whether GEP Nest 600,
                Nest 1200 or Nest 3600 is the right fit.
              </p>
            )}
          </div>
        </motion.div>
      )}
    </section>
  );
}

export function Nest600Page() {
  const reveal = useReveal();
  const reducedMotion = usePrefersReducedMotion();
  const [activeTab, setActiveTab] = useState<ProductTab>("overview");

  useEffect(() => {
    const activateSpecifications = () => {
      if (window.location.hash === "#specifications") {
        setActiveTab("specifications");
      }
    };

    activateSpecifications();
    window.addEventListener("hashchange", activateSpecifications);
    return () =>
      window.removeEventListener("hashchange", activateSpecifications);
  }, []);

  function showSpecifications() {
    setActiveTab("specifications");
  }

  return (
    <div className="sales-product">
      <main id="main-content">
        <section
          className="sales-hero sales-wrap"
          aria-labelledby="nest600-title"
        >
          <div className="product-hero-aura" aria-hidden="true">
            <span className="product-hero-aura__grid" />
            <span className="product-hero-aura__orb product-hero-aura__orb--green" />
            <span className="product-hero-aura__orb product-hero-aura__orb--canopy" />
          </div>

          <motion.div
            className="sales-hero-media"
            initial={{
              opacity: reducedMotion ? 1 : 0,
              scale: reducedMotion ? 1 : 0.97,
            }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.72,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="sales-product-stage">
              <span className="sales-stage-index sales-mono">
                01 / FLAGSHIP NEST 600
              </span>
              <span className="sales-stage-glow" aria-hidden="true" />
              <span className="sales-stage-orbit" aria-hidden="true" />
              <span
                className="sales-stage-orbit sales-stage-orbit--inner"
                aria-hidden="true"
              />
              <motion.img
                className="sales-product-cutout"
                src={salesAssets.productCutoutTight}
                alt="GEP Nest 600 portable solar power station"
                width="996"
                height="906"
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        y: [0, -8, 0],
                      }
                }
                transition={
                  reducedMotion
                    ? undefined
                    : {
                        duration: 5.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
              />
              <div
                className="sales-stage-badge sales-stage-badge--solar"
                aria-hidden="true"
              >
                <Sun size={17} />
                <div>
                  <strong>600 W</strong>
                  <small>SOLAR ARRAY</small>
                </div>
              </div>
              <div
                className="sales-stage-badge sales-stage-badge--battery"
                aria-hidden="true"
              >
                <BatteryCharging size={18} />
                <div>
                  <strong>1,200 Wh</strong>
                  <small>STORAGE + AC/USB</small>
                </div>
              </div>
            </div>
            <div className="sales-gallery-shell">
              <p className="sales-mono">FIELD VIEWS</p>
              <ImageGallery images={productGallery} alt="GEP Nest 600 in use" />
            </div>
          </motion.div>

          <motion.div {...reveal} className="sales-hero-copy">
            <span className="sales-eyebrow sales-eyebrow--pill">
              <Sparkles size={13} aria-hidden="true" /> PORTABLE SOLAR POWER ·
              FLAGSHIP
            </span>
            <h1 id="nest600-title">GEP Nest 600</h1>
            <p className="sales-hero-intro">
              Independent solar power, storage and device charging — designed to
              travel to the places people gather.
            </p>
            <p>
              A compact, modular unit that creates a practical power point and
              sheltered stop for micromobility, events and mobile work.
            </p>

            <dl
              className="sales-stat-row"
              aria-label="GEP Nest 600 key statistics"
            >
              <div>
                <dt>Solar power</dt>
                <dd>
                  <CountUp value={600} />W
                </dd>
              </div>
              <div>
                <dt>Battery</dt>
                <dd>
                  <CountUp value={1200} />
                  Wh
                </dd>
              </div>
              <div>
                <dt>Setup</dt>
                <dd>
                  <CountUp value={10} prefix="<" /> min
                </dd>
              </div>
            </dl>

            <div className="sales-hero-actions">
              <QuoteButton />
              <a
                href="#specifications"
                className="sales-button secondary"
                onClick={showSpecifications}
              >
                View specifications{" "}
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            </div>
            <p className="sales-availability-note sales-mono">
              Pricing and availability confirmed by our team.
            </p>
          </motion.div>
        </section>

        <div className="sales-product-bar" aria-label="GEP Nest 600 actions">
          <div className="sales-wrap">
            <span>
              <strong>GEP Nest 600</strong>
              <span className="sales-bar-detail">
                Portable solar power station · 600 W / 1,200 Wh
              </span>
            </span>
            <div>
              <a href="#specifications" onClick={showSpecifications}>
                Specifications
              </a>
              <QuoteButton className="compact" />
            </div>
          </div>
        </div>

        <ProductDetails activeTab={activeTab} onChange={setActiveTab} />

        <PowerCalculator />

        <ProductLineup currentProduct="GEP Nest 600" />

        <motion.section {...reveal} className="sales-cta-band">
          <div className="sales-wrap">
            <div>
              <span className="sales-eyebrow">PLAN A DEPLOYMENT</span>
              <h2>Bring independent power to your next location.</h2>
            </div>
            <QuoteButton className="secondary light" />
          </div>
        </motion.section>
      </main>
    </div>
  );
}

export function ProductPage() {
  return <Nest600Page />;
}

export function SolarStationsPage() {
  const reveal = useReveal();

  return (
    <div className="sales-catalog">
      <main id="main-content">
        <section
          className="sales-catalog-hero sales-wrap"
          aria-labelledby="solar-stations-title"
        >
          <div className="product-hero-aura" aria-hidden="true">
            <span className="product-hero-aura__grid" />
            <span className="product-hero-aura__orb product-hero-aura__orb--green" />
            <span className="product-hero-aura__orb product-hero-aura__orb--canopy" />
          </div>

          <motion.div {...reveal} className="sales-catalog-heading">
            <span className="sales-eyebrow">PRODUCT CATALOGUE / SOLAR LINEUP</span>
            <h1 id="solar-stations-title">Solar power stations</h1>
            <p>
              Portable energy hardware, made to create more useful power points
              in the real world — from our flagship wheeled Nest 600 to our
              towable Nest 1200 and unfolding Nest 3600 shelter.
            </p>
            <nav aria-label="Shop navigation" className="sales-catalog-nav">
              <Link href="/">Home</Link>
              <Link href={productRoute}>GEP Nest 600</Link>
              <Link href="/gep-nest-1200">GEP Nest 1200</Link>
              <Link href="/gep-nest-3600">GEP Nest 3600</Link>
              <Link href="/applications">Applications</Link>
            </nav>
          </motion.div>

          <motion.article
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.1 }}
            className="sales-catalog-card"
          >
            <Link
              href={productRoute}
              className="sales-catalog-image"
              aria-label="Explore GEP Nest 600"
            >
              <span className="sales-mono">01 / FLAGSHIP · GEP NEST 600</span>
              <span className="sales-stage-glow" aria-hidden="true" />
              <img
                src={salesAssets.productCutoutTight}
                alt="GEP Nest 600 portable solar power station"
                width="996"
                height="906"
              />
            </Link>
            <div className="sales-catalog-copy">
              <span className="sales-eyebrow">READY FOR DEPLOYMENT</span>
              <h2>GEP Nest 600</h2>
              <p>
                A portable, solar-powered smart energy unit that unites 600 W
                solar generation, 1,200 Wh storage, multi-port charging, a 17″
                display and shelter.
              </p>
              <div className="sales-hero-actions">
                <QuoteButton />
                <Link href={productRoute} className="sales-button secondary">
                  Explore product <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.article>
        </section>

        <ProductLineup />
      </main>
    </div>
  );
}
