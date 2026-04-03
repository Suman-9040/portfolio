import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="page">
      <div className="container">
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-text">
            <h2>About Me</h2>
            <p>
              I'm a passionate Full Stack Developer with expertise in building scalable web applications
              and delivering exceptional user experiences. With a strong foundation in both frontend and
              backend technologies, I bring ideas to life through clean, efficient code.
            </p>
            <p>
              My journey in software development started [X years] ago, and since then, I've had the
              privilege of working on diverse projects ranging from startups to enterprise-level applications.
              I believe in writing maintainable code and following best practices to ensure long-term success.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source
              projects, or sharing knowledge with the developer community.
            </p>
          </div>
          <div className="about-image">
            {/* Replace with your actual image */}
            <div className="profile-img" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '5rem',
              color: '#fff'
            }}>
              👨‍💻
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
