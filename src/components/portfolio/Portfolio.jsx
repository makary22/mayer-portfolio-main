import React, { useState } from "react";
import "./portfolio.css";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const portfolioData = [
  {
    id: 1,
    title: "Restaurant Management System (Java)",
    description:
      "A Java-based restaurant system designed to manage core operations with clean architecture and object-oriented design. The project demonstrates practical backend logic, modular structure, and maintainable code organization.",
    github: "https://github.com/mayerzakaria/RestaurantSystem",
    tech: [
      "Java",
      "OOP",
      "Data Structures",
      "Software Design",
      "GitHub",
    ],
  },
];

function Portfolio() {
  const [expandedItems, setExpandedItems] = useState({});

  const toggleDescription = (id) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="portfolio">
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Projects
      </motion.h2>
      <motion.h5
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Featured Java project
      </motion.h5>

      <motion.div
        className="container portfolio_container"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {portfolioData.map((item, index) => (
          <motion.article
            key={item.id}
            className="portfolio_item"
            initial={{ y: 18, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <h3>{item.title}</h3>
            <p className={`portfolio_item-desc ${expandedItems[item.id] ? "expanded" : "clamped"}`}>
              {item.description}
            </p>
            <button
              type="button"
              className="portfolio_read_more"
              onClick={() => toggleDescription(item.id)}
            >
              {expandedItems[item.id] ? "Read less" : "Read more"}
            </button>

            <div className="portfolio_item-tech">
              {item.tech.map((tech) => (
                <span key={tech} className="tech_badge">
                  {tech}
                </span>
              ))}
            </div>

            <div className="portfolio_item-cta">
              <a href={item.github} target="_blank" className="github_link" rel="noreferrer">
                <FaGithub />
                <span>GitHub</span>
              </a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

export default Portfolio;
