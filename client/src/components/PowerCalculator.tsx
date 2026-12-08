import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BatteryCharging,
  Bike,
  Check,
  Coffee,
  Laptop,
  Lightbulb,
  Monitor,
  Smartphone,
  Sparkles,
  Sun,
  Zap,
} from "lucide-react";
import { useQuote } from "@/components/QuoteProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import "./PowerCalculator.css";

type LoadDevice = {
  id: string;
  name: string;
  detail: string;
  watts: number;
  dailyNote: string;
  Icon: typeof Smartphone;
};

const DEVICES: readonly LoadDevice[] = [
  {
    id: "phones",
    name: "10× Smartphones & Tablets",
    detail: "USB-A, USB-C & 20 W wireless pads",
    watts: 120,
    dailyNote: "Up to 95+ phone top-ups per day",
    Icon: Smartphone,
  },
  {
    id: "display",
    name: "17″ Smart Display & 40 W Audio",
    detail: "Built-in signage & Bluetooth sound",
    watts: 65,
    dailyNote: "Runs all day with solar input",
    Icon: Monitor,
  },
  {
    id: "ebikes",
    name: "2× E-Bike / E-Scooter Chargers",
    detail: "220 V AC / DC micromobility charging",
    watts: 320,
    dailyNote: "3–5 full battery recharges/day",
    Icon: Bike,
  },
  {
    id: "laptops",
    name: "4× Laptops & POS Terminals",
    detail: "Mobile work, ticketing & payments",
    watts: 210,
    dailyNote: "Continuous workday operation",
    Icon: Laptop,
  },
  {
    id: "lighting",
    name: "Outdoor LED Canopy Lighting",
    detail: "12 V DC / AC evening illumination",
    watts: 90,
    dailyNote: "12+ hours of evening shelter light",
    Icon: Lightbulb,
  },
  {
    id: "drones",
    name: "UAV / Drone Field Fast Charger",
    detail: "High-output field battery station",
    watts: 550,
    dailyNote: "Rapid turnaround for field flights",
    Icon: Zap,
  },
  {
    id: "catering",
    name: "Commercial Event / Catering Gear",
    detail: "High-draw 220 V AC appliances",
    watts: 850,
    dailyNote: "Peak load for pop-up hospitality",
    Icon: Coffee,
  },
] as const;

const PRESETS = [
  {
    label: "Pop-Up Event Hub",
    ids: ["phones", "display", "laptops", "lighting"],
    useCase: "Events & pop-ups",
  },
  {
    label: "E-Bike Charging Stop",
    ids: ["ebikes", "phones", "display"],
    useCase: "E-bike & scooter charging",
  },
  {
    label: "Off-Grid Field Team",
    ids: ["laptops", "phones", "drones"],
    useCase: "Off-grid work",
  },
] as const;

const NEST600_MAX_WATTS = 1200;
const NEST600_BATTERY_WH = 1200;
const NEST600_SOLAR_W = 600;

