
import { ArrowUpRight, Github, ArrowUp } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-top">
          <a href="#home" className="footer-logo">
            HF<span>.</span>
          </a>

          <p>
            Building ideas into meaningful digital experiences.
          </p>

          <a href="#home" className="back-to-top">
            Back to top
            <ArrowUp size={16} />
          </a>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Haileyesus Fenta.
            All rights reserved.
          </span>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <a
            href="https://github.com/bekiberket259-oss"
            target="_blank"
            rel="noreferrer"
            className="footer-github"
            aria-label="GitHub"
          >
            <Github size={19} />
            <ArrowUpRight size={13} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
