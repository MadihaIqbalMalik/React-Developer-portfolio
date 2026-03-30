import React from 'react';
import { motion } from 'framer-motion';
import { FaGamepad } from 'react-icons/fa';

const GameDev = () => {
  const gameProjects = [
    {
      title: "Space Shooter",
      description: "2D space shooter game with particle effects and enemy AI",
      tech: ["JavaScript", "Canvas API", "Game Physics"],
      status: "Playable Demo"
    },
    {
      title: "Platformer Adventure",
      description: "2D platformer with multiple levels, power-ups, and boss fights",
      tech: ["Unity", "C#", "2D Physics"],
      status: "In Development"
    },
    {
      title: "Puzzle Game",
      description: "Brain-teasing puzzle game with procedurally generated levels",
      tech: ["React", "TypeScript", "Game Logic"],
      status: "Completed"
    }
  ];

  return (
    <section id="game" className="game-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Game Development
        </motion.h2>
        
        <motion.p 
          className="text-center mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Interactive games and game development projects
        </motion.p>

        {/* Game Demo */}
        <motion.div 
          className="game-container card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="game-header">
            <h3>Color Blaster</h3>
          </div>
          
          <div className="game-canvas-container" style={{ position: 'relative', width: '100%', height: '600px', overflow: 'hidden', borderRadius: '8px' }}>
            <iframe 
              src="https://viralmeem.com/games/color-blaster" 
              title="Color Blaster Game"
              width="100%" 
              height="100%" 
              style={{ border: 'none' }}
              allowFullScreen
            />
          </div>
        </motion.div>

        {/* Game Projects */}
        <motion.div 
          className="game-projects mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-center mb-2">Game Development Projects</h3>
          
          <div className="projects-grid">
            {gameProjects.map((project, index) => (
              <motion.div 
                key={index}
                className="project-card card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="project-icon">
                  <FaGamepad />
                </div>
                <h4>{project.title}</h4>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
                  {project.status}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Game Dev Skills */}
        <motion.div 
          className="game-skills mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-center mb-2">Game Development Skills</h3>
          
          <div className="skills-grid">
            {[
              { skill: "Game Design", level: 90 },
              { skill: "2D/3D Graphics", level: 85 },
              { skill: "Physics Simulation", level: 80 },
              { skill: "AI Programming", level: 75 },
              { skill: "Multiplayer Networking", level: 70 },
              { skill: "Game Optimization", level: 85 },
            ].map((item, index) => (
              <div key={index} className="skill-item">
                <div className="skill-info">
                  <span className="skill-name">{item.skill}</span>
                  <span className="skill-percentage">{item.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-level"
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GameDev;