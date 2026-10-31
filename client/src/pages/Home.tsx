import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Sun,
  X,
  Plus,
  Minus,
  PlugZap,
  Monitor,
  MoveUpRight,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useQuote } from "@/components/QuoteProvider";
import UseCasesSection from "@/components/UseCasesSection";
import ProductShowcase from "@/components/ProductShowcase";
import PowerFlow from "@/components/PowerFlow";
import CountUp from "@/components/CountUp";
import "./SalesHome.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    Icon: Sun,
    label: "Generate & store",
    title: "Let the sun do the heavy lifting.",
    copy: "Up to 600 W of solar generation, paired with 1,200 Wh of battery storage. Turn daylight into independent power for the day ahead.",
    metric: "600",
    unit: "W SOLAR OUTPUT",
    note: "Maximum solar generation. Actual output depends on conditions.",
  },
  {
    Icon: PlugZap,
    label: "Plug in & connect",
    title: "One hub. Your everyday essentials.",
    copy: "USB-A, USB-C, wireless charging and AC power in one place. A flexible power point for your devices, e-bikes and scooters.",
    metric: "1,200",
    unit: "W PROTECTED OUTPUT",
    note: "Connected devices must stay within the unit’s supported output.",
  },
  {
    Icon: Monitor,
    label: "Show & share",
    title: "More than a place to plug in.",
    copy: "A 17-inch digital screen and 40 W Bluetooth speakers bring your space to life. Power your next idea and give it a place to be seen.",
    metric: "17",
    unit: "INCH SMART DISPLAY",
    note: "Built-in display for advertising, monitoring and interaction.",
  },
];
const faqs = [
  {
    q: "What can GEP Nest 600 power?",
    a: "The unit supports USB-A, USB-C, wireless charging, 12 V DC and 220 V AC output for compatible devices, e-bikes and scooters. The protected output is limited to 1,200 W, so your combined connected load needs to stay within this rating.",
  },
  {
    q: "Do I need a permanent installation?",
    a: "No fixed installation is needed for off-grid operation. The modular unit generates solar power and stores energy in its battery. It is designed to deploy in under 10 minutes.",
  },
  {
    q: "How portable is it?",
    a: "Nest 600 is a wheeled, transportable unit. It weighs 55 kg with solar panels or 30 kg without panels, and measures 55 × 60 × 110 cm when undeployed. Consider access and handling when planning your site.",
  },
  {
    q: "How much does it cost?",
    a: "Pricing and availability are confirmed directly by the GEP team. Request a quote with your use case and quantity so the team can discuss a suitable setup. No payment or order is placed through this site.",
  },
  {
    q: "What happens after I request a quote?",
    a: "Our guided form prepares a quote-request draft in your browser. You can open it in your email app, copy it or download it, then send it to the GEP team. Nothing is submitted automatically.",
  },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { openQuote } = useQuote();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const [selected, setSelected] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const videoRef = useRef<HTMLDialogElement>(null);
  const videoOpener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const dialog = videoRef.current;
    if (!dialog) return;
    if (videoOpen) {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.querySelector("video")?.pause();
      if (dialog.open) dialog.close();
      videoOpener.current?.focus();
    }
  }, [videoOpen]);
  const reveal = {
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: reduced ? 0 : 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };
  const active = features[selected];

  // Word-by-word reveal so the headline lands with the hero graphic.
  const headlineWord = (index: number) => ({
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : "0.42em" },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0 : 0.8,
      ease: EASE,
      delay: reduced ? 0 : 0.1 + index * 0.085,
    },
  });

  return (
    <main id="main-content" className="sales-home">
      <section className="sales-hero sales-wrap" ref={heroRef}>
        <div className="hero-aura" aria-hidden="true">
          <span className="hero-aura__grid" />
          <span className="hero-aura__orb hero-aura__orb--green" />
          <span className="hero-aura__orb hero-aura__orb--accent" />
        </div>
        <div className="sales-hero-copy">
          <motion.div
            initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.7 }}
          >
            <span className="sales-eyebrow hero-kicker">
              <span className="signal-dot" />
              INTRODUCING GEP NEST 600
            </span>
            <h1 aria-label="Power moves with you.">
              <span className="hero-title__line">
                <motion.span {...headlineWord(0)}>Power</motion.span>{" "}
                <motion.span {...headlineWord(1)}>moves</motion.span>{" "}
              </span>
              <span className="hero-title__line">
                <motion.span {...headlineWord(2)}>with</motion.span>{" "}
                <motion.span className="hero-title__accent" {...headlineWord(3)}>
                  you.
                </motion.span>
              </span>
            </h1>
            <p>
              Big ideas don’t always happen near a socket.
              <br />
              Meet the portable solar energy hub made for wherever your next
              idea takes you.
            </p>
            <div className="hero-actions">
              <button className="sales-button" onClick={() => openQuote()}>
                Find your power <ArrowUpRight size={20} />
              </button>
              <Link className="sales-button secondary" href="/gep-nest-600">
                Explore Nest 600 <ArrowRight size={19} />
              </Link>
            </div>
            <div className="hero-assurance">
              <Sun size={17} />
              SOLAR POWERED <span />
              NO FIXED INSTALLATION
            </div>
          </motion.div>
          <a className="hero-scroll sales-mono" href="#why-nest">
            SCROLL TO DISCOVER <ArrowDown size={14} />
          </a>
        </div>
        <ProductShowcase
          scrollProgress={scrollYProgress}
          onPlay={() => {
            videoOpener.current = document.activeElement as HTMLElement;
            setVideoOpen(true);
          }}
        />
      </section>
      <div
        className="sales-ticker"
        aria-label="Portable solar power, built to go places"
      >
        <div>
          {[0, 1].map(n => (
            <span key={n} aria-hidden={n === 1}>
              POWER YOUR POP-UP <i>+</i> TAKE CHARGING FURTHER <i>+</i> GO
              BEYOND THE SOCKET <i>+</i>
            </span>
          ))}
        </div>
      </div>
      <section className="sales-benefits sales-wrap" id="why-nest">
        <motion.div {...reveal} className="sales-section-heading">
          <span className="sales-eyebrow">
            SMALL FOOTPRINT. BIG POSSIBILITIES.
          </span>
          <h2>
            Everything you need.
            <br />
            One unit that goes with you.
          </h2>
          <p>
            Generation. Storage. Charging. Shelter.
            <br />
            Built together, so your plans don’t have to stay put.
          </p>
        </motion.div>
        <div className="benefit-stats">
          {[
            {
              value: 600,
              unit: "W",
              label: "Maximum solar generation",
            },
            {
              value: 1200,
              unit: "Wh",
              label: "Battery energy storage",
            },
            {
              value: 10,
              prefix: "<",
              unit: "min",
              label: "Ready to deploy",
            },
          ].map(({ value, unit, label, prefix }, i) => (
            <motion.div
              {...reveal}
              transition={{
                ...reveal.transition,
                delay: reduced ? 0 : i * 0.09,
              }}
              key={label}
            >
              <span className="sales-mono">0{i + 1} / BUILT IN</span>
              <strong>
                <CountUp value={value} prefix={prefix} />
                <small>{unit}</small>
              </strong>
              <p>{label}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <PowerFlow />
      <section className="sales-feature-section">
        <div className="sales-wrap feature-layout">
          <div>
            <span className="sales-eyebrow">MEET YOUR NEW POWER MOVE</span>
            <h2>
              One unit.
              <br />
              More possibility.
            </h2>
            <div
              className="feature-selectors"
              role="tablist"
              aria-label="Nest 600 features"
              aria-orientation="vertical"
            >
              {features.map(({ Icon, label }, i) => (
                <button
                  id={`feature-tab-${i}`}
                  role="tab"
                  aria-selected={selected === i}
                  aria-controls="feature-panel"
                  key={label}
                  onClick={() => setSelected(i)}
                  tabIndex={selected === i ? 0 : -1}
                  onKeyDown={event => {
                    let next = i;
                    if (event.key === "ArrowDown" || event.key === "ArrowRight")
                      next = (i + 1) % features.length;
                    else if (
                      event.key === "ArrowUp" ||
                      event.key === "ArrowLeft"
                    )
                      next = (i + features.length - 1) % features.length;
                    else if (event.key === "Home") next = 0;
                    else if (event.key === "End") next = features.length - 1;
                    else return;
                    event.preventDefault();
                    setSelected(next);
                    document.getElementById(`feature-tab-${next}`)?.focus();
                  }}
                >
                  <span className="sales-mono">0{i + 1}</span>
                  <Icon size={21} />
                  {label}
                  <ArrowUpRight size={18} />
                </button>
              ))}
            </div>
            <Link className="feature-detail-link" href="/gep-nest-600">
              Explore all specifications <ArrowRight size={17} />
            </Link>
          </div>
          <div
            className="feature-panel"
            id="feature-panel"
            role="tabpanel"
            aria-labelledby={`feature-tab-${selected}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: reduced ? 1 : 0 }}
                transition={{ duration: reduced ? 0 : 0.25 }}
              >
                <active.Icon size={35} strokeWidth={1.3} />
                <h3>{active.title}</h3>
                <p>{active.copy}</p>
                <div className="feature-metric">
                  <strong>{active.metric}</strong>
                  <span className="sales-mono">{active.unit}</span>
                </div>
                <small>{active.note}</small>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
      <UseCasesSection />
      <section className="sales-deploy sales-wrap">
        <motion.div {...reveal} className="sales-section-heading">
          <span className="sales-eyebrow">LESS SETUP. MORE DOING.</span>
          <h2>
            From packed up
            <br />
            to powered up.
          </h2>
          <p>
            Under 10 minutes to deploy.
            <br />
            Then get on with what you came to do.
          </p>
        </motion.div>
        <div className="deploy-steps">
          {[
            {
              title: "Roll it in.",
              text: "Bring the wheeled, compact unit to the place you need power.",
            },
            {
              title: "Open it up.",
              text: "Deploy the modular solar panels and find your place in the sun.",
            },
            {
              title: "Make it happen.",
              text: "Connect compatible devices and bring your next idea to life.",
            },
          ].map(({ title, text }, i) => (
            <motion.article
              {...reveal}
              transition={{
                ...reveal.transition,
                delay: reduced ? 0 : i * 0.12,
              }}
              key={title}
            >
              <span>0{i + 1}</span>
              <MoveUpRight size={26} />
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
        <Link className="sales-inline-link" href="/gep-nest-600">
          Get to know the details <ArrowRight size={17} />
        </Link>
      </section>
      <section className="sales-faq sales-wrap">
        <div>
          <span className="sales-eyebrow">
            GOOD QUESTIONS. STRAIGHT ANSWERS.
          </span>
          <h2>
            A little more
            <br />
            before you go.
          </h2>
          <Link className="sales-inline-link" href="/contact">
            Talk to a real person <ArrowUpRight size={17} />
          </Link>
        </div>
        <div>
          {faqs.map(({ q, a }, i) => (
            <article className={faqOpen === i ? "is-open" : ""} key={q}>
              <button
                aria-expanded={faqOpen === i}
                aria-controls={`faq-answer-${i}`}
                onClick={() => setFaqOpen(faqOpen === i ? null : i)}
              >
                {q}
                {faqOpen === i ? <Minus size={19} /> : <Plus size={19} />}
              </button>
              <div id={`faq-answer-${i}`} hidden={faqOpen !== i}>
                <p>{a}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="sales-closing sales-wrap">
        <span className="sales-eyebrow">YOUR NEXT IDEA. NOW POWERED.</span>
        <h2>
          Take power
          <br />
          <span>somewhere new.</span>
        </h2>
        <button className="sales-button" onClick={() => openQuote()}>
          Let’s find your setup <ArrowUpRight size={20} />
        </button>
        <p>
          No checkout. No commitment.
          <br />
          Just a conversation about what you need.
        </p>
      </section>
      <dialog
        className="demo-dialog"
        ref={videoRef}
        aria-label="GEP Nest 600 product demo"
        onCancel={() => setVideoOpen(false)}
        onClose={() => setVideoOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget) setVideoOpen(false);
        }}
      >
        <button
          className="demo-close"
          onClick={() => setVideoOpen(false)}
          aria-label="Close product demo"
        >
          <X size={23} />
        </button>
        <video
          controls
          playsInline
          preload="none"
          src="https://gepinnovation.com/wp-content/uploads/2026/07/GEP_nest_600_clip_25MB.mp4"
        />
        <p>GEP Nest 600 — product demonstration</p>
      </dialog>
    </main>
  );
}
