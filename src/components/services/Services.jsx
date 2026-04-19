import React from "react";
import { MdDesignServices } from "react-icons/md";
import { motion } from "framer-motion";
import "./services.css";
import { FaBrain, FaDatabase, FaChartLine, FaCloud, FaLanguage, FaEye, FaGauge } from "react-icons/fa6";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { y: 50, opacity: 0, scale: 0.9 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};

function Services() {
  const serviceCards = [
    { icon: MdDesignServices, title: "Custom ML Models", desc: "Designed for your data and goals, delivering solutions that actually work." },
    { icon: FaDatabase, title: "Data Cleaning & Feature Engineering", desc: "Turn messy data into actionable insights." },
    { icon: FaChartLine, title: "Predictive Analytics", desc: "Anticipate trends and make smarter decisions." },
    { icon: FaCloud, title: "AI Deployment on Azure", desc: "Seamless, scalable, real-world integration." },
    { icon: FaLanguage, title: "NLP & Text Analysis", desc: "Extract insights and turn text into strategy." },
    { icon: FaEye, title: "Computer Vision", desc: "Automate tasks and enhance efficiency." },
    { icon: FaGauge, title: "Model Optimization", desc: "Fast, accurate, reliable AI performance." },
    { icon: FaBrain, title: "Data Visualization", desc: "Clear visuals that tell the story behind the data." },
  ];

  return (
    <section id="services">
      <motion.h5
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        What I Offer
      </motion.h5>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Offered Services
      </motion.h2>

      <motion.div
        className="container container_services"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {serviceCards.map(({ icon: Icon, title, desc }) => (
          <motion.article
            key={title}
            className="card"
            variants={cardVariants}
            whileHover={{
              scale: 1.03,
              boxShadow: "0 20px 40px rgba(0, 210, 255, 0.2)",
            }}
          >
            <Icon className="icon" />
            <h3>{title}</h3>
            <p className="text-light">{desc}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

export default Services;
