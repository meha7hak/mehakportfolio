import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowUpRight, Copy, Check, RotateCcw } from "lucide-react";
import TearTicket from "./TearTicket";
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

const EMAIL = "mehak.kotarya786@gmail.com";

const contactLinks = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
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
  const [torn, setTorn] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback ignored if clipboard blocked */
    }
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

          {/* Right: Interactive TearTicket Invite */}
          <motion.div
            className="na-ticket-col"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="na-ticket-hint">
              {torn ? "Pass redeemed — reach out anytime ✦" : "Drag the stub to tear your collaboration pass"}
            </p>

            <div className="na-ticket-stage">
              <TearTicket
                image="/mehak-ticket.jpg"
                imageAlt="Mehak collaboration pass portrait"
                orientation="vertical"
                scrim
                imageRadius={8}
                torn={torn}
                onTear={() => setTorn(true)}
                width={290}
                height={460}
                stubSize={135}
                radius={16}
                holes={12}
                holeSize={6}
                notch={3}
                roughness={0}
                tearAngle={30}
                stretch={30}
                resistance={0.45}
                rotate={3}
                tilt
                tiltMax={9}
                tiltReach={260}
                parallax={6}
                perspective={1000}
                background="#F4EEE8"
                stubBackground="#D99BAF"
                color="#171315"
                border
                borderColor="#171315"
                borderWidth={1.5}
                recenter
                ariaLabel="Tear off collaboration pass stub"
                stub={
                  <div className="na-ticket-stub">
                    <span className="na-stub-top">ADMIT ONE</span>
                    <strong className="na-stub-main">TEAR HERE</strong>
                    <span className="na-stub-no">NO. 078619</span>
                  </div>
                }
              >
                <div className="na-ticket-body">
                  <span className="na-ticket-kicker">MEHAK® · PASS</span>
                  <h3 className="na-ticket-title">Let&apos;s Create Together</h3>
                  <p className="na-ticket-sub">
                    Full Stack · AI/ML · Jalandhar, IN
                  </p>
                </div>
              </TearTicket>
            </div>

            <div className="na-ticket-actions">
              <a
                href={`mailto:${EMAIL}`}
                className="na-btn na-btn--pink"
              >
                <Mail size={15} aria-hidden="true" />
                <span>Say Hello</span>
              </a>

              <button
                type="button"
                className="na-btn na-btn--ivory"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copied ? "Copied!" : "Copy Email"}</span>
              </button>

              {torn && (
                <button
                  type="button"
                  className="na-btn na-btn--restore"
                  onClick={() => setTorn(false)}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
