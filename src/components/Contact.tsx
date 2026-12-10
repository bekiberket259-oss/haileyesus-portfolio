
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Mail,
} from "lucide-react";

import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* CONTACT CONTENT */}
        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="contact-tag">
            <span className="status-dot" />
            GET IN TOUCH
          </span>

          <h2>
            LET'S BUILD
            <br />
            SOMETHING <span>GREAT.</span>
          </h2>

          <p className="contact-description">
            Have an idea, a project, or an opportunity?
            I'd love to connect, exchange ideas, and
            create something meaningful together.
          </p>

          {/* CONTACT BUTTONS */}
          <div className="contact-actions">

            <a
              href="mailto:haileyesusfenta369@gmail.com"
              className="contact-button"
            >
              <Mail size={19} />
              Send Me an Email
              <ArrowUpRight size={18} />
            </a>

            <a
              href="https://github.com/bekiberket259-oss"
              target="_blank"
              rel="noreferrer"
              className="contact-github"
            >
              <Github size={19} />
              GitHub
            </a>

          </div>

          {/* EMAIL ADDRESS */}
          <a
            href="mailto:haileyesusfenta369@gmail.com"
            className="contact-email"
          >
            haileyesusfenta369@gmail.com
          </a>

          {/* AVAILABILITY */}
          <div className="contact-availability">
            <span className="status-dot" />
            OPEN TO INTERNSHIPS AND COLLABORATIONS
          </div>

        </motion.div>

        {/* ANIMATED DECORATION */}
        <motion.div
          className="contact-decoration"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="contact-orbit orbit-one" />

          <div className="contact-orbit orbit-two" />

          <div className="contact-center">
            <Mail size={42} />
          </div>

          <span className="orbit-label">
            LET'S CONNECT
          </span>

        </motion.div>

      </div>

      {/* CONTACT FOOTER */}
      <div className="contact-footer">
        <span>04 / CONTACT</span>
        <span>IDEAS START WITH A CONVERSATION.</span>
      </div>

    </section>
  );
}

export default Contact;
