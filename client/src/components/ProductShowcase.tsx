import { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  type MotionValue,
  useAnimationControls,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  BatteryCharging,
  Monitor,
  Play,
  Plus,
  PlugZap,
  Sun,
  X,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import ProductModel3D from "./ProductModel3D";
import ProductWobble from "./ProductWobble";
import "./ProductShowcase.css";

const featureOrder = ["screen", "charging", "solar"] as const;

type FeatureId = (typeof featureOrder)[number];

type ProductShowcaseProps = {
  scrollProgress: MotionValue<number>;
  onPlay: () => void;
};

const featureDetails: Record<
  FeatureId,
  { title: string; description: string }
> = {
  screen: {
    title: "17-inch smart display",
    description:
      "A built-in display for advertising and monitoring, designed to give your project a clear place to be seen.",
  },
  charging: {
    title: "Charging & stored power",
    description:
      "USB-A, USB-C, wireless charging and 220 V AC sit within 1,200 W protected output, with 1,200 Wh of storage.",
  },
  solar: {
    title: "Solar power, when conditions allow",
    description:
      "Generate up to 600 W from solar in suitable conditions. Actual output depends on site, weather and available daylight.",
  },
};

export default function ProductShowcase({
  scrollProgress,
  onPlay,
}: ProductShowcaseProps) {
  const reduced = usePrefersReducedMotion();
  const detailPanelId = useId();
  const detailHeadingId = useId();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(pointerX, { stiffness: 120, damping: 25 });
  const rotateY = useSpring(pointerY, { stiffness: 120, damping: 25 });
  const scrollY = useTransform(scrollProgress, [0, 1], [0, 70]);
  const scrollRotate = useTransform(scrollProgress, [0, 1], [-3, 5]);
  const productControls = useAnimationControls();
  const interactionSequence = useRef(0);
  const lastDetailOpener = useRef<HTMLButtonElement | null>(null);
  const pressOrigin = useRef<{ x: number; y: number } | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<FeatureId | null>(
    null
  );
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (!reduced) return;

    interactionSequence.current += 1;
    pointerX.set(0);
    pointerY.set(0);
    productControls.stop();
    productControls.set({
      scale: 1,
      rotate: 0,
      filter: "drop-shadow(0 0 0 #20221f00)",
    });
  }, [pointerX, pointerY, productControls, reduced]);

  const showFeature = (feature: FeatureId, opener: HTMLButtonElement) => {
    lastDetailOpener.current = opener;
    setSelectedFeature(feature);
    setBurstKey(key => key + 1);
  };

  const toggleFeature = (feature: FeatureId, opener: HTMLButtonElement) => {
    if (selectedFeature === feature) {
      setSelectedFeature(null);
      return;
    }

    showFeature(feature, opener);
  };

  const closeDetails = () => {
    setSelectedFeature(null);
    window.requestAnimationFrame(() => lastDetailOpener.current?.focus());
  };

  const playProductPop = () => {
    if (reduced) return;

    const sequence = ++interactionSequence.current;
    productControls.stop();
    void productControls
      .start({
        scale: 1.09,
        rotate: 8,
        filter: "drop-shadow(0 24px 18px #20221f42)",
        transition: { type: "spring", stiffness: 620, damping: 19, mass: 0.55 },
      })
      .then(() => {
        if (interactionSequence.current !== sequence) return;
        void productControls.start({
          scale: 1,
          rotate: 0,
          filter: "drop-shadow(0 0 0 #20221f00)",
          transition: {
            type: "spring",
            stiffness: 420,
            damping: 20,
            mass: 0.65,
          },
        });
      });
  };

  const handleProductClick = (opener: HTMLButtonElement) => {
    const currentIndex = selectedFeature
      ? featureOrder.indexOf(selectedFeature)
      : -1;
    const nextFeature = featureOrder[(currentIndex + 1) % featureOrder.length];

    showFeature(nextFeature, opener);
    playProductPop();
  };

  // The 3D canvas uses drag-to-rotate, so a pointer that travelled before
  // release is an orbit gesture, not a request to cycle the feature focus.
  const DRAG_THRESHOLD_PX = 8;

  const handleProductPointerDown = (event: React.PointerEvent) => {
    pressOrigin.current = { x: event.clientX, y: event.clientY };
  };

  const handleProductButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    const origin = pressOrigin.current;
    pressOrigin.current = null;

    if (origin) {
      const travelled = Math.hypot(
        event.clientX - origin.x,
        event.clientY - origin.y
      );
      if (travelled > DRAG_THRESHOLD_PX) return;
    }

    handleProductClick(event.currentTarget);
  };

  return (
    <motion.div
      className={`hero-product-stage product-showcase${selectedFeature ? " has-feature-details" : ""}`}
      initial={{ opacity: reduced ? 1 : 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={event => {
        if (reduced || event.pointerType !== "mouse") return;

        const box = event.currentTarget.getBoundingClientRect();
        pointerX.set((0.5 - (event.clientY - box.top) / box.height) * 6);
        pointerY.set(((event.clientX - box.left) / box.width - 0.5) * 6);
      }}
      onPointerLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
      onKeyDown={event => {
        if (event.key !== "Escape" || !selectedFeature) return;
        event.preventDefault();
        closeDetails();
      }}
    >
      <span className="stage-model sales-mono">GEP / NEST 600</span>
      <span className="product-showcase__hint sales-mono">TAP TO EXPLORE</span>
      <div className="stage-disc" />
      <span className="stage-number" aria-hidden="true">
        600
      </span>

      <motion.div
        className="product-showcase__scroll-layer"
        style={{ y: reduced ? 0 : scrollY, rotate: reduced ? 0 : scrollRotate }}
      >
        <motion.div
          className="product-showcase__tilt-layer"
          style={reduced ? { rotateX: 0, rotateY: 0 } : { rotateX, rotateY }}
        >
          <div className="product-showcase__product-wrap">
            <ProductWobble reduced={reduced}>
              <motion.button
                type="button"
                className="product-showcase__product-control"
                aria-label="Explore product features"
                aria-expanded={Boolean(selectedFeature)}
                aria-controls={detailPanelId}
                animate={productControls}
                onPointerDown={handleProductPointerDown}
                onClick={handleProductButtonClick}
              >
                <ProductModel3D alt="GEP Nest 600 portable solar energy unit with built-in screen and charging ports" />
              </motion.button>
            </ProductWobble>
            {!reduced && burstKey > 0 && (
              <motion.span
                key={burstKey}
                className="product-showcase__burst"
                aria-hidden="true"
                style={{ x: "-50%", y: "-50%" }}
                initial={{ opacity: 0.76, scale: 0.68 }}
                animate={{ opacity: 0, scale: 1.35 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </div>
        </motion.div>
      </motion.div>

      <button
        type="button"
        className={`product-showcase__hotspot product-showcase__hotspot--screen${
          selectedFeature === "screen" ? " is-active" : ""
        }`}
        aria-label="Explore smart display"
        aria-expanded={selectedFeature === "screen"}
        aria-controls={detailPanelId}
        onClick={event => toggleFeature("screen", event.currentTarget)}
      >
        <Plus size={15} strokeWidth={2.4} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`product-showcase__hotspot product-showcase__hotspot--charging${
          selectedFeature === "charging" ? " is-active" : ""
        }`}
        aria-label="Explore charging ports"
        aria-expanded={selectedFeature === "charging"}
        aria-controls={detailPanelId}
        onClick={event => toggleFeature("charging", event.currentTarget)}
      >
        <Plus size={15} strokeWidth={2.4} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`product-showcase__hotspot product-showcase__hotspot--solar${
          selectedFeature === "solar" ? " is-active" : ""
        }`}
        aria-label="Explore solar power"
        aria-expanded={selectedFeature === "solar"}
        aria-controls={detailPanelId}
        onClick={event => toggleFeature("solar", event.currentTarget)}
      >
        <Plus size={15} strokeWidth={2.4} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="product-callout callout-solar product-showcase__callout"
        aria-label="Explore solar power"
        aria-expanded={selectedFeature === "solar"}
        aria-controls={detailPanelId}
        onClick={event => toggleFeature("solar", event.currentTarget)}
      >
        <Sun size={17} aria-hidden="true" />
        <span>
          <strong>600 W</strong>
          <small>SOLAR GENERATION</small>
        </span>
      </button>
      <button
        type="button"
        className="product-callout callout-battery product-showcase__callout"
        aria-label="Explore charging ports and energy storage"
        aria-expanded={selectedFeature === "charging"}
        aria-controls={detailPanelId}
        onClick={event => toggleFeature("charging", event.currentTarget)}
      >
        <BatteryCharging size={18} aria-hidden="true" />
        <span>
          <strong>1,200 Wh</strong>
          <small>ENERGY STORAGE</small>
        </span>
      </button>

      <div
        className="product-showcase__live-status"
        aria-live="polite"
        aria-atomic="true"
      >
        {selectedFeature
          ? `${featureDetails[selectedFeature].title}. ${featureDetails[selectedFeature].description}`
          : ""}
      </div>

      {selectedFeature && (
        <motion.div
          className="product-showcase__selected-glow"
          aria-hidden="true"
          key={selectedFeature}
          style={{ x: "-50%", y: "-50%" }}
          initial={reduced ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduced ? 0 : 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      )}

      <AnimatePresence initial={false}>
        {selectedFeature && (
          <motion.section
            id={detailPanelId}
            className="product-showcase__detail-panel"
            role="region"
            aria-labelledby={detailHeadingId}
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{
              duration: reduced ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div>
              <span
                className="product-showcase__detail-icon"
                aria-hidden="true"
              >
                {selectedFeature === "screen" && <Monitor size={15} />}
                {selectedFeature === "charging" && <PlugZap size={15} />}
                {selectedFeature === "solar" && <Sun size={15} />}
              </span>
              <h3 id={detailHeadingId}>
                {featureDetails[selectedFeature].title}
              </h3>
              <p>{featureDetails[selectedFeature].description}</p>
            </div>
            <button
              type="button"
              className="product-showcase__close"
              aria-label="Close feature details"
              onClick={closeDetails}
            >
              <X size={15} aria-hidden="true" />
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="stage-bottom product-showcase__stage-bottom">
        <span className="sales-mono product-showcase__instruction">
          TAP A FEATURE POINT OR THE PRODUCT.
        </span>
        <button
          type="button"
          className="product-showcase__demo-button"
          onClick={onPlay}
        >
          <Play size={13} fill="currentColor" aria-hidden="true" />
          Watch the product demo
        </button>
      </div>
    </motion.div>
  );
}
