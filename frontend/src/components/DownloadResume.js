import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFileDownload, FaSpinner, FaCheck } from 'react-icons/fa';
import jsPDF from 'jspdf';

const DownloadResume = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState(null);

  const generateResume = async () => {
    try {
      setIsGenerating(true);
      setError(null);

      // Create PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 25;
      let yPosition = margin;

      // Helper function to add text with automatic page breaks
      const addText = (text, fontSize, isBold = false, color = [0, 0, 0], align = 'left', lineHeight = 1.2) => {
        if (!text) return yPosition;
        
        pdf.setFontSize(fontSize);
        pdf.setFont('helvetica', isBold ? 'bold' : 'normal');
        pdf.setTextColor(...color);
        
        const maxWidth = pageWidth - 2 * margin;
        const splitText = pdf.splitTextToSize(text, maxWidth);
        
        for (let line of splitText) {
          if (yPosition > pageHeight - margin - 10) {
            pdf.addPage();
            yPosition = margin;
          }
          
          let xPosition = margin;
          if (align === 'center') {
            const textWidth = pdf.getStringUnitWidth(line) * fontSize / pdf.internal.scaleFactor;
            xPosition = (pageWidth - textWidth) / 2;
          } else if (align === 'right') {
            const textWidth = pdf.getStringUnitWidth(line) * fontSize / pdf.internal.scaleFactor;
            xPosition = pageWidth - margin - textWidth;
          }
          
          pdf.text(line, xPosition, yPosition);
          yPosition += fontSize * 0.35 * lineHeight;
        }
        
        return yPosition;
      };

      // Helper to add section with automatic continuation
      const addSection = (title, fontSize = 18) => {
        if (yPosition > pageHeight - margin - 30) {
          pdf.addPage();
          yPosition = margin;
        }
        
        // Section title
        pdf.setFontSize(fontSize);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 100, 200);
        pdf.text(title, margin, yPosition);
        
        // Accent line
        pdf.setDrawColor(0, 170, 255);
        pdf.setLineWidth(1.5);
        pdf.line(margin, yPosition + 2, margin + 40, yPosition + 2);
        
        yPosition += 12;
        pdf.setTextColor(0, 0, 0);
      };

      // ========== HEADER ==========
      // Name centered
      yPosition = addText('Madiha Iqbal', 36, true, [0, 50, 100], 'center', 1.1);
      yPosition += 5;
      
      // Title centered
      yPosition = addText('Full Stack Developer & Game Developer', 18, true, [0, 170, 255], 'center');
      yPosition += 25;
      
      // Professional Summary
      addSection('PROFESSIONAL SUMMARY');
      yPosition = addText('Passionate and innovative developer with expertise in full-stack web development and game design. Combines technical proficiency with creative problem-solving to build responsive applications and interactive gaming experiences. Committed to writing clean, efficient code and staying current with emerging technologies.', 12, false, [50, 50, 50]);
      yPosition += 20;

      // ========== TECHNICAL SKILLS ==========
      addSection('TECHNICAL SKILLS');
      
      // Frontend Development
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text('Frontend Development:', margin, yPosition);
      yPosition += 8;
      
      const frontendSkills = ['React', 'TypeScript', 'Next.js', 'Redux', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'];
      const frontendPerColumn = Math.ceil(frontendSkills.length / 2);
      const columnWidth = (pageWidth - 2 * margin) / 2;
      
      for (let i = 0; i < frontendSkills.length; i++) {
        const skill = frontendSkills[i];
        const column = Math.floor(i / frontendPerColumn);
        const row = i % frontendPerColumn;
        const x = margin + (column * columnWidth);
        const y = yPosition + (row * 7);
        
        // Skill bullet
        pdf.setFillColor(0, 170, 255);
        pdf.circle(x - 3, y - 1, 1, 'F');
        
        // Skill name in bold
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 0, 0);
        pdf.text(skill, x, y);
      }
      
      yPosition += (frontendPerColumn * 7) + 15;
      
      // Backend Development
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text('Backend Development:', margin, yPosition);
      yPosition += 8;
      
      const backendSkills = ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'GraphQL', 'Python', 'REST APIs'];
      const backendPerColumn = Math.ceil(backendSkills.length / 2);
      
      for (let i = 0; i < backendSkills.length; i++) {
        const skill = backendSkills[i];
        const column = Math.floor(i / backendPerColumn);
        const row = i % backendPerColumn;
        const x = margin + (column * columnWidth);
        const y = yPosition + (row * 7);
        
        pdf.setFillColor(0, 170, 255);
        pdf.circle(x - 3, y - 1, 1, 'F');
        
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 0, 0);
        pdf.text(skill, x, y);
      }
      
      yPosition += (backendPerColumn * 7) + 15;
      
      // Game Development
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text('Game Development:', margin, yPosition);
      yPosition += 8;
      
      const gameSkills = ['Unity', 'C#', 'Game Design', '2D/3D Graphics', 'Physics Engines', 'Canvas API', 'Three.js'];
      const gamePerColumn = Math.ceil(gameSkills.length / 2);
      
      for (let i = 0; i < gameSkills.length; i++) {
        const skill = gameSkills[i];
        const column = Math.floor(i / gamePerColumn);
        const row = i % gamePerColumn;
        const x = margin + (column * columnWidth);
        const y = yPosition + (row * 7);
        
        pdf.setFillColor(0, 170, 255);
        pdf.circle(x - 3, y - 1, 1, 'F');
        
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 0, 0);
        pdf.text(skill, x, y);
      }
      
      yPosition += (gamePerColumn * 7) + 15;
      
      // DevOps & Tools
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text('DevOps & Tools:', margin, yPosition);
      yPosition += 8;
      
      const devopsSkills = ['Git', 'Docker', 'AWS', 'Jest', 'Webpack', 'CI/CD', 'Firebase'];
      const devopsPerColumn = Math.ceil(devopsSkills.length / 2);
      
      for (let i = 0; i < devopsSkills.length; i++) {
        const skill = devopsSkills[i];
        const column = Math.floor(i / devopsPerColumn);
        const row = i % devopsPerColumn;
        const x = margin + (column * columnWidth);
        const y = yPosition + (row * 7);
        
        pdf.setFillColor(0, 170, 255);
        pdf.circle(x - 3, y - 1, 1, 'F');
        
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 0, 0);
        pdf.text(skill, x, y);
      }
      
      yPosition += (devopsPerColumn * 7) + 20;

      // ========== GAME DEVELOPMENT ==========
      if (yPosition > pageHeight - margin - 50) {
        pdf.addPage();
        yPosition = margin;
      }
      
      addSection('GAME DEVELOPMENT');
      
      // Game 1
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text(`Space Shooter`, margin, yPosition);
      yPosition += 7;
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(60, 60, 60);
      yPosition = addText('   2D space shooter game with particle effects and enemy AI. Features dynamic scoring system, multiple enemy types, and smooth controls.', 11, false, [60, 60, 60]);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 170, 255);
      yPosition = addText('   Technologies: JavaScript, Canvas API, Game Physics, Particle Systems', 10, true, [0, 170, 255]);
      
      yPosition += 15;
      
      // Game 2
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text(`Platformer Adventure`, margin, yPosition);
      yPosition += 7;
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(60, 60, 60);
      yPosition = addText('   2D platformer with multiple levels, power-ups, boss fights, and progressive difficulty. Includes character customization and save system.', 11, false, [60, 60, 60]);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 170, 255);
      yPosition = addText('   Technologies: Unity, C#, 2D Physics, Animation Systems, Level Design', 10, true, [0, 170, 255]);
      
      yPosition += 15;
      
      // Game 3
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text(`Puzzle Game`, margin, yPosition);
      yPosition += 7;
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(60, 60, 60);
      yPosition = addText('   Brain-teasing puzzle game with procedurally generated levels, increasing complexity, and hint system. Features minimalist design and intuitive controls.', 11, false, [60, 60, 60]);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 170, 255);
      yPosition = addText('   Technologies: React, TypeScript, Game Logic Algorithms, State Management', 10, true, [0, 170, 255]);
      
      yPosition += 20;

      // ========== FEATURED PROJECTS ==========
      if (yPosition > pageHeight - margin - 50) {
        pdf.addPage();
        yPosition = margin;
      }
      
      addSection('FEATURED PROJECTS');
      
      // Project 1
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text(`1. Portfolio Website`, margin, yPosition);
      yPosition += 7;
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(60, 60, 60);
      yPosition = addText('   Modern responsive portfolio with interactive elements, animations, and game integration. Features dark/light mode, smooth transitions, and mobile optimization.', 11, false, [60, 60, 60]);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 170, 255);
      yPosition = addText('   Built with: React, Framer Motion, CSS3, JavaScript, Responsive Design', 10, true, [0, 170, 255]);
      
      yPosition += 12;
      
      // Project 2
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text(`2. E-commerce Platform`, margin, yPosition);
      yPosition += 7;
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(60, 60, 60);
      yPosition = addText('   Full-stack e-commerce solution with user authentication, payment integration, cart management, and admin dashboard. Includes product search and filtering.', 11, false, [60, 60, 60]);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 170, 255);
      yPosition = addText('   Built with: Node.js, Express, React, MongoDB, Stripe API, JWT Authentication', 10, true, [0, 170, 255]);
      
      yPosition += 12;
      
      // Project 3
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text(`3. Task Management App`, margin, yPosition);
      yPosition += 7;
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(60, 60, 60);
      yPosition = addText('   Productivity application with drag-and-drop task organization, team collaboration, real-time updates, and progress tracking. Features calendar integration.', 11, false, [60, 60, 60]);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 170, 255);
      yPosition = addText('   Built with: Next.js, TypeScript, PostgreSQL, Socket.io, Drag & Drop API', 10, true, [0, 170, 255]);
      
      yPosition += 20;

      // ========== CONTACT INFORMATION ==========
      if (yPosition > pageHeight - margin - 40) {
        pdf.addPage();
        yPosition = margin;
      }
      
      // Divider line
      pdf.setDrawColor(0, 170, 255);
      pdf.setLineWidth(0.5);
      pdf.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 15;
      
      // Contact section
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 100, 200);
      pdf.text('CONTACT INFORMATION', pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 12;
      
      // Contact details
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      
      // Email
      pdf.text('Email:', margin + 20, yPosition);
      pdf.setFont('helvetica', 'bold');
      pdf.text('madihaiqbal@example.com', margin + 50, yPosition);
      yPosition += 8;
      
      // Phone
      pdf.setFont('helvetica', 'normal');
      pdf.text('Phone:', margin + 20, yPosition);
      pdf.setFont('helvetica', 'bold');
      pdf.text('+92 300 1234567', margin + 50, yPosition);
      yPosition += 20;
      
      // Contact note
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'italic');
      pdf.setTextColor(150, 150, 150);
      const noteText = `Contact me via email or phone for opportunities and collaborations.`;
      yPosition = addText(noteText, 10, false, [150, 150, 150], 'center');
      yPosition += 15;
      
      // Footer with date
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      const footerText = `Portfolio Resume • Generated on ${new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}`;
      pdf.text(footerText, pageWidth / 2, yPosition, { align: 'center' });

      // Save PDF
      const fileName = `Madiha_Iqbal_Resume.pdf`;
      pdf.save(fileName);

      // Show success message
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 4000);

    } catch (err) {
      console.error('Error generating resume:', err);
      setError('Failed to generate resume. Please try again.');
      
      setTimeout(() => {
        setError(null);
      }, 3000);
      
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <motion.button
        className="btn btn-secondary"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={generateResume}
        disabled={isGenerating}
        style={{
          position: 'relative',
          minWidth: '180px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          fontWeight: '600',
          padding: '14px 28px',
          fontSize: '16px',
          borderRadius: '10px',
          background: 'transparent',
          border: '2px solid var(--primary)',
          color: 'var(--primary)',
          cursor: 'pointer',
          transition: 'all 0.3s'
        }}
        whileHover={{ 
          scale: 1.05,
          background: 'var(--primary)',
          color: 'white',
          boxShadow: '0 10px 20px rgba(0, 170, 255, 0.3)'
        }}
      >
        {isGenerating ? (
          <>
            <FaSpinner className="fa-spin" style={{ marginRight: '10px' }} />
            <span>Generating Resume...</span>
          </>
        ) : (
          <>
            <FaFileDownload style={{ marginRight: '10px', fontSize: '18px' }} />
            <span>Resume</span>
          </>
        )}
      </motion.button>
      
      {/* Success Toast */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          style={{
            position: 'fixed',
            top: '30px',
            right: '30px',
            background: 'white',
            color: '#333',
            padding: '25px',
            borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            maxWidth: '450px',
            borderLeft: '8px solid #00aaff',
            borderTop: '1px solid #e0e0e0',
            borderRight: '1px solid #e0e0e0',
            borderBottom: '1px solid #e0e0e0'
          }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #00aaff, #0088cc)',
            width: '60px',
            height: '60px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            color: 'white',
            flexShrink: 0,
            boxShadow: '0 8px 20px rgba(0, 170, 255, 0.3)'
          }}>
            <FaCheck />
          </div>
          <div style={{ flex: 1 }}>
            <strong style={{ 
              fontSize: '18px', 
              display: 'block', 
              marginBottom: '8px',
              fontWeight: '700',
              color: '#2c3e50',
              letterSpacing: '-0.3px'
            }}>
              Resume Downloaded Successfully!
            </strong>
            <span style={{ 
              fontSize: '14px', 
              display: 'block',
              lineHeight: '1.6',
              color: '#555',
              marginBottom: '12px'
            }}>
              Your professional resume has been saved as "Madiha_Iqbal_Resume.pdf"
            </span>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 15px',
              background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
              borderRadius: '10px',
              border: '1px solid #dee2e6'
            }}>
              <FaFileDownload style={{ color: '#00aaff', fontSize: '16px' }} />
              <span style={{ 
                fontSize: '13px', 
                color: '#666',
                fontStyle: 'italic'
              }}>
                Check your downloads folder to open the resume
              </span>
            </div>
          </div>
          <button 
            onClick={() => setShowSuccess(false)}
            style={{ 
              background: '#f8f9fa',
              border: 'none',
              color: '#666',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              flexShrink: 0,
              transition: 'all 0.2s',
              position: 'absolute',
              top: '15px',
              right: '15px'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#ff6b6b';
              e.target.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#f8f9fa';
              e.target.style.color = '#666';
            }}
          >
            ✕
          </button>
        </motion.div>
      )}
      
      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          style={{
            position: 'fixed',
            top: '30px',
            right: '30px',
            background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
            color: 'white',
            padding: '20px 25px',
            borderRadius: '12px',
            boxShadow: '0 15px 35px rgba(255, 107, 107, 0.2)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            maxWidth: '400px',
            borderLeft: '6px solid #ffd93d'
          }}
        >
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: '15px', fontWeight: '500' }}>{error}</span>
          </div>
          <button 
            onClick={() => setError(null)}
            style={{ 
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              color: 'white',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              flexShrink: 0
            }}
          >
            ✕
          </button>
        </motion.div>
      )}
    </>
  );
};

export default DownloadResume;