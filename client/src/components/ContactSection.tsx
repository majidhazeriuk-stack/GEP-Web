import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Download, Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactSection() {
  const reducedMotion = useReducedMotion();
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setDraft(
      `GEP Innovation enquiry\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nSubject: ${data.get("subject") || "General enquiry"}\n\n${data.get("message")}`
    );
    setCopied(false);
  }
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }
  function downloadDraft() {
    const url = URL.createObjectURL(new Blob([draft], { type: "text/plain" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "GEP-Innovation-enquiry.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }
  return (
    <section id="contact" className="contact-section">
      <div className="section-wrap contact-grid">
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="contact-copy"
        >
          <span className="eyebrow">LET’S TAKE THE NEXT STEP</span>
          <h2>Get in Touch</h2>
          <p>
            Have an idea, a question, or a project in mind?
            <br />
            Let’s talk about a greener way forward.
          </p>
          <div className="contact-information">
            <MapPin size={25} strokeWidth={1.4} />
            <div>
              <h3>Find us at the office</h3>
              <p>
                29 Wiltshire Way, Bletchley,
                <br />
                Milton Keynes, England, MK3 7WL
              </p>
            </div>
          </div>
          <div className="contact-information">
            <MapPin size={25} strokeWidth={1.4} />
            <div>
              <h3>Turkey office</h3>
              <p>
                Güzelyalı, Turgut Özal Blv. 32/A
                <br />
                Günep Apt., Adana, Turkey
              </p>
            </div>
          </div>
          <div className="contact-information">
            <Phone size={24} strokeWidth={1.4} />
            <div>
              <h3>Give us a ring</h3>
              <p>
                Majid Hazeri
                <br />
                <a href="tel:+447780065030">+44 7780 065030</a>
                <br />
                Mon – Fri, 9:00–17:00
              </p>
            </div>
          </div>
          <div className="contact-information">
            <Mail size={24} strokeWidth={1.4} />
            <div>
              <h3>Email us</h3>
              <p>
                <a href="mailto:majid@gepinnovation.co.uk">
                  majid@gepinnovation.co.uk
                </a>
              </p>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="contact-form-card"
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 35,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <h3>Contact Us</h3>
          {draft ? (
            <div className="enquiry-result" role="status">
              <div className="enquiry-check">
                <Check size={25} />
              </div>
              <h4>Your enquiry is ready</h4>
              <p>
                Copy or download your message and email it to
                majid@gepinnovation.co.uk, or call our team to discuss your
                project. This form prepares a draft; it does not send a message.
              </p>
              <pre>{draft}</pre>
              <div className="enquiry-actions">
                <button className="primary-button" onClick={copyDraft}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied" : "Copy message"}
                </button>
                <button className="secondary-button" onClick={downloadDraft}>
                  <Download size={16} />
                  Download
                </button>
              </div>
              {copyError && <p>Please use Download to save your message.</p>}
              <button className="text-link" onClick={() => setDraft("")}>
                Write another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={prepareEnquiry}>
              <div className="form-row">
                <label>
                  Your name <span>*</span>
                  <input
                    name="name"
                    autoComplete="name"
                    placeholder="Your Name"
                    required
                    maxLength={100}
                  />
                </label>
                <label>
                  Your email <span>*</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Your Email"
                    required
                    maxLength={180}
                  />
                </label>
              </div>
              <label>
                Subject
                <input
                  name="subject"
                  placeholder="How can we help?"
                  maxLength={200}
                />
              </label>
              <label>
                Your message <span>*</span>
                <textarea
                  name="message"
                  placeholder="Tell us about your idea or project…"
                  rows={4}
                  required
                  maxLength={4000}
                />
              </label>
              <div className="form-submit">
                <p>
                  Your details stay in your browser.
                  <br />
                  Prepare a draft to copy or download.
                </p>
                <button type="submit" className="primary-button">
                  Prepare enquiry <Send size={15} />
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
