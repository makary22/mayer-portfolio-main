import React from "react";
import "./header.css";
import { motion } from "framer-motion";
import PROFILE from "../../assets/mayer-profile.png";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Header() {
  return (
    <header id="home">
      <div className="container header_container">
        <motion.div
          className="header_intro"
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="header_badge">Computer Science Student • Java Developer</h4>
          <h1 className="hero_name">
            <span>Mayer</span>
            <span>Magdy</span>
          </h1>
          <p className="hero_tagline">
            Third-year CS student specializing in Java and Spring Boot, focused on building clean and practical software systems.
          </p>

          <div className="hero_cta">
            <a href="#portfolio" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn">
              Contact Me
            </a>
          </div>

          <div className="hero_stats">
            <article>
              <strong>Java</strong>
              <span>Main Stack</span>
            </article>
            <article>
              <strong>3rd Yr</strong>
              <span>CS Major</span>
            </article>
            <article>
              <strong>OOP + DSA</strong>
              <span>Core Focus</span>
            </article>
          </div>

          <div className="hero_socials">
            <a href="https://www.linkedin.com/in/mayer-magdy-142b66320" target="_blank" rel="noreferrer">
              <FaLinkedinIn />
            </a>
            <a href="https://github.com/mayerzakaria" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
          </div>
        </motion.div>

        <motion.h1
          className="header_image-wrap"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <img src={PROFILE} alt="Mayer Magdy - Java Developer" className="hero_image" />
        </motion.h1>
      </div>
    </header>
  );
}

export default Header;
