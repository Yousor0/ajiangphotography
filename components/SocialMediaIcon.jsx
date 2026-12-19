"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import {
  faInstagram,
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { motion } from "framer-motion";
import { useState } from "react";

// Load Font Awesome's CSS with the page so icons are sized correctly on the
// first paint, instead of flashing large before its runtime CSS is injected.
config.autoAddCss = false;

export default function SocialMediaIcon({ className = "" }) {
  const [hovered, setHovered] = useState(null);

  const icons = [
    {
      id: "instagram",
      href: "https://www.instagram.com/ajiang.photography/",
      icon: <FontAwesomeIcon icon={faInstagram} />,
    },
    {
      id: "linkedin",
      href: "https://www.linkedin.com/in/jkeshao/",
      icon: <FontAwesomeIcon icon={faLinkedin} />,
    },
    {
      id: "github",
      href: "https://github.com/Yousor0",
      icon: <FontAwesomeIcon icon={faGithub} />,
    },
    {
      id: "email",
      href: "mailto:andrewjiang.photos@gmail.com",
      icon: <FontAwesomeIcon icon={faEnvelope} />,
    },
  ];

  return (
    <div className={`flex gap-3 text-2xl order-2 sm:order-1 ${className}`}>
      {icons.map(({ id, href, icon }) => (
        <motion.a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onHoverStart={() => setHovered(id)}
          onHoverEnd={() => setHovered(null)}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95, y: 1 }}
          animate={{
            opacity: hovered && hovered !== id ? 0.3 : 1,
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="cursor-pointer"
        >
          {icon}
        </motion.a>
      ))}
    </div>
  );
}
