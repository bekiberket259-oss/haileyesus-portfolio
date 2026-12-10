
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Database,
  Server,
  Wrench,
} from "lucide-react";

import "./Skills.css";

const skillGroups = [
  {
    number: "01",
    title: "FRONTEND",
    icon: Code2,
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "BACKEND",
    icon: Server,
    skills: ["Python", "FastAPI", "REST APIs"],
  },
  {
    number: "03",
    title: "ANDROID",
    icon: Smartphone,
    skills: ["Kotlin", "Jetpack Compose", "Android Studio"],
  },
  {
    number: "04",
    title: "DATABASE",
    icon: Database,
    skills: ["PostgreSQL", "Supabase", "Room"],
  },
  {
    number: "05",
    title: "TOOLS & TECHNOLOGIES",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "MQTT", "ESP32"],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="skills-tag">
            <span className="status-dot" />
            MY TECHNICAL EXPERTISE
          </span>

          <h2>
            SKILLS <span>& TECHNOLOGIES.</span>
          </h2>

          <p>
            Technologies I use to build applications and bring ideas to life.
          </p>
        </motion.div>

        <div className="skills-list">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className="skill-row"
                key={group.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span className="skill-number">{group.number}</span>

                <div className="skill-category">
                  <Icon size={21} />
                  <h3>{group.title}</h3>
                </div>

                <div className="skill-items">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-item">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="skills-footer">
          <span>03 / SKILLS</span>
          <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
        </div>

      </div>
    </section>
  );
}

export default Skills;
