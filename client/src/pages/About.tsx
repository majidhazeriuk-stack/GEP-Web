import { Link } from "wouter";
import { ArrowUpRight, Leaf, Sun, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import TeamSection from "@/components/TeamSection";
import { assets } from "@/lib/assets";

export default function About() {
  return (
    <main id="main-content">
      <PageHero
        title="About us"
        subtitle="Green Energy & Power. A shared vision for a sustainable world."
      />
      <div className="inner-page-sheet">
        <section className="section-wrap about-intro">
          <div>
            <span className="eyebrow">GEP INNOVATION LTD.</span>
            <h2>
              Small steps.
              <br />
              Meaningful change.
            </h2>
            <p>
              GEP Innovation Ltd. is a UK company developing portable solar
              energy, micromobility and hybrid propulsion solutions. Our work
              brings together engineering and practical design to make clean,
              independent energy more accessible.
            </p>
            <p>
              From the GEP Nest 600 smart energy unit to our future mobility and
              aviation projects, our focus is on useful innovations for a more
              sustainable world.
            </p>
            <span className="company-number">UK company number: 16623374</span>
            <Link className="text-link" href="/future-plans">
              Explore our future plans <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="about-brand">
            <img src={assets.logo} alt="GEP Innovation" />
            <span>Green Energy & Power</span>
          </div>
        </section>
        <section className="section-wrap about-values" aria-label="Our focus">
          {[
            {
              Icon: Sun,
              title: "Renewable energy",
              text: "Practical solar-powered solutions for everyday energy needs.",
            },
            {
              Icon: Users,
              title: "People and places",
              text: "Independent charging and mobility designed around real life.",
            },
            {
              Icon: Leaf,
              title: "Future innovation",
              text: "New ideas in portable power and more efficient propulsion.",
            },
          ].map(({ Icon, title, text }) => (
            <article key={title}>
              <Icon size={30} strokeWidth={1.4} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </section>
        <TeamSection />
        <section className="section-wrap page-cta">
          <div>
            <h2>Let’s build a greener future.</h2>
            <p>Have a question or an opportunity to collaborate?</p>
          </div>
          <Link className="primary-button" href="/contact">
            Get in touch <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>
    </main>
  );
}
