import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { apiService } from '../services/api';
import { 
  FaReact, FaNodeJs, FaJs, FaHtml5, FaCss3Alt,
  FaGitAlt, FaPython, FaAws, FaDocker, FaUnity,
  FaGamepad, FaDatabase, FaSpinner
} from 'react-icons/fa';
import {
  SiTypescript, SiMongodb, SiExpress, SiRedux,
  SiNextdotjs, SiGraphql, SiJest, SiWebpack
} from 'react-icons/si';

const Skills = () => {
  const [skillsData, setSkillsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const response = await apiService.getSkills();
      
      if (response.success) {
        // Transform backend data to match frontend format
        const transformedData = transformSkillsData(response.data);
        setSkillsData(transformedData);
      } else {
        setError('Failed to load skills from server');
        loadFallbackSkills();
      }
    } catch (err) {
      console.error('Error fetching skills:', err);
      setError('Cannot connect to server. Using fallback skills.');
     loadFallbackSkills();
    } finally {
      setLoading(false);
    }
  };

  const transformSkillsData = (backendData) => {
    return backendData.map(category => ({
      title: category.title,
      skills: category.skills.map(skill => ({
        name: skill.name,
        level: skill.level,
        icon: getIconComponent(skill.icon || skill.name),
        color: skill.color || getDefaultColor(skill.name)
      }))
    }));
  };

const loadFallbackSkills = () => {
    setSkillsData(getFallbackSkills());
};

  const getIconComponent = (iconName) => {
    const iconMap = {
      'FaReact': <FaReact />,
      'SiTypescript': <SiTypescript />,
      'FaJs': <FaJs />,
      'FaHtml5': <FaHtml5 />,
      'FaCss3Alt': <FaCss3Alt />,
      'FaNodeJs': <FaNodeJs />,
      'SiExpress': <SiExpress />,
      'SiMongodb': <SiMongodb />,
      'FaPython': <FaPython />,
      'FaDatabase': <FaDatabase />,
      'FaUnity': <FaUnity />,
      'FaGamepad': <FaGamepad />,
      'FaGitAlt': <FaGitAlt />,
      'FaDocker': <FaDocker />,
      'FaAws': <FaAws />,
      'SiRedux': <SiRedux />,
      'SiNextdotjs': <SiNextdotjs />,
      'SiGraphql': <SiGraphql />,
      'SiJest': <SiJest />,
      'SiWebpack': <SiWebpack />,
    };
    
    return iconMap[iconName] || <FaReact />;
  };

  const getDefaultColor = (skillName) => {
    const colorMap = {
      'React': '#61DAFB',
      'TypeScript': '#3178C6',
      'JavaScript': '#F7DF1E',
      'Node.js': '#339933',
      'HTML5': '#E34F26',
      'CSS3': '#1572B6',
      'Python': '#3776AB',
      'Unity': '#FFFFFF',
      'Git': '#F05032',
      'Docker': '#2496ED',
      'AWS': '#FF9900',
    };
    return colorMap[skillName] || '#61DAFB';
  };

  const getFallbackSkills = () => [
    {
      title: "Frontend Development",
      skills: [
        { name: "React", level: 95, icon: <FaReact />, color: "#61DAFB" },
        { name: "TypeScript", level: 90, icon: <SiTypescript />, color: "#3178C6" },
        { name: "JavaScript", level: 95, icon: <FaJs />, color: "#F7DF1E" },
        { name: "HTML5", level: 98, icon: <FaHtml5 />, color: "#E34F26" },
        { name: "CSS3", level: 96, icon: <FaCss3Alt />, color: "#1572B6" },
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 92, icon: <FaNodeJs />, color: "#339933" },
        { name: "Express", level: 93, icon: <SiExpress />, color: "#000000" },
        { name: "MongoDB", level: 88, icon: <SiMongodb />, color: "#47A248" },
        { name: "Python", level: 87, icon: <FaPython />, color: "#3776AB" },
        { name: "PostgreSQL", level: 85, icon: <FaDatabase />, color: "#336791" },
      ]
    },
    {
      title: "Game Development",
      skills: [
        { name: "Unity", level: 90, icon: <FaUnity />, color: "#FFFFFF" },
        { name: "C#", level: 88, icon: <FaGamepad />, color: "#239120" },
        { name: "Game Design", level: 92, icon: <FaGamepad />, color: "#FF6B6B" },
      ]
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "Git", level: 92, icon: <FaGitAlt />, color: "#F05032" },
        { name: "Docker", level: 84, icon: <FaDocker />, color: "#2496ED" },
        { name: "AWS", level: 80, icon: <FaAws />, color: "#FF9900" },
      ]
    }
  ];

  if (loading) {
    return (
      <section id="skills" className="skills-section">
        <div className="container text-center py-10">
          <FaSpinner className="spinner mx-auto text-4xl" />
          <p className="mt-4">Loading skills from database...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="skills" className="skills-section">
        <div className="container">
          <div className="alert alert-warning">
            {error}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Skills & Expertise
        </motion.h2>

        <motion.p
          className="text-center mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Technologies and tools I use to bring ideas to life
        </motion.p>

        <div className="skills-container">
          {skillsData.map((category, catIndex) => (
            <SkillCategory 
              key={catIndex} 
              category={category} 
              index={catIndex} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillCategory = ({ category, index }) => (
  <motion.div
    className="skill-category card"
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
  >
    <h3>{category.title}</h3>
    
    <div className="skills-list">
      {category.skills.map((skill, skillIndex) => (
        <SkillItem 
          key={skillIndex} 
          skill={skill} 
          index={skillIndex} 
        />
      ))}
    </div>
  </motion.div>
);

const SkillItem = ({ skill, index }) => (
  <motion.div
    className="skill-item"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
  >
    <div className="skill-header">
      <div className="skill-icon" style={{ color: skill.color }}>
        {skill.icon}
      </div>
      <div className="skill-info">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-percentage">{skill.level}%</span>
      </div>
    </div>
    
    <div className="skill-bar">
      <motion.div
        className="skill-level"
        style={{ backgroundColor: skill.color }}
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: index * 0.1 }}
      />
    </div>
  </motion.div>
);

export default Skills;