export default function PowerCalculator() {
  const reduced = usePrefersReducedMotion();
  const { openQuote } = useQuote();
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "phones",
    "display",
    "ebikes",
  ]);

  const toggleDevice = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const totalWatts = DEVICES.filter(device =>
    selectedIds.includes(device.id)
  ).reduce((sum, device) => sum + device.watts, 0);

  const loadPercent = Math.min(
    100,
    Math.round((totalWatts / NEST600_MAX_WATTS) * 100)
  );
  const isOverNest600 = totalWatts > NEST600_MAX_WATTS;

  // Effective daytime runtime factoring in stored 1,200 Wh + ~420 W average solar assist
  const netDrain = Math.max(85, totalWatts - Math.round(NEST600_SOLAR_W * 0.65));
  const estimatedHours =
    totalWatts === 0
      ? 0
      : Math.min(14, Math.max(1.2, +(NEST600_BATTERY_WH / netDrain).toFixed(1)));

  const recommendedModel =
    totalWatts <= 1200
      ? "GEP Nest 600"
      : totalWatts <= 3000
        ? "GEP Nest 1200"
        : "GEP Nest 3600";

  return (
    <section
      className="power-calc sales-wrap"
      aria-labelledby="power-calc-heading"
    >
      <div className="power-calc__aura" aria-hidden="true" />
      <div className="power-calc__header">
        <div>
          <span className="sales-eyebrow">
            <span className="signal-dot" /> INTERACTIVE LOAD SIMULATOR
          </span>
          <h2 id="power-calc-heading">
            See what GEP Nest 600
            <br />
            can power for you.
          </h2>
        </div>
        <p>
          Tap your everyday devices below to test real-world load against Nest
          600’s <strong>1,200 W protected output</strong> and{" "}
          <strong>600 W solar harvest</strong> — or see when to scale up to Nest
          1200 and 3600.
        </p>
      </div>

      <div className="power-calc__presets" role="group" aria-label="Load presets">
        <span className="sales-mono">QUICK SCENARIOS:</span>
        {PRESETS.map(preset => {
          const isActive =
            preset.ids.length === selectedIds.length &&
            preset.ids.every(id => selectedIds.includes(id));
          return (
            <button
              key={preset.label}
              type="button"
              className={`power-calc__preset-btn${isActive ? " is-active" : ""}`}
              onClick={() => setSelectedIds([...preset.ids])}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div className="power-calc__grid">
        <div
          className="power-calc__devices"
          role="group"
          aria-label="Select connected devices"
        >
          {DEVICES.map(({ id, name, detail, watts, dailyNote, Icon }) => {
            const active = selectedIds.includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                className={`power-calc__device${active ? " is-selected" : ""}`}
                onClick={() => toggleDevice(id)}
              >
                <span className="power-calc__device-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.7} />
                </span>
                <span className="power-calc__device-copy">
                  <strong>{name}</strong>
                  <small>{detail}</small>
                  <span className="power-calc__device-note">{dailyNote}</span>
                </span>
                <span className="power-calc__device-meta">
                  <span className="power-calc__watt-pill">{watts} W</span>
                  <span className="power-calc__check" aria-hidden="true">
                    <Check size={15} strokeWidth={2.5} />
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <aside
          className={`power-calc__meter${isOverNest600 ? " is-over" : ""}`}
          aria-live="polite"
        >
          <div className="power-calc__meter-top">
            <span className="sales-mono">
              {isOverNest600
                ? "HEAVY SITE LOAD DETECTED"
                : "NEST 600 LIVE OUTPUT METER"}
            </span>
            <span
              className={`power-calc__status-badge${
                isOverNest600 ? " is-scaleup" : " is-ready"
              }`}
            >
              <Sparkles size={13} aria-hidden="true" />
              {isOverNest600 ? `Best fit: ${recommendedModel}` : "Nest 600 Ready"}
            </span>
          </div>

          <div className="power-calc__readout">
            <div>
              <span className="sales-mono">COMBINED LOAD</span>
              <strong>
                {totalWatts.toLocaleString()}
                <small>
                  {" "}
                  / {NEST600_MAX_WATTS.toLocaleString()} W
                </small>
              </strong>
            </div>
            <div>
              <span className="sales-mono">DAYTIME RUNTIME</span>
              <strong>
                {totalWatts === 0
                  ? "Standby"
                  : isOverNest600
                    ? "Scale up"
                    : estimatedHours >= 12
                      ? "All day"
                      : `~${estimatedHours} hrs`}
              </strong>
            </div>
          </div>

          <div className="power-calc__bar-track" aria-hidden="true">
            <motion.div
              className="power-calc__bar-fill"
              initial={false}
              animate={{ width: `${loadPercent}%` }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 180, damping: 24 }
              }
            />
          </div>

          <div className="power-calc__bar-labels sales-mono">
            <span>0 W</span>
            <span>600 W SOLAR INPUT</span>
            <span>1,200 W MAX</span>
          </div>

          <div className="power-calc__highlights">
            <div>
              <Sun size={18} aria-hidden="true" />
              <span>
                <strong>Up to 600 W solar recharge</strong> continuously tops up
                the 1,200 Wh battery during daylight hours.
              </span>
            </div>
            <div>
              <BatteryCharging size={18} aria-hidden="true" />
              <span>
                <strong>{selectedIds.length} active load groups</strong>{" "}
                connected across USB-A, USB-C, wireless, 12 V DC and 220 V AC.
              </span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isOverNest600 ? (
              <motion.div
                key="scaleup"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                className="power-calc__recommendation"
              >
                <p>
                  Your selected load (<strong>{totalWatts} W</strong>) exceeds
                  Nest 600’s 1,200 W protected rating. Step up to{" "}
                  <strong>{recommendedModel}</strong> (up to{" "}
                  {recommendedModel === "GEP Nest 1200"
                    ? "3,000 W continuous / 4 kWh"
                    : "4,000 W continuous / 10 kWh"}
                  ) or trim a high-draw appliance for Nest 600.
                </p>
                <div className="power-calc__actions">
                  <button
                    type="button"
                    className="sales-button"
                    onClick={() => openQuote({ product: recommendedModel })}
                  >
                    Enquire about {recommendedModel.replace("GEP ", "")}{" "}
                    <ArrowUpRight size={18} />
                  </button>
                  <Link
                    href={
                      recommendedModel === "GEP Nest 1200"
                        ? "/gep-nest-1200"
                        : "/gep-nest-3600"
                    }
                    className="sales-button secondary light"
                  >
                    View {recommendedModel.replace("GEP ", "")} specs
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="nest600"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                className="power-calc__recommendation"
              >
                <p>
                  <strong>GEP Nest 600 handles this setup effortlessly</strong>{" "}
                  — deploys in under 10 minutes with zero fixed wiring.
                </p>
                <div className="power-calc__actions">
                  <button
                    type="button"
                    className="sales-button"
                    onClick={() =>
                      openQuote({
                        product: "GEP Nest 600",
                        useCase: "Events & pop-ups",
                      })
                    }
                  >
                    Quote this Nest 600 setup <ArrowUpRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </div>
    </section>
  );
}
