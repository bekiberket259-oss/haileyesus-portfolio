
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "Smart Home Monitoring",
    category: "IoT · ANDROID DEVELOPMENT",
    description:
      "An intelligent smart home monitoring system that collects sensor data, monitors room conditions, and enables real-time device control.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "ESP32",
      "MQTT",
      "IoT",
    ],
    images: [
      "/smart-home.jpg",
      "/smart-home-2.jpg",
      "/smart-home-3.jpg",
    ],
    imageAlt: "Smart Home Monitoring application",
    github: "https://github.com/bekiberket259-oss/smart-home-monitoring-system",
  },
  {
    number: "02",
    title: "Campus Connect",
    category: "ANDROID · MARKETPLACE",
    description:
      "A campus marketplace application that connects university students, allowing them to discover, share, and manage listings.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Supabase",
      "PostgreSQL",
      "MVVM",
    ],
    images: [
      "/campus-connect.jpg",
      "/campus-connect-2.jpg",
      "/campus-connect-3.jpg",
    ],
    imageAlt: "Campus Connect application",
    github:
      "https://github.com/bekiberket259-oss/campus-connect-android",
  },
];

function Projects() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* SECTION HEADING */}
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="projects-tag">
            <span className="status-dot" />
            SELECTED WORK
          </span>

          <h2>
            FEATURED <span>PROJECTS.</span>
          </h2>

          <p>
            A selection of projects where I turn ideas into
            practical digital experiences.
          </p>
        </motion.div>

        {/* PROJECT LIST */}
        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
            >
              {/* PROJECT IMAGE GALLERY */}
              <div className="project-gallery">
                {project.images.map((image, imageIndex) => (
                  <button
                    type="button"
                    className="project-gallery-item"
                    key={image}
                    onClick={() => setSelectedImage(image)}
                    aria-label={`View ${project.title} screenshot ${imageIndex + 1}`}
                  >
                    <img
                      src={image}
                      alt={`${project.imageAlt} ${imageIndex + 1}`}
                      loading="lazy"
                    />

                    <span className="gallery-zoom">
                      <ArrowUpRight size={19} />
                    </span>

                    {imageIndex === 0 && (
                      <span className="project-number">
                        {project.number}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* PROJECT INFORMATION */}
              <div className="project-info">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                {/* TECHNOLOGIES */}
                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {/* PROJECT LINKS */}
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-github"
                  >
                    <Github size={17} />
                    View Source Code
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-arrow"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* FOOTER */}
        <div className="projects-footer">
          <span>03 / PROJECTS</span>
          <span>BUILDING IDEAS INTO REALITY.</span>
        </div>
      </div>

      {/* IMAGE LIGHTBOX */}
      {selectedImage && (
        <div
          className="project-lightbox"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <X size={26} />
          </button>

          <img
            src={selectedImage}
            alt="Enlarged project screenshot"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

export default Projects;
