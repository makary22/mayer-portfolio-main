import React from "react";
import "./testimonials.css";
import { motion } from "framer-motion";
import AVTR1 from "../../assets/mayer-profile.png";

const testimonials = [
  {
    name: "Ahmed N.",
    role: "CEO, HealthTech Solutions",
    review:
      "Working with Mayer was an absolute pleasure. He delivers reliable results on time without compromising quality.",
  },
  {
    name: "Mona S.",
    role: "Product Manager, EduTech Startup",
    review:
      "Mayer is amazing to work with. He's highly skilled, understanding, and cooperative - every project felt smooth and stress-free.",
  },
  {
    name: "Omar H.",
    role: "Founder, Retail Analytics",
    review:
      "His work ethic is outstanding. Mayer takes ownership of every task, communicates clearly, and delivers exceptional results.",
  },
  {
    name: "Sara T.",
    role: "Data Science Lead, Weather Insights",
    review:
      "Mayer brings technical brilliance and collaboration together. He is approachable, organized, and makes complex problems look simple.",
  },
  {
    name: "Youssef A.",
    role: "CTO, Film Festival Org.",
    review:
      "Mayer's dedication and precision are impressive. He delivered high-quality solutions ahead of schedule with excellent professionalism.",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials">
      <motion.h5
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Feedback from colleagues and collaborators
      </motion.h5>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        What People Say
      </motion.h2>

      <div className="container testimonials_container">
        {testimonials.map(({ name, review, role }, index) => (
          <motion.article
            key={index}
            className="testimonial glass-card"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="client_avatar">
              <img src={AVTR1} alt={name} />
            </div>
            <h5 className="client_name">{name}</h5>
            <small className="client_review text-light">{review}</small>
            <small className="client_role">{role}</small>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
