import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaDocker, FaPython } from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiMongodb, SiPostgresql, SiRedis, SiGraphql, SiNextdotjs, SiTailwindcss } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <SiJavascript />,
      skills: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Next.js', 'Tailwind CSS']
    },
    {
      title: 'Backend Development',
      icon: <FaNodeJs />,
      skills: ['Node.js', 'Express', 'Python', 'REST APIs', 'GraphQL', 'Microservices']
    },
    {
      title: 'Database & Storage',
      icon: <FaDatabase />,
      skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Supabase']
    },
    {
      title: 'DevOps & Tools',
      icon: <FaDocker />,
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Linux', 'Vercel']
    }
  ];

  return (
    <div className="page">
      <div className="container">
        <motion.div 
          className="skills-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2>My Skills & Technologies</h2>
          <div className="skills-grid">
            {skillCategories.map((category, index) => (
              <motion.div 
                key={index}
                className="skill-card"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="skill-icon">{category.icon}</div>
                <h3>{category.title}</h3>
                <ul className="skill-list">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex}>{skill}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
