import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const MatrixLoading = ({ onComplete }) => {
    const canvasRef = useRef(null);
    const [showSkip, setShowSkip] = useState(false);

    // Use refs for animation loop values to avoid closure staleness
    const progressRef = useRef(0);
    const loadingTextRef = useRef('INITIALIZING SYSTEM...');
    const frameCountRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // Function to initialize matrix parameters
        const initMatrix = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            // Responsive font size
            const fontSize = window.innerWidth < 768 ? 18 : 28;
            const columns = Math.ceil(canvas.width / fontSize); // Use ceil to cover full width

            // Initialize drops
            // We need to preserve existing drops if possible, but for simplicity and correctness on resize, 
            // we can just re-initialize or map existing ones. 
            // Let's create a new array but try to keep some randomness if we wanted, 
            // but standard matrix rain just resets or falls.
            const drops = Array(columns).fill(1);

            return { fontSize, columns, drops };
        };

        // Initialize state variables for the animation loop
        let { fontSize, columns, drops } = initMatrix();

        // Matrix characters
        const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$+-*/=%\"'#&_(),.;:?!\\|{}<>[]^~`@";

        // Create gradient
        const updateGradient = () => {
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, "#081249ff");
            gradient.addColorStop(0.5, "#0b2780ff");
            gradient.addColorStop(1, "#00aaff");
            return gradient;
        };

        let gradient = updateGradient();
        let animationId;

        const draw = () => {
            // Semi-transparent black for trail effect
            ctx.fillStyle = "rgba(7, 2, 41, 0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = gradient;
            ctx.font = `bold ${fontSize}px 'Courier New', monospace`;

            for (let i = 0; i < drops.length; i++) {
                const char = chars[Math.floor(Math.random() * chars.length)];
                const brightness = 100 + Math.random() * 155;
                ctx.fillStyle = `rgb(0, ${Math.floor(brightness * 0.8)}, 255)`;
                ctx.fillText(char, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i] += 0.5 + Math.random() * 0.5;
            }

            frameCountRef.current++;
            drawLoadingOverlay(ctx, canvas);
            animationId = requestAnimationFrame(draw);
        };

        const drawLoadingOverlay = (ctx, canvas) => {
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const progress = progressRef.current;
            const text = loadingTextRef.current;
            const isMobile = canvas.width < 768;

            // Draw glitchy border
            ctx.strokeStyle = '#0051ff';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 15]);
            ctx.beginPath();
            ctx.rect(
                isMobile ? 20 : 50,
                isMobile ? 20 : 50,
                canvas.width - (isMobile ? 40 : 100),
                canvas.height - (isMobile ? 40 : 100)
            );
            ctx.stroke();
            ctx.setLineDash([]);

            // Loading bar container
            const barWidth = Math.min(600, canvas.width * 0.8);
            const barHeight = isMobile ? 20 : 30;
            const barX = centerX - barWidth / 2;
            const barY = centerY + (isMobile ? 30 : 50);

            // Bar background
            ctx.fillStyle = 'rgba(0, 10, 50, 0.8)';
            ctx.fillRect(barX, barY, barWidth, barHeight);

            // Bar fill
            const barGradient = ctx.createLinearGradient(barX, barY, barX + barWidth, barY);
            barGradient.addColorStop(0, '#133766ff');
            barGradient.addColorStop(0.5, '#115a96ff');
            barGradient.addColorStop(1, '#00aaff');
            ctx.fillStyle = barGradient;
            ctx.fillRect(barX, barY, (barWidth * progress) / 100, barHeight);

            // Bar border
            ctx.strokeStyle = '#00d9ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(barX, barY, barWidth, barHeight);

            // Loading text - Responsive size
            ctx.fillStyle = '#00aaff';
            ctx.font = `bold ${isMobile ? '20px' : '36px'} "Courier New", monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = '#0051ff';
            ctx.shadowBlur = 10;

            // Glitch effect for text
            const glitchOffset = Math.sin(Date.now() / 100) * 2;
            ctx.fillText(text, centerX + glitchOffset, barY - (isMobile ? 40 : 60));

            // Reset shadow
            ctx.shadowBlur = 0;

            // Percentage
            ctx.fillStyle = '#ffffff';
            ctx.font = `bold ${isMobile ? '24px' : '32px'} "Courier New", monospace`;
            ctx.fillText(`${Math.floor(progress)}%`, centerX, barY + barHeight + (isMobile ? 30 : 40));

            // System info - Hide on very small screens or adjust
            if (canvas.height > 500) {
                ctx.fillStyle = '#00d9ff';
                ctx.font = `${isMobile ? '10px' : '14px'} "Courier New", monospace`;

                const padding = isMobile ? 30 : 80;
                const lineHeight = isMobile ? 15 : 20;
                const bottomOffset = isMobile ? 50 : 100;

                ctx.textAlign = 'left';
                ctx.fillText(`> FRAMES: ${frameCountRef.current}`, padding, canvas.height - bottomOffset);
                ctx.fillText(`> RES: ${canvas.width}x${canvas.height}`, padding, canvas.height - bottomOffset + lineHeight);

                if (!isMobile) {
                    ctx.fillText(`> MEMORY: ${Math.floor(progress * 2)}MB/200MB`, padding, canvas.height - bottomOffset + lineHeight * 2);
                    ctx.fillText(`> CONNECTION: ${progress > 50 ? 'SECURE' : 'ESTABLISHING...'}`, padding, canvas.height - bottomOffset + lineHeight * 3);
                }

                ctx.textAlign = 'right';
                ctx.fillText(`USER: VISITOR`, canvas.width - padding, canvas.height - bottomOffset);
                ctx.fillText(`ACCESS: ${progress > 75 ? 'GRANTED' : 'PENDING'}`, canvas.width - padding, canvas.height - bottomOffset + lineHeight);
            }
        };

        // Start animation
        draw();

        // Show skip hint
        const skipTimer = setTimeout(() => setShowSkip(true), 2000);

        // Simulate loading
        const loadingInterval = setInterval(() => {
            progressRef.current += Math.random() * 2 + 0.5;
            const currentProgress = progressRef.current;

            // Update text
            if (currentProgress < 20) loadingTextRef.current = 'MADIHA IS LOADING...';
            else if (currentProgress < 40) loadingTextRef.current = 'MADIHA IS LOADING...';
            else if (currentProgress < 60) loadingTextRef.current = 'MADIHA IS LOADING...';
            else if (currentProgress < 80) loadingTextRef.current = 'MADIHA IS LOADING...';
            else if (currentProgress < 95) loadingTextRef.current = 'MADIHA IS LOADING...';
            else loadingTextRef.current = 'ACCESS GRANTED';

            if (currentProgress >= 100) {
                progressRef.current = 100;
                clearInterval(loadingInterval);
                setTimeout(onComplete, 800);
            }
        }, 50);

        const handleResize = () => {
            const params = initMatrix();
            fontSize = params.fontSize;
            columns = params.columns;
            drops = params.drops;
            gradient = updateGradient();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            clearInterval(loadingInterval);
            clearTimeout(skipTimer);
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', handleResize);
        };
    }, [onComplete]);

    // Keyboard controls
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
                onComplete();
            }
        };
        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [onComplete]);

    return (
        <motion.div
            className="matrix-loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                overflow: 'hidden',
                zIndex: 9999
            }}
        >
            <canvas
                ref={canvasRef}
                className="matrix-canvas"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    display: 'block'
                }}
            />

            {showSkip && (
                <motion.div
                    className="skip-hint"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    style={{
                        position: 'fixed',
                        bottom: '100px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 10000,
                        width: '100%',
                        textAlign: 'center'
                    }}
                >
                    <div className="skip-text">
                        [ PRESS <span className="key">ENTER</span> TO SKIP ]
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default MatrixLoading;
