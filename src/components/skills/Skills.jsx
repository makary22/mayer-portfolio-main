import React from "react";
import "./skills.css";
import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaServer,
  FaVial,
  FaGlobe,
  FaNetworkWired,
  FaPuzzlePiece,
  FaUsers,
  FaLightbulb,
} from "react-icons/fa";

const SkillsData = [
  {
    id: 0,
    icon: FaLaptopCode,
    title: "Programming & Tools",
    disc: [
      "Java",
      "Spring Boot",
      "JavaFX",
      "SQL",
      "Git & GitHub",
      "Maven",
      "Postman",
    ],
  },
  {
    id: 1,
    icon: FaServer,
    title: "Backend Development",
    disc: [
      "REST API Development",
      "Spring Boot Architecture",
      "Authentication & Validation Basics",
      "Database Integration",
    ],
  },
  {
    id: 2,
    icon: FaVial,
    title: "Software Testing",
    disc: [
      "API Testing with Postman",
      "UI Automation with Selenium (Java)",
      "Test Case Design",
      "Debugging and Issue Tracking",
    ],
  },
  {
    id: 3,
    icon: FaGlobe,
    title: "Web Technologies",
    disc: ["HTML", "CSS", "Node.js", "Express", "TypeScript"],
  },
  {
    id: 4,
    icon: FaNetworkWired,
    title: "Computer Science Concepts",
    disc: [
      "OOP",
      "Data Structures",
      "Algorithms",
      "SQL",
      "Databases",
    ],
  },
  {
    id: 5,
    icon: FaPuzzlePiece,
    title: "Problem Solving",
    disc: [
      "Binary Search Trees",
      "Stacks and Hash Tables",
      "Algorithmic Thinking",
      "Clean Code Practices",
    ],
  },
  {
    id: 6,
    icon: FaUsers,
    title: "Soft Skills",
    disc: [
      "Analytical Thinking",
      "Communication",
      "Team Collaboration",
      "Technical Documentation",
    ],
  },
  {
    id: 7,
    icon: FaLightbulb,
    title: "Currently Learning",
    disc: [
      "Advanced Spring Boot",
      "Scalable Backend Patterns",
      "Full-Stack Integration",
      "Software Architecture Best Practices",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

function Skills() {
  return (
    <section id="skills">
      <motion.h5
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Backend & Software Engineering Stack
      </motion.h5>
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Technical Skills
      </motion.h2>

      <motion.div
        className="container container_skills"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {SkillsData.map(({ id, icon: Icon, title, disc }) => (
          <motion.article
            key={id}
            className="card_skill"
            variants={cardVariants}
            whileHover={{
              scale: 1.05,
              y: -5,
              borderColor: "var(--color-primary)",
              boxShadow: "0 10px 30px -10px rgba(0, 210, 255, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="icon">
              <Icon className="skill-icon" aria-label={title} />
            </div>
            <div className="content">
              <h4>{title}</h4>
              <ul className="skill-list text-light">
                {disc.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

export default Skills;

