import { ArrowLeft, ArrowUpRight, Bike, Plane, Sun } from "lucide-react";
import { Link } from "wouter";
import PageHero from "@/components/PageHero";
import ImageGallery from "@/components/ImageGallery";
import { pageAssets } from "@/lib/pageAssets";
import "./FuturePages.css";

type Feature = {
  title: string;
  text: string;
};

type SourceLink = {
  href: string;
  label: string;
};

type DetailPageProps = {
  title: string;
  intro: string;
  images: readonly string[];
  imageAlt: string;
  paragraphs: readonly string[];
  features: readonly Feature[];
  sourceLinks?: readonly SourceLink[];
};

const futurePlans = [
  {
    href: "/e-bike-and-scooter-sharing",
    number: "01",
    title: "GEP Docked E-Bike Sharing",
    description:
      "A future, station-based approach to affordable shared travel for short urban journeys and everyday use.",
    image: pageAssets.mobility[0],
    alt: "GEP Docked E-Bike Sharing concept at a solar station",
    Icon: Bike,
  },
  {
    href: "/gep-nest-3600",
    number: "02",
    title: "GEP Nest 3600",
    description:
      "A future portable solar hub intended to make flexible energy and EV charging easier to deploy.",
    image: pageAssets.nest3600[0],
    alt: "GEP Nest 3600 portable solar hub concept",
    Icon: Sun,
  },
  {
    href: "/hybrid-contra-rotating-propeller-enigne",
    number: "03",
    title: "Hybrid contra-rotating propeller engine",
    description:
      "A future aviation concept investigating hybrid power and contra-rotating propulsion.",
    image: pageAssets.aviation[0],
    alt: "Hybrid contra-rotating propeller engine concept",
    Icon: Plane,
  },
] as const;

