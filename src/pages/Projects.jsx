import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiTypescript, SiNextdotjs, SiPostgresql } from 'react-icons/si';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with cart functionality, payment integration, and admin dashboard.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      icon: <SiReact size={60} />,
      github: 'https://github.com/yourusername/project1',
      live: 'https://project1.demo.com'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates, team features, and analytics.',
      tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Socket.io'],
      icon: <SiNextdotjs size={60} />,
      github: 'https://github.com/yourusername/project2',
      live: 'https://project2.demo.com'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media platforms with data visualization and reporting.',
      tags: ['React', 'Python', 'MongoDB', 'Chart.js'],
      icon: <SiMongodb size={60} />,
      github: 'https://github.com/yourusername/project3',
      live: 'https://project3.demo.com'
    },
    {
      title: 'API Gateway Service',
      description: 'Scalable API gateway with authentication, rate limiting, and request routing.',
      tags: ['Node.js', 'Redis', 'Docker', 'AWS'],
      icon: <SiNodedotjs size={60} />,
      github: 'https://github.com/yourusername/project4',
      live: null
    },
    {
      title: 'Real-time Chat Application',
      description: 'WebSocket-based chat application with rooms, direct messaging, and file sharing.',
      tags: ['React', 'Socket.io', 'Express', 'MongoDB'],
      icon: <SiReact size={60} />,
      github: 'https://github.com/yourusername/project5',
      live: 'https://project5.demo.com'
    },
    {
      title: 'Portfolio Generator',
      description: 'Automated portfolio website generator with customizable templates and deployment.',
      tags: ['TypeScript', 'Next.js', 'Tailwind', 'Vercel'],
      icon: <SiTypescript size={60} />,
      github: 'https://github.com/yourusername/project6',
      live: 'https://project6.demo.com'
    }
  ];

  return (
    <div className="page">
      <div className="container">
        <motion.div 
          className="projects-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                className="project-card"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="project-image">
                  {project.icon}
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <FaGithub /> Code
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
