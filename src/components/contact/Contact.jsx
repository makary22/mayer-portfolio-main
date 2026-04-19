import React from "react";
import "./contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { motion } from "framer-motion";

function Contact() {
  const ContactData = [
    {
      id: 1,
      icon: <MdOutlineEmail />,
      title: "Email",
      info: "mayerzakaria05@gmail.com",
      link: "mailto:mayerzakaria05@gmail.com",
    },

    {
      id: 2,
      icon: <FiPhoneCall />,
      title: "Phone",
      info: "01271251110",
      link: "tel:+201271251110",
    },
    {
      id: 3,
      icon: <FaLinkedinIn />,
      title: "LinkedIn",
      info: "mayer-magdy-142b66320",
      link: "https://www.linkedin.com/in/mayer-magdy-142b66320",
    },
    {
      id: 4,
      icon: <FaGithub />,
      title: "GitHub",
      info: "mayerzakaria",
      link: "https://github.com/mayerzakaria",
    },
  ];

  return (
    <section id="contact">
      <motion.h5
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Open to Java and backend opportunities
      </motion.h5>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Contact Me
      </motion.h2>

      <div className="container contact_container">
        <motion.div
          className="contact_intro"
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>
            I would love to collaborate on software projects and internships where I can contribute with Java, Spring Boot, testing, and problem-solving skills.
          </p>
          <div className="contact_cta_buttons">
            <a className="btn btn-primary" href="mailto:mayerzakaria05@gmail.com">Send Email</a>
            <a className="btn" href="tel:+201271251110">Call Me</a>
          </div>
        </motion.div>

        <motion.div
          className="contact_options"
          initial={{ x: 30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {ContactData.map(({ id, icon, title, info, link }, index) => (
            <motion.article
              key={id}
              className="contact_option"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              {icon}
              <h4>{title}</h4>
              <h5 className="text-light">{info}</h5>
              <a href={link} target="_blank" rel="noreferrer">
                Open
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
