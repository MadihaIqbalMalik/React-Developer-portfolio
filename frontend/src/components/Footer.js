import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaCode, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Back to Top */}
          <motion.button
            className="back-to-top"
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FaArrowUp />
          </motion.button>

          {/* Footer Info */}
          <div className="footer-info">
            <div className="footer-logo">
              <FaCode className="logo-icon" />
              <span className="logo-text">Madiha Iqbal</span>
            </div>

            <p className="footer-description">
              Full Stack Developer & Game Developer creating amazing digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#game">Game Dev</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Technologies */}
          <div className="footer-tech">
            <h4>Built With</h4>
            <div className="tech-tags">
              <span className="tech-tag">React</span>
              <span className="tech-tag">Framer Motion</span>
              <span className="tech-tag">CSS3</span>
              <span className="tech-tag">JavaScript</span>
            </div>
          </div>
        </motion.div>

        {/* Footer Bottom */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p>
            © {currentYear} Madiha Iqbal. All rights reserved.
            
          </p>

  
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;