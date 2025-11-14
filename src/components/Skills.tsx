import React from 'react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Cloud & DevOps',
      skills: [
        { name: 'AWS Cloud Services', level: 95, color: 'bg-orange-500' },
        { name: 'Docker & Kubernetes', level: 90, color: 'bg-blue-500' },
        { name: 'Terraform & IaC', level: 88, color: 'bg-purple-500' },
        { name: 'CI/CD Pipelines', level: 92, color: 'bg-green-500' },
        { name: 'Azure Cloud Platform', level: 80, color: 'bg-blue-600' },
        { name: 'Linux & Bash Scripting', level: 90, color: 'bg-gray-700' },
      ],
    },
    {
      title: 'Development',
      skills: [
        { name: 'React.js & Node.js', level: 90, color: 'bg-cyan-500' },
        { name: 'Python & Java', level: 85, color: 'bg-yellow-500' },
        { name: 'MongoDB & MySQL', level: 88, color: 'bg-green-600' },
        { name: 'JavaScript/TypeScript', level: 87, color: 'bg-yellow-400' },
      ],
    },
    {
      title: 'Monitoring & Tools',
      skills: [
        { name: 'Prometheus & Grafana', level: 87, color: 'bg-red-500' },
        { name: 'Jenkins & GitHub Actions', level: 92, color: 'bg-indigo-500' },
        { name: 'Git & Version Control', level: 95, color: 'bg-gray-600' },
        { name: 'CloudWatch & Logging', level: 85, color: 'bg-orange-600' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="skills" className="section-padding pt-12 md:pt-16 lg:pt-24">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-16"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-dark-800 dark:text-white">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise across cloud platforms, 
              development frameworks, and DevOps tools.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-blue-600 rounded-full mx-auto"></div>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-dark-800 dark:text-white text-center">
                  {category.title}
                </h3>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: categoryIndex * 0.1 + skillIndex * 0.05,
                        duration: 0.6 
                      }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-dark-700 dark:text-dark-300">
                          {skill.name}
                        </span>
                        <span className="text-sm font-bold text-dark-600 dark:text-dark-400">
                          {skill.level}%
                        </span>
                      </div>
                      
                      <div className="w-full bg-dark-200 dark:bg-dark-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ 
                            delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.2,
                            duration: 1,
                            ease: "easeOut"
                          }}
                          className={`h-2 rounded-full ${skill.color} relative overflow-hidden`}
                        >
                          <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h3 className="text-3xl font-bold text-dark-800 dark:text-white text-center">
              Certifications & Training
            </h3>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                { name: 'Oracle Cloud Infrastructure', status: 'Pursuing', color: 'bg-red-500' },
                { name: 'AI for All (Intel)', status: 'Completed', color: 'bg-blue-500' },
                { name: 'Python for Data Science (IBM)', status: 'Completed', color: 'bg-green-500' },
                { name: 'Full Stack Development (BWS)', status: 'Completed', color: 'bg-purple-500' },
              ].map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white dark:bg-dark-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-dark-100 dark:border-dark-700"
                >
                  <div className="space-y-3">
                    <div className={`w-12 h-12 ${cert.color} rounded-lg flex items-center justify-center text-white font-bold text-lg`}>
                      {cert.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark-800 dark:text-white text-sm">
                        {cert.name}
                      </h4>
                      <p className={`text-xs font-medium ${
                        cert.status === 'Completed' 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-orange-600 dark:text-orange-400'
                      }`}>
                        {cert.status}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
