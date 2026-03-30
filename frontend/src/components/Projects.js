import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLock, FaShieldAlt, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { apiService } from '../services/api';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await apiService.getProjects();
        if (response && response.status === 'success') {
          // Transform API data to match component structure
          const formattedProjects = response.data.map(p => ({
            id: p.id,
            title: p.title,
            description: p.description,
            tech: p.tags ? p.tags.split(',').map(t => t.trim()) : [],
            image: p.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
            category: p.category.toLowerCase().includes('mobile') ? 'mobile' :
              p.category.toLowerCase().includes('front') ? 'frontend' : 'fullstack',
            originalCategory: p.category, // Keep original for display if needed
            featured: p.is_featured,
            live_link: p.live_link,
            github_link: p.github_link,
            is_confidential: p.is_confidential
          }));
          setProjects(formattedProjects);
        }
      } catch (error) {
        console.error("Failed to fetch projects", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'featured', label: 'Featured' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'frontend', label: 'Frontend' }
  ];

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    if (filter === 'featured') return project.featured;
    return project.category === filter;
  });

  if (loading) return <div className="text-center py-5">Loading Projects...</div>;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        <motion.p
          className="text-center mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Professional work showcasing technical expertise and problem-solving abilities
        </motion.p>

        {/* Project Filters */}
        <motion.div
          className="project-filters"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {filters.map((filterItem) => (
            <button
              key={filterItem.id}
              className={`filter-btn ${filter === filterItem.id ? 'active' : ''}`}
              onClick={() => setFilter(filterItem.id)}
            >
              {filterItem.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              {/* Project Image */}
              <div className="project-image">
                <img src={project.image} alt={project.title} style={{ height: '200px', objectFit: 'cover', width: '100%' }} />
                <div className="project-overlay">
                  {project.featured && (
                    <span className="featured-badge">⭐ Featured</span>
                  )}
                  {/* Logic: Show confidential if explicit flag is true OR if no links exist */}
                  {(project.is_confidential || (!project.live_link && !project.github_link)) && (
                    <span className="private-badge"><FaLock /> Confidential</span>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="project-content">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  {/* Logic: Show shield if explicit flag is true OR if no links exist */}
                  {(project.is_confidential || (!project.live_link && !project.github_link)) && (
                    <div className="confidential-indicator">
                      <FaShieldAlt className="shield-icon" />
                      <span>Private Project</span>
                    </div>
                  )}
                </div>

                <p className="project-description">{project.description}</p>

                {/* Tech Stack */}
                <div className="project-tech">
                  {project.tech.slice(0, 4).map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="tech-tag">+{project.tech.length - 4}</span>
                  )}
                </div>

                {/* Links or Confidential Notice */}
                <div className="project-links">
                  {/* Logic: If NOT confidential and at least one link exists, show buttons. Otherwise show notice. */}
                  {(!project.is_confidential && (project.live_link || project.github_link)) ? (
                    <div className="d-flex gap-3">
                      {project.github_link && (
                        <a href={project.github_link} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-dark d-flex align-items-center gap-2">
                          <FaGithub /> Code
                        </a>
                      )}
                      {project.live_link && (
                        <a href={project.live_link} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary d-flex align-items-center gap-2">
                          <FaExternalLinkAlt /> Live Demo
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="confidential-notice">
                      <FaLock className="lock-icon" />
                      <span>Source code and demo are confidential</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Stats */}
        <motion.div
          className="github-stats mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{projects.length}</div>
              <div className="stat-label">Total Projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {projects.filter(p => p.featured).length}
              </div>
              <div className="stat-label">Featured Projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {projects.filter(p => p.category === 'fullstack').length}
              </div>
              <div className="stat-label">Full Stack</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {projects.filter(p => p.category === 'mobile').length}
              </div>
              <div className="stat-label">Mobile Apps</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;