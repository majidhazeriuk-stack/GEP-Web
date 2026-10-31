import { motion } from "framer-motion";
import { Link } from "wouter";
import { assets } from "@/lib/assets";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const team = [
  {
    name: "Majid Hazeri",
    role: "CEO",
    text: "Founder and specialist in mechanical and aerospace engineering",
    image: assets.majid,
  },
  {
    name: "Vahid Kahkeshani",
    role: "Non-Executive Operational Advisor",
    text: "",
    image: assets.vahid,
  },
  {
    name: "Berk Buğdacı",
    role: "Marketing and Branding",
    text: "Turkey Branch officer",
    image: assets.berk,
  },
  {
    name: "Mohammad Reza Marghoubkar",
    role: "Non-Executive Operational Advisor",
    text: "",
    image: assets.mohammad,
  },
];

export default function TeamSection({ home = false }: { home?: boolean }) {
  const reduced = usePrefersReducedMotion();
  return (
    <section id="about" className="team-section section-wrap">
      <div className="section-heading">
        <span className="eyebrow">THE PEOPLE BEHIND THE POSSIBILITIES</span>
        <h2>{home ? "Our team" : "Meet our team"}</h2>
        <p>
          A shared vision for a more sustainable world.
          <br />
          Meet the people making it happen.
        </p>
      </div>
      <div className="team-grid">
        {team.map((person, index) => (
          <motion.article
            initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduced ? 0 : 0.7,
              delay: reduced ? 0 : index * 0.08,
            }}
            className="team-card"
            key={person.name}
          >
            <div className="team-image">
              <img src={person.image} alt={person.name} loading="lazy" />
            </div>
            <h3>{person.name}</h3>
            <span>{person.role}</span>
            {person.text && <p>{person.text}</p>}
          </motion.article>
        ))}
      </div>
      {home && (
        <div className="section-page-link">
          <Link className="text-link" href="/about-us">
            More about GEP Innovation <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </section>
  );
}