function FuturePlanCard({
  href,
  number,
  title,
  description,
  image,
  alt,
  Icon,
}: (typeof futurePlans)[number]) {
  return (
    <Link className="future-pages__plan-card" href={href}>
      <div className="future-pages__plan-image">
        <img src={image} alt={alt} loading="lazy" />
        <span className="future-pages__plan-number" aria-hidden="true">
          {number}
        </span>
      </div>
      <div className="future-pages__plan-copy">
        <Icon
          className="future-pages__plan-icon"
          size={23}
          strokeWidth={1.45}
        />
        <h2>{title}</h2>
        <p>{description}</p>
        <span className="text-link future-pages__plan-link">
          Explore the concept <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function DetailPage({
  title,
  intro,
  images,
  imageAlt,
  paragraphs,
  features,
  sourceLinks,
}: DetailPageProps) {
  return (
    <main id="main-content" className="future-pages">
      <PageHero
        eyebrow="Future plans"
        title={title}
        subtitle={intro}
        backLink={{ href: "/future-plans", label: "Future plans" }}
      />

      <div className="inner-page-sheet">
        <article className="section-wrap future-pages__detail">
          <div className="future-pages__detail-heading">
            <span className="future-pages__development-pill">
              Future development
            </span>
            <p className="future-pages__availability">
              This concept is in development and is not currently available for
              purchase.
            </p>
          </div>

          <div className="future-pages__gallery">
            <ImageGallery images={images} alt={imageAlt} />
          </div>

          <div className="future-pages__detail-grid">
            <div className="future-pages__prose">
              {paragraphs.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {sourceLinks && sourceLinks.length > 0 && (
                <div className="future-pages__sources">
                  <span className="eyebrow">Further reading</span>
                  <ul>
                    {sourceLinks.map(source => (
                      <li key={source.href}>
                        <a
                          className="text-link"
                          href={source.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {source.label}
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside
              className="future-pages__feature-panel"
              aria-label="Concept highlights"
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
            className="future-pages__contact-cta"
            aria-labelledby="future-contact-title"
          >
            <div>
              <span className="eyebrow">Start a conversation</span>
              <h2 id="future-contact-title">Interested in the next step?</h2>
              <p>
                We welcome conversations about future energy and mobility ideas.
                Get in touch with the GEP Innovation team.
              </p>
            </div>
            <Link className="primary-button" href="/contact">
              Contact us <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </section>

          <Link
            className="text-link future-pages__back-link"
            href="/future-plans"
          >
            <ArrowLeft size={17} aria-hidden="true" /> Back to future plans
          </Link>
        </article>
      </div>
    </main>
  );
}

export function FuturePlansPage() {
  return (
    <main id="main-content" className="future-pages">
      <PageHero
        eyebrow="Looking ahead"
        title="Future plans"
        subtitle="The next steps toward a sustainable world"
      />

      <div className="inner-page-sheet">
        <section
          className="section-wrap future-pages__overview"
          aria-labelledby="future-overview-title"
        >
          <div className="future-pages__intro">
            <span className="eyebrow">Exploring what comes next</span>
            <h2 id="future-overview-title">
              Ideas for cleaner movement and power
            </h2>
            <p>
              These concepts look beyond today’s products toward practical ways
              solar energy, shared mobility and new propulsion could work
              together. Each is a future development, not a product currently
              available for purchase.
            </p>
          </div>

          <div className="future-pages__plan-grid">
            {futurePlans.map(plan => (
              <FuturePlanCard key={plan.href} {...plan} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export function MobilityPage() {
  return (
    <DetailPage
      title="GEP Docked E-Bike Sharing"
      intro="A future station-based approach to affordable, everyday urban travel."
      images={pageAssets.mobility}
      imageAlt="GEP Docked E-Bike Sharing concept imagery"
      paragraphs={[
        "GEP Docked E-Bike Sharing is a future mobility concept for short urban journeys and everyday use. It explores a simple, affordable station-based system where riders can collect a shared e-bike from a familiar local point and return it when their journey is complete.",
        "The concept connects docking and charging with solar GEP Nest stations, helping keep bikes organised rather than scattered across pavements. By keeping collection and charging at stations, it also aims to reduce street clutter and the need for collection vans. A flat-rate pricing approach is being considered to make the service straightforward, scalable and council-friendly; no price has been announced.",
      ]}
      features={[
        {
          title: "Dock and charge",
          text: "Bikes are intended to return to solar-linked GEP Nest stations for orderly docking and charging.",
        },
        {
          title: "Made for local trips",
          text: "The service is designed around practical short journeys and everyday urban travel.",
        },
        {
          title: "Simple to scale",
          text: "A station-based, flat-rate concept is being explored as a council-friendly model for wider use.",
        },
      ]}
      sourceLinks={[
        {
          href: "https://gepinnovation.com/wp-content/uploads/2026/01/Docked_Ebike_Pitch_Deck.pdf",
          label: "View the original Docked E-Bike pitch deck (PDF)",
        },
      ]}
    />
  );
}

export function Nest3600Page() {
  return (
    <DetailPage
      title="GEP Nest 3600"
      intro="A future portable solar hub for flexible power, EV charging and home use."
      images={pageAssets.nest3600}
      imageAlt="GEP Nest 3600 concept imagery"
      paragraphs={[
        "GEP Nest 3600 is a future portable solar hub concept for situations where power needs to go where it is needed. It is being explored for flexible EV charging and home use, with the goal of offering a solar-led energy point that can be brought to a site rather than permanently installed there.",
        "The concept is designed to fold into a box-like unit that can be moved by trolley or car, then deployed rapidly when required. This approach could support temporary, changing or hard-to-reach settings without relying on fixed installation. Development is ongoing, and no capacity or performance specifications have been announced beyond the GEP Nest 3600 name.",
      ]}
      features={[
        {
          title: "Portable solar hub",
          text: "A future solar-led energy point intended for flexible EV charging and home use.",
        },
        {
          title: "Folds for transport",
          text: "The concept is designed to fold into a compact box-like form for movement by trolley or car.",
        },
        {
          title: "Rapid deployment",
          text: "It is intended for sites where fixed installation is not the right fit.",
        },
      ]}
    />
  );
}

export function AviationPage() {
  return (
    <DetailPage
      title="Hybrid contra-rotating propeller engine"
      intro="A future propulsion concept investigating hybrid power for aviation."
      images={pageAssets.aviation}
      imageAlt="Hybrid contra-rotating propeller engine concept imagery"
      paragraphs={[
        "This future aviation concept combines dual electric motors, a fuel engine and contra-rotating propellers in one proposed propulsion arrangement. It is an exploration of how hybrid power and paired propellers might work together in a new aircraft powertrain, rather than a product currently offered for purchase.",
        "The design goal is to increase thrust, balance torque and reduce fuel use and emissions through the combined system. These are design aims, not independently verified performance outcomes: the concept remains in development and further research, engineering and validation would be needed before any real-world application.",
      ]}
      features={[
        {
          title: "Hybrid power concept",
          text: "The proposed arrangement brings together dual electric motors and a fuel engine.",
        },
        {
          title: "Contra-rotating propellers",
          text: "Paired propellers are intended to help balance torque while supporting the thrust objective.",
        },
        {
          title: "Efficiency as a goal",
          text: "The concept is designed with goals to reduce fuel use and emissions; outcomes have not been independently verified.",
        },
      ]}
      sourceLinks={[
        {
          href: "https://patents.google.com/patent/WO2025168965A1/en",
          label: "Read the published patent record",
        },
        {
          href: "https://asmedigitalcollection.asme.org/GT/proceedings-abstract/GT2024/87929/V001T01A008/1203769",
          label: "Read the ASME proceedings abstract",
        },
        {
          href: "https://gepinnovation.com/wp-content/uploads/2026/01/Hybrid-engine-Brief.pdf",
          label: "View the hybrid engine brief (PDF)",
        },
      ]}
    />
  );
}
