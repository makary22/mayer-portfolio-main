import React from "react";
import "./about.css";
import ME from "../../assets/mayer-profile.png";
import { motion } from "framer-motion";

const strengths = [
  "Strong Java foundation with clean object-oriented design",
  "Hands-on Spring Boot experience for backend application development",
  "Solid understanding of data structures and algorithms",
  "Testing mindset with Postman API testing and Selenium UI automation",
  "Continuously improving full-stack skills with Node.js, Express, and TypeScript",
];

const valuePoints = [
  "Build practical and maintainable Java applications",
  "Apply CS fundamentals to solve real software problems",
  "Deliver projects with clear architecture and readable code",
  "Collaborate effectively and keep learning modern development practices",
];

const About = () => {
  return (
    <section id="about">
      <motion.h5
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        About
      </motion.h5>
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        About Me
      </motion.h2>

      <div className="container about_container">
        <motion.div
          className="about_me"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about_me-image">
            <img src={ME} alt="Mayer Magdy" />
          </div>
        </motion.div>

        <div className="about_content">
          <motion.p
            className="about-me"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            I am Mayer Magdy, a third-year Computer Science student with strong experience in Java and Spring Boot. I enjoy building robust systems using object-oriented programming principles and applying core CS concepts to real projects.
            I have worked with data structures and algorithms, software testing using Postman and Selenium with Java, and I am actively improving my full-stack development skills with Node.js, Express, and TypeScript.
          </motion.p>

          <motion.h3
            className="about_block-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            What I Focus On
          </motion.h3>

          <div className="about_cards">
            {strengths.map((item, index) => (
              <motion.article
                key={item}
                className="about_card"
                initial={{ y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <h5>{item}</h5>
              </motion.article>
            ))}
          </div>

          <motion.h3
            className="about_block-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            Value I Bring
          </motion.h3>

          <ul className="about_value-list">
            {valuePoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <motion.a
            href="#contact"
            className="btn btn-primary"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default About;
