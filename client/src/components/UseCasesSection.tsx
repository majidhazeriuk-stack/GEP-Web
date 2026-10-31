import { useState } from "react";
import {
  ArrowUpRight,
  Bike,
  CalendarDays,
  BriefcaseBusiness,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useQuote } from "@/components/QuoteProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { pageAssets } from "@/lib/pageAssets";

const stories = [
  {
    Icon: CalendarDays,
    label: "Events & pop-ups",
    title: "Your event. Fully connected.",
    description:
      "Bring device charging, sound and a digital display to the places people gather. Independent power, without a permanent installation.",
    image: pageAssets.nest600[2],
    alt: "GEP Nest 600 with solar panels deployed outdoors",
    tags: ["Mobile power", "Digital display", "Device charging"],
  },
  {
    Icon: Bike,
    label: "E-bike & scooter charging",
    title: "Make every stop a charging point.",
    description:
      "Create a solar-powered charging hub for e-bikes and scooters. A practical way to bring power and shelter to everyday journeys.",
    image: pageAssets.mobility[0],
    alt: "GEP electric bike designed for station-based charging",
    tags: ["Micromobility", "Solar charging", "Off-grid stations"],
  },
  {
    Icon: BriefcaseBusiness,
    label: "Off-grid work",
    title: "Take your workspace further.",
    description:
      "Keep essential devices connected at temporary sites and mobile workspaces. Solar generation and stored energy, in one transportable unit.",
    image: pageAssets.nest600[3],
    alt: "GEP Nest 600 solar panels and portable unit detail",
    tags: ["Mobile businesses", "Temporary sites", "USB & AC power"],
  },
];

export default function UseCasesSection() {
  const [selected, setSelected] = useState(0);
  const { openQuote } = useQuote();
  const reduced = usePrefersReducedMotion();
  const story = stories[selected];
  return (
    <section className="sales-cases sales-wrap" id="applications">
      <div className="sales-section-heading">
        <span className="sales-eyebrow">MADE FOR YOUR NEXT MOVE</span>
        <h2>
          Different days.
          <br />
          Same portable power.
        </h2>
        <p>
          From a weekend pop-up to a permanent idea.
          <br />
          Find where Nest 600 fits into your world.
        </p>
      </div>
      <div
        className="case-tabs"
        role="tablist"
        aria-label="Product applications"
      >
        {stories.map(({ Icon, label }, index) => (
          <button
            key={label}
            id={`case-tab-${index}`}
            role="tab"
            aria-selected={selected === index}
            aria-controls="case-story"
            onClick={() => setSelected(index)}
            tabIndex={selected === index ? 0 : -1}
            onKeyDown={event => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                const next =
                  (index +
                    (event.key === "ArrowRight" ? 1 : -1) +
                    stories.length) %
                  stories.length;
                setSelected(next);
                document.getElementById(`case-tab-${next}`)?.focus();
              }
            }}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>
      <div
        id="case-story"
        role="tabpanel"
        aria-labelledby={`case-tab-${selected}`}
        className="case-story"
      >
        <AnimatePresence mode="wait">
          <motion.div
            className="case-photo"
            key={story.image}
            initial={{ opacity: reduced ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: reduced ? 1 : 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
          >
            <img src={story.image} alt={story.alt} loading="lazy" />
            <span className="case-photo-caption sales-mono">
              GEP / REAL-WORLD POSSIBILITIES
            </span>
          </motion.div>
        </AnimatePresence>
        <div className="case-copy">
          <span className="sales-mono">0{selected + 1} / USE CASE</span>
          <h3>{story.title}</h3>
          <p>{story.description}</p>
          <div className="case-tags">
            {story.tags.map(tag => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <button
            className="sales-button"
            onClick={() => openQuote(story.label)}
          >
            Power your project <ArrowUpRight size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}
