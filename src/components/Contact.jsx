import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, ArrowUpRight, CheckCircle2 } from "lucide-react";
import "./Contact.css";

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const contactLinks = [
  {
    label: "Email",
    value: "mehak.kotarya786@gmail.com",
    href: "mailto:mehak.kotarya786@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "Phone",
    value: "+91-8968335073",
    href: "tel:+918968335073",
    icon: Phone,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/meha7hak",
    href: "https://github.com/meha7hak",
    icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mehak78",
    href: "https://www.linkedin.com/in/mehak78/",
    icon: LinkedinIcon,
    external: true,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim() && formData.email.trim() && formData.message.trim()) {
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", message: "" });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="na-contact">
      <div className="na-container">
        <div className="na-contact-grid">
          {/* Left: Bold Burgundy Headline & Direct Links */}
          <motion.div
            className="na-contact-left"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="na-kicker na-kicker--dark">08 · Contact</span>
            <h2 className="na-contact-title">
              Have an idea?{" "}
              <span className="na-serif-accent na-contact-italic">
                Let&apos;s build something meaningful.
              </span>
            </h2>
            <p className="na-contact-sub">
              Open to full-stack engineering roles, internships, creative
              collaborations, and thoughtful product conversations.
            </p>

            <div className="na-contact-links">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="na-contact-link"
                  >
                    <div className="na-contact-link-left">
                      <span className="na-contact-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <div>
                        <span className="na-contact-label">{link.label}</span>
                        <span className="na-contact-value">{link.value}</span>
                      </div>
                    </div>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Editorial Contact Form */}
          <motion.div
            className="na-contact-form-wrap"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {submitted ? (
              <div className="na-form-success">
                <CheckCircle2 size={36} aria-hidden="true" />
                <h3>Message received!</h3>
                <p>
                  Thank you, <strong>{formData.name}</strong>. For the fastest
                  reply, you can also send this directly to{" "}
                  <a href={`mailto:mehak.kotarya786@gmail.com?subject=${encodeURIComponent(`Portfolio Inquiry from ${formData.name}`)}&body=${encodeURIComponent(formData.message)}`}>
                    mehak.kotarya786@gmail.com
                  </a>
                  .
                </p>
                <button
                  type="button"
                  className="na-btn na-btn--primary"
                  onClick={resetForm}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="na-contact-form" onSubmit={handleSubmit}>
                <div className="na-form-header">
                  <span>DISPATCH NOTE</span>
                  <span>RESPONSE &lt; 24–48H</span>
                </div>

                <div className="na-form-group">
                  <label htmlFor="contact-name" className="na-form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Aarav Sharma"
                    className="na-form-input"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>

                <div className="na-form-group">
                  <label htmlFor="contact-email" className="na-form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="na-form-input"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                <div className="na-form-group">
                  <label htmlFor="contact-message" className="na-form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Tell me about your idea, role, or collaboration..."
                    className="na-form-textarea"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <button type="submit" className="na-btn na-btn--primary na-submit-btn">
                  <Send size={16} aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
