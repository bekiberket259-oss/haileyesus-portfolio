
import { motion } from "framer-motion";
import { GraduationCap, CalendarDays, MapPin } from "lucide-react";

import "./Education.css";

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <motion.div
          className="education-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="education-tag">
            <span className="status-dot" />
            MY ACADEMIC JOURNEY
          </span>

          <h2>
            EDUCATION<span>.</span>
          </h2>

          <p>
            Building a strong foundation in software engineering
            through learning, experimentation, and practical projects.
          </p>
        </motion.div>

        <motion.div
          className="education-item"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="education-icon">
            <GraduationCap size={30} />
          </div>

          <div className="education-details">
            <span className="education-level">
              UNDERGRADUATE DEGREE
            </span>

            <h3>Debre Markos University</h3>

            <h4>Bachelor of Science in Software Engineering</h4>

            <div className="education-meta">
              <span>
                <CalendarDays size={16} />
                Expected Graduation: 2028
              </span>

              <span>
                <MapPin size={16} />
                Debre Markos, Ethiopia
              </span>
            </div>

            <p>
              Currently pursuing my degree, developing skills in
              software development, programming, and modern
              computing technologies.
            </p>
          </div>

          <span className="education-number">01</span>
        </motion.div>

        <div className="education-footer">
          <span>03 / EDUCATION</span>
          <span>LEARN. BUILD. GROW.</span>
        </div>

      </div>
    </section>
  );
}

export default Education;
