import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DownloadResume from './DownloadResume'; 
import { FaGithub, FaLinkedin, FaTwitter, FaFileDownload, FaRocket } from 'react-icons/fa';

const Hero = () => {
    const [matrixChars, setMatrixChars] = useState([]);

    useEffect(() => {
        const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ%=";
        const newChars = Array(30).fill(0).map(() => ({
            char: chars[Math.floor(Math.random() * chars.length)],
            x: Math.random() * 100,
            y: Math.random() * 100,
            speed: 0.5 + Math.random() * 1,
            size: 20 + Math.random() * 40,
            opacity: 0.1 + Math.random() * 0.3
        }));
        setMatrixChars(newChars);

        const interval = setInterval(() => {
            setMatrixChars(prev => prev.map(c => ({
                ...c,
                y: c.y > 100 ? 0 : c.y + c.speed,
                opacity: Math.sin(Date.now() / 1000 + c.x) * 0.2 + 0.3
            })));
        }, 50);

        return () => clearInterval(interval);
    }, []);
    const [text, setText] = useState('');
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const texts = [
        "Full Stack Developer",
        "Game Developer",
        "UI/UX Designer",
        "Problem Solver",
        "Tech Enthusiast"
    ];

    useEffect(() => {
        const typeWriter = () => {
            const currentText = texts[currentTextIndex];

            if (text.length < currentText.length) {
                setTimeout(() => {
                    setText(currentText.substring(0, text.length + 1));
                }, 100);
            } else {
                setTimeout(() => {
                    setText('');
                    setCurrentTextIndex((prev) => (prev + 1) % texts.length);
                }, 2000);
            }
        };

        const timer = setTimeout(typeWriter, text.length < texts[currentTextIndex].length ? 100 : 2000);
        return () => clearTimeout(timer);
    }, [text, currentTextIndex]);

    return (
        <section id="home" className="hero">
            <div className="container">
                <div className="hero-content">
                    {/* Left Side - Text Content */}
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            className="hero-badge"
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                repeatType: "reverse"
                            }}
                        >
                            🚀 Available for Work
                        </motion.div>

                        <h1 className="hero-title">
                            Hi, I'm <span className="gradient-text">Madiha Iqbal</span>
                        </h1>

                        <div className="hero-subtitle">
                            <span className="typewriter">{text}</span>
                            <span className="cursor">|</span>
                        </div>

                        <p className="hero-description">
                            I create <span className="highlight">immersive digital experiences</span> and
                            <span className="highlight"> engaging games</span> using cutting-edge technologies.
                            Passionate about clean code, performance, and user experience.
                        </p>

                        {/* CTA Buttons */}
                        <div className="hero-buttons">
                            <motion.a
                                href="#projects"
                                className="btn btn-primary"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <FaRocket /> View Projects
                            </motion.a>

                            <motion.a
                                href="#contact"
                                className="btn btn-secondary"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Contact Me
                            </motion.a>

                             <DownloadResume />
                        </div>

                        {/* Social Links */}
                        <div className="hero-social">
                            {[
                                { icon: <FaGithub />, url: 'https://github.com', label: 'GitHub' },
                                { icon: <FaLinkedin />, url: 'https://linkedin.com', label: 'LinkedIn' },
                                { icon: <FaTwitter />, url: 'https://twitter.com', label: 'Twitter' },
                            ].map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 + 0.5 }}
                                >
                                    {social.icon}
                                    <span className="tooltip">{social.label}</span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side - Visual */}
                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, x: 50, rotateY: 90 }}
                        animate={{ opacity: 1, x: 0, rotateY: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        {/* Animated Code Block */}
                        <div className="code-animation">
                            <div className="floating-matrix-chars">
                                {matrixChars.map((char, i) => (
                                    <span
                                        key={i}
                                        className="matrix-float-char"
                                        style={{
                                            left: `${char.x}%`,
                                            top: `${char.y}%`,
                                            fontSize: `${char.size}px`,
                                            opacity: char.opacity,
                                            color: i % 3 === 0 ? '#00aaff' : i % 3 === 1 ? '#00ffaa' : '#ff00ff'
                                        }}
                                    >
                                        {char.char}
                                    </span>
                                ))}
                            </div>
                            <div className="code-header">
                                <div className="code-dots">
                                    <span className="dot red"></span>
                                    <span className="dot yellow"></span>
                                    <span className="dot green"></span>
                                </div>
                                <div className="code-title">portfolio.js</div>
                            </div>
                            <pre className="code-content">
                                {`const developer = {
  name: "Madiha Iqbal",
  role: "Full Stack Developer",
  skills: ["React", "Node.js", "Three.js"],
  passion: "Creating amazing experiences",
  
  buildProject(idea) {
    return \`Turning \${idea} into reality\`;
  }
};`}
                            </pre>
                        </div>

                        {/* Floating Tech Icons */}
                        <motion.div
                            className="floating-icons"
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <div className="icon">⚛️</div>
                            <div className="icon">🎮</div>
                            <div className="icon">🚀</div>
                            <div className="icon">💻</div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;