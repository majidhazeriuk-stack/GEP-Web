import { Link } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ImageGallery from "@/components/ImageGallery";
import { pageAssets } from "@/lib/pageAssets";
import "./FuturePages.css";
import "./NestPages.css";

type Stat = { value: string; label: string };
type Feature = { title: string; text: string };

type NestProduct = {
  slug: string;
  name: string;
  intro: string;
  images: readonly string[];
  imageAlt: string;
  stats: readonly Stat[];
  paragraphs: readonly string[];
  features: readonly Feature[];
  specs: readonly (readonly [string, string])[];
  applications: readonly string[];
};

const nest1200: NestProduct = {
  slug: "nest1200",
  name: "GEP Nest 1200",
  intro:
    "A towable, off-grid energy platform with a tracking solar array — power for the places a fixed installation cannot reach.",
  images: pageAssets.nest1200,
  imageAlt: "GEP Nest 1200 mobile off-grid energy platform",
  stats: [
    { value: "1.2 kWp", label: "Tracking solar array" },
    { value: "4 kWh", label: "Integrated battery" },
    { value: "3 kW", label: "Continuous output" },
  ],
  paragraphs: [
    "GEP Nest 1200 is a mobile off-grid energy platform built as a towable trailer. A 1.2 kWp solar array folds out and tracks the sun with electric linear actuators, charging a 4 kWh battery that delivers up to 3 kW of continuous output.",
    "Outputs cover 220–230 V AC, 12–60 V DC and 5 V DC USB, so one unit can run site equipment, charge e-scooters or top up UAV batteries. Folded for transport it measures 230 × 160 × 160 cm and weighs around 200 kg, and it can be towed by a suitable passenger vehicle.",
    "It is aimed at operations that move: drone and robotics charging, temporary power for events, and remote or emergency sites where cabling in is impractical.",
  ],
  features: [
    {
      title: "Tracks the sun",
      text: "Electric linear actuators tilt the array through the day, so the panels follow the light rather than sitting at a fixed angle.",
    },
    {
      title: "Tow, fold, deploy",
      text: "A trailer form with foldable panels that travels behind a suitable passenger vehicle and sets up on site.",
    },
    {
      title: "Multi-voltage output",
      text: "220–230 V AC, 12–60 V DC and 5 V DC USB from one unit, for tools, vehicles and devices.",
    },
  ],
  specs: [
    ["Solar array", "1.2 kWp"],
    ["Solar tracking", "Electric linear actuators"],
    ["Battery", "4 kWh integrated"],
    ["Continuous output", "3 kW"],
    ["AC output", "220–230 V AC"],
    ["DC output", "12–60 V DC"],
    ["USB output", "5 V DC"],
    ["Dimensions, deployed", "220 × 280 × 230 cm"],
    ["Dimensions, folded", "230 × 160 × 160 cm"],
    ["Weight", "Approximately 200 kg"],
    ["Transport", "Towable by a suitable passenger vehicle"],
  ],
  applications: [
    "UAV charging",
    "E-scooter charging",
    "Mobile robots",
    "Temporary power",
    "Events",
    "Emergency response",
    "Remote operations",
  ],
};

