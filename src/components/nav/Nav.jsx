import React, { useState } from "react";
import "./nav.css";
import { motion } from "framer-motion";

function Nav() {
  const [activeNav, setActiveNav] = useState("#home");

  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#portfolio", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={activeNav === link.href ? "active" : ""}
          onClick={() => setActiveNav(link.href)}
        >
          {link.label}
        </a>
      ))}
    </motion.nav>
  );
}

export default Nav;
