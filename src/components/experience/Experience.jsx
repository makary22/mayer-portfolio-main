import React from "react";
import "./experience.css";
import { motion } from "framer-motion";

const achievements = [
  "DEPI AI & Data Science Track — Completed Successfully",
  "5+ ML Production-Ready Projects Built & Deployed",
  "High Capstone Projects Evaluation Score",
];

const courses = [
  {
    title: "Machine Learning & Python – Sprint",
    status: "Completed",
    desc: "Mastered Python fundamentals, data analysis, and foundational machine learning techniques through hands-on exercises.",
  },
  {
    title: "Machine Learning & Artificial Intelligence",
    status: "In Progress",
    desc: "Digital Egypt Pioneers (DEPI), MCIT - Currently advancing in ML & AI concepts with practical applications.",
  },
  {
    title: "Soft Skills Training",
    status: "Completed",
    desc: "Up Skills - Developed professional communication, teamwork, and leadership skills.",
  },
];

const Experience = () => {
  return (
    <section id="experience">
      <motion.h5
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Academic Background
      </motion.h5>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Education
      </motion.h2>

      <div className="container experience_container">
        <motion.article
          className="education_card"
          initial={{ y: 18, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h3>Bachelor of Science in Computer Science</h3>
          <p className="text-light">Faculty of Science, Ain Shams University</p>

          <div className="edu_meta">
            <span>3rd Yr</span>
            <span>3.80/4.0 GPA</span>
            <span>CS Major</span>
            <span>Top Tier ★</span>
          </div>

          <p className="text-light edu_desc">
            As a passionate Computer Science student at Ain Shams University, I transformed my love for technology into real-world skills through challenging coursework and hands-on projects.
          </p>
        </motion.article>

        <div className="achievement_course_grid">
          <motion.article
            className="achievement_card"
            initial={{ y: 18, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <h3>Achievements</h3>
            <ul>
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            className="courses_card"
            initial={{ y: 18, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <h3>Courses & Training</h3>
            <div className="course_list">
              {courses.map((course) => (
                <div className="course_item" key={course.title}>
                  <h4>{course.title}</h4>
                  <span className="course_status">{course.status}</span>
                  <p className="text-light">{course.desc}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default Experience;