const nest3600: NestProduct = {
  slug: "nest3600",
  name: "GEP Nest 3600",
  intro:
    "An off-grid solar energy shelter that folds open into a powered working space.",
  images: pageAssets.nest3600,
  imageAlt: "GEP Nest 3600 off-grid solar energy shelter",
  stats: [
    { value: "3.6 kWp", label: "Solar array" },
    { value: "10 kWh", label: "LiFePO₄ storage" },
    { value: "4 / 6 kW", label: "Continuous / peak AC" },
  ],
  paragraphs: [
    "GEP Nest 3600 is a self-contained off-grid solar energy shelter. A 3.6 kWp array unfolds over a protected working area and charges a 10 kWh lithium iron phosphate battery, delivering 4 kW continuously and up to 6 kW at peak through 220–230 V AC outputs.",
    "Unfolded it measures 5.5 × 2.5 × 2.5 m and provides shelter as well as power. Folded it becomes a 2.2 × 1.5 × 0.8 m unit weighing around 400 kg, towed into position with a car.",
    "It is intended for sites that need power and cover at the same time: electric vehicle charging, drone operations, a field workspace or an equipment point at events and emergency response.",
  ],
  features: [
    {
      title: "Shelter and supply",
      text: "The array unfolds over a covered area, so equipment and people are protected while the unit generates.",
    },
    {
      title: "Towable when folded",
      text: "A 2.2 × 1.5 × 0.8 m package on wheels, moved with a car and set up where it is needed.",
    },
    {
      title: "High-capacity storage",
      text: "10 kWh of lithium iron phosphate storage supports EV charging and sustained site loads.",
    },
  ],
  specs: [
    ["Solar array", "3.6 kWp"],
    ["Battery", "10 kWh LiFePO₄"],
    ["AC output", "4 kW continuous · 6 kW peak"],
    ["AC voltage", "220–230 V AC"],
    ["Dimensions, unfolded", "5.5 × 2.5 × 2.5 m"],
    ["Dimensions, folded", "2.2 × 1.5 × 0.8 m"],
    ["Weight", "Approximately 400 kg"],
    ["Transport", "Towable with a car"],
  ],
  applications: [
    "EV charging",
    "Drone operations",
    "Field workspace",
    "Equipment power",
    "Event sites",
    "Emergency response",
  ],
};

function NestProductPage({ product }: { product: NestProduct }) {
  const { slug, name, intro, images, imageAlt, stats, paragraphs, features } =
    product;

  return (
    <main id="main-content" className="future-pages nest-page">
      <PageHero
        eyebrow="In development"
        title={name}
        subtitle={intro}
        backLink={{ href: "/future-plans", label: "Future plans" }}
      />

      <div className="inner-page-sheet">
        <article className="section-wrap future-pages__detail">
          <div className="future-pages__detail-heading">
            <span className="future-pages__development-pill">In development</span>
            <p className="future-pages__availability">
              {name} is in development and is not yet available for purchase.
              The figures below describe the current development specification.
            </p>
          </div>

          <div className="future-pages__gallery">
            <ImageGallery images={images} alt={imageAlt} />
          </div>

          <dl className="nest-page__stats">
            {stats.map(stat => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="future-pages__detail-grid">
            <div className="future-pages__prose">
              {paragraphs.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <aside
              className="future-pages__feature-panel"
              aria-label={`${name} highlights`}
            >
              <span className="eyebrow">At a glance</span>
              <ul>
                {features.map((feature, index) => (
                  <li key={feature.title}>
                    <span
                      className="future-pages__feature-number"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h2>{feature.title}</h2>
                      <p>{feature.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <section
            className="nest-page__specs-block"
            aria-labelledby={`${slug}-specifications`}
          >
            <span className="eyebrow">Technical data</span>
            <h2 id={`${slug}-specifications`}>Specifications</h2>
            <table className="nest-page__specs">
              <tbody>
                {product.specs.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="nest-page__apps" aria-label="Applications">
            <span className="eyebrow">Where it fits</span>
            <ul>
              {product.applications.map(application => (
                <li key={application}>{application}</li>
              ))}
            </ul>
          </section>

          <section
            className="future-pages__contact-cta"
            aria-labelledby={`${slug}-contact`}
          >
            <div>
              <span className="eyebrow">Start a conversation</span>
              <h2 id={`${slug}-contact`}>
                Interested in {name.replace("GEP ", "")}?
              </h2>
              <p>
                Tell us about the site, the load and the timeline. We will
                discuss whether a deployment is a good fit.
              </p>
            </div>
            <Link className="primary-button" href="/contact">
              Contact us <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </section>

          <Link className="text-link future-pages__back-link" href="/future-plans">
            <ArrowLeft size={17} aria-hidden="true" /> Back to future plans
          </Link>
        </article>
      </div>
    </main>
  );
}

export function Nest1200Page() {
  return <NestProductPage product={nest1200} />;
}

export function Nest3600Page() {
  return <NestProductPage product={nest3600} />;
}
