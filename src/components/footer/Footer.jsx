import React from "react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { motion } from "framer-motion";
import "./footer.css";

function Footer() {
  return (
    <footer>
      <motion.h3
        className="footer_logo"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Mayer Magdy
      </motion.h3>

      <p className="footer_tagline">Computer Science student focused on Java backend development and software engineering.</p>

      <ul className="permalinks">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#portfolio">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="footer_socials">
        <a href="mailto:mayerzakaria05@gmail.com" target="_blank" rel="noreferrer"><MdOutlineEmail /></a>
        <a href="https://www.linkedin.com/in/mayer-magdy-142b66320" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
        <a href="https://github.com/mayerzakaria" target="_blank" rel="noreferrer"><FaGithub /></a>
      </div>

      <div className="footer_copyright">
        <small>&copy; {new Date().getFullYear()} Mayer Magdy. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;
