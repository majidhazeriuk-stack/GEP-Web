import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";

export default function Contact() {
  return (
    <main id="main-content">
      <PageHero
        title="Contact us"
        subtitle="Send us a message. Let’s take the next step together."
      />
      <div className="inner-page-sheet contact-page-sheet">
        <ContactSection />
        <section className="section-wrap legal-information">
          <h2>Legal information</h2>
          <p>GEP Innovation Ltd. · UK company number 16623374</p>
          <p>
            Majid Hazeri — Founder and Director
            <br />
            Innolinx Tech Ltd. — Co-founder
          </p>
        </section>
      </div>
    </main>
  );
}
