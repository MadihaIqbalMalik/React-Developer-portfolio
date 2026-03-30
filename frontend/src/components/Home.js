import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import MatrixLoading from './MatrixLoading';
import Navigation from './Navigation';
import Hero from './Hero';
import Skills from './Skills';
import Projects from './Projects';
import GameDev from './GameDev';
import Contact from './Contact';
import Footer from './Footer';

const Home = () => {
    const [darkMode, setDarkMode] = useState(true);
    const [activeSection, setActiveSection] = useState('home');
    const [showMatrix, setShowMatrix] = useState(true);
    const [matrixMode, setMatrixMode] = useState(false);

    // Konami Code Easter Egg
    const konamiIndexRef = useRef(0);

    useEffect(() => {
        const konamiCode = [
            'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
            'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
            'b', 'a'
        ];

        const handleKeyDown = (e) => {
            if (e.key === konamiCode[konamiIndexRef.current]) {
                konamiIndexRef.current++;

                if (konamiIndexRef.current === konamiCode.length) {
                    // Konami code activated!
                    setShowMatrix(true);
                    setMatrixMode(true);
                    konamiIndexRef.current = 0;

                    // Show notification
                    showNotification('🎮 KONAMI CODE ACTIVATED! ENTERING MATRIX...');
                }
            } else {
                konamiIndexRef.current = 0;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const showNotification = (message) => {
        const notification = document.createElement('div');
        notification.className = 'konami-notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 500);
        }, 2500);
    };

    const handleMatrixComplete = () => {
        setShowMatrix(false);
    };

    const enterMatrix = () => {
        setShowMatrix(true);
        setMatrixMode(true);
        showNotification('ENTERING THE MATRIX...');
    };

    return (
        <div className={`App ${darkMode ? 'dark-mode' : 'light-mode'} ${matrixMode ? 'matrix-mode-active' : ''}`}>
            <AnimatePresence>
                {showMatrix && (
                    <MatrixLoading onComplete={handleMatrixComplete} />
                )}
            </AnimatePresence>

            {!showMatrix && (
                <>
                    <Navigation
                        darkMode={darkMode}
                        setDarkMode={setDarkMode}
                        activeSection={activeSection}
                        setActiveSection={setActiveSection}
                    />

                    <main>
                        <Hero />
                        <Skills />
                        <Projects />
                        <GameDev />
                        <Contact />
                    </main>

                    <Footer />

                    {/* Matrix Button */}
                    <button
                        className="matrix-button"
                        onClick={enterMatrix}
                        title="Enter The Matrix"
                    >
                        <span className="matrix-icon">[]</span>
                    </button>

                    {/* Floating Particles */}
                    <div className="particles">
                        {Array(50).fill(0).map((_, i) => (
                            <div
                                key={i}
                                className="particle"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    animationDelay: `${i * 0.1}s`,
                                    background: matrixMode ? '#00ff00' : 'var(--primary)',
                                }}
                            />
                        ))}
                    </div>

                    {/* Easter Egg Instructions */}
                    {!matrixMode && (
                        <div className="easter-instruction">
                            <span>💡 Try the Konami Code: ↑↑↓↓←→←→ba</span>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Home;
