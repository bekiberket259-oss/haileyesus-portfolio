
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Download,
  Menu,
  Code2,
  Smartphone,
  Lightbulb,
} from "lucide-react";

import CyborgScene from "./components/CyborgScene";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a
          href="#home"
          className="logo"
          onClick={() => setMenuOpen(false)}
        >
          HF<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#education" onClick={() => setMenuOpen(false)}>
            Education
          </a>

          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Skills
          </a>

          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="nav-contact"
          onClick={() => setMenuOpen(false)}
        >
          Let's Talk <ArrowUpRight size={16} />
        </a>

        <button
          className="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          {menuOpen ? "✕" : <Menu size={24} />}
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="status-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </motion.div>

          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hello, I'm Haileyesus Fenta
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            FULL-STACK
            <br />
            <span>DEVELOPER.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            I build modern digital experiences, intelligent
            applications, and technology that solves real-world
            problems.
          </motion.p>

          {/* HERO BUTTONS */}
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <a href="#projects" className="primary-button">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/Haileyesus-Fenta-CV.pdf"
              download="Haileyesus-Fenta-CV.pdf"
              className="cv-download-btn"
            >
              <Download size={18} />
              <span>Download CV</span>
              <ArrowUpRight
                size={17}
                className="cv-download-arrow"
              />
            </a>
          </motion.div>

          {/* SOCIAL LINKS */}
          <motion.div
            className="social-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <span>FOLLOW MY WORK</span>

            <a
              href="https://github.com/bekiberket259-oss"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={19} />
            </a>
          </motion.div>
        </div>

        {/* 3D CYBORG VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="cyborg-glow" />

          <div className="cyborg-placeholder">
            <CyborgScene />
          </div>

          <div className="cyborg-label">
            <span className="status-dot" />
            3D CYBERNETIC EXPERIENCE
          </div>

          <div className="visual-caption">
            <span>01 / DIGITAL IDENTITY</span>
            <span>CREATIVE TECHNOLOGY</span>
          </div>
        </motion.div>

        {/* BOTTOM DETAILS */}
        <a href="#about" className="scroll-indicator">
          <ArrowDown size={16} />
          SCROLL TO EXPLORE
        </a>

        <div className="hero-number">
          01 — 05
        </div>
      </section>

      {/* ABOUT SECTION */}
      <motion.section
        className="about-section"
        id="about"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-container">
          <div className="about-heading">
            <span className="section-tag">
              <span className="status-dot" />
              GET TO KNOW ME
            </span>

            <h2>
              ABOUT <span>ME.</span>
            </h2>

            <p>
              A little introduction to who I am and what I love building.
            </p>
          </div>

          <div className="about-content">
            <div className="about-intro">
              <h3>
                I'm <span>Haileyesus Fenta</span>,
                <br />
                a developer driven by curiosity.
              </h3>

              <p>
                I'm a fourth-year Software Engineering student at
                Debre Markos University with a passion for building
                useful, modern, and meaningful software.
              </p>

              <p>
                I enjoy turning ideas into working applications,
                exploring new technologies, and solving practical
                problems through code. My interests include Android
                development, web applications, and artificial
                intelligence.
              </p>

              <a href="#projects" className="about-link">
                Explore my projects
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="about-cards">
              <div className="about-card">
                <div className="about-card-icon">
                  <Code2 size={24} />
                </div>

                <h4>Software Development</h4>

                <p>
                  Building structured applications and practical
                  digital solutions.
                </p>
              </div>

              <div className="about-card">
                <div className="about-card-icon">
                  <Smartphone size={24} />
                </div>

                <h4>Android Development</h4>

                <p>
                  Creating modern mobile experiences with Kotlin
                  and Jetpack Compose.
                </p>
              </div>

              <div className="about-card">
                <div className="about-card-icon">
                  <Lightbulb size={24} />
                </div>

                <h4>Continuous Learning</h4>

                <p>
                  Exploring emerging technologies and improving
                  my engineering skills every day.
                </p>
              </div>
            </div>
          </div>

          <div className="about-footer">
            <span>02 / ABOUT</span>
            <span>CURIOUS MIND. CREATIVE BUILDER.</span>
          </div>
        </div>
      </motion.section>

      {/* EDUCATION SECTION */}
      <Education />

      {/* SKILLS SECTION */}
      <Skills />

      {/* PROJECTS SECTION */}
      <Projects />

      {/* CONTACT SECTION */}
      <Contact />

      {/* FOOTER */}
      <Footer />
    </main>
  );
}

export default App;
