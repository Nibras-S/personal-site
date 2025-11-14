import React from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

const SkillsTools: React.FC = () => {
  const techCategories = [
    {
      title: 'Cloud & DevOps / Monitoring',
      technologies: [
        { name: 'AWS', icon: 'aws', iconUrl: 'https://skillicons.dev/icons?i=aws' },
        { name: 'Azure', icon: 'azure', iconUrl: 'https://skillicons.dev/icons?i=azure' },
        { name: 'Docker', icon: 'docker', iconUrl: 'https://skillicons.dev/icons?i=docker' },
        { name: 'Kubernetes', icon: 'kubernetes', iconUrl: 'https://skillicons.dev/icons?i=kubernetes' },
        { name: 'Jenkins', icon: 'jenkins', iconUrl: 'https://skillicons.dev/icons?i=jenkins' },
        { name: 'Terraform', icon: 'terraform', iconUrl: 'https://skillicons.dev/icons?i=terraform' },
        { name: 'Bash', icon: 'bash', iconUrl: 'https://skillicons.dev/icons?i=bash' },
        { name: 'Nginx', icon: 'nginx', iconUrl: 'https://skillicons.dev/icons?i=nginx' },
        { name: 'GitHub Actions', icon: 'githubactions', iconUrl: 'https://skillicons.dev/icons?i=githubactions' },
        { name: 'Prometheus', icon: 'prometheus', iconUrl: 'https://skillicons.dev/icons?i=prometheus' },
        { name: 'Grafana', icon: 'grafana', iconUrl: 'https://skillicons.dev/icons?i=grafana' },
      ],
    },
    {
      title: 'Programming Languages',
      technologies: [
        { name: 'C', icon: 'c', iconUrl: 'https://skillicons.dev/icons?i=c' },
        { name: 'Java', icon: 'java', iconUrl: 'https://skillicons.dev/icons?i=java' },
        { name: 'Python', icon: 'python', iconUrl: 'https://skillicons.dev/icons?i=python' },
        { name: 'JavaScript', icon: 'javascript', iconUrl: 'https://skillicons.dev/icons?i=javascript' },
      ],
    },
    {
      title: 'Frontend Development',
      technologies: [
        { name: 'React', icon: 'react', iconUrl: 'https://skillicons.dev/icons?i=react' },
        { name: 'Bootstrap', icon: 'bootstrap', iconUrl: 'https://skillicons.dev/icons?i=bootstrap' },
        { name: 'Tailwind CSS', icon: 'tailwind', iconUrl: 'https://skillicons.dev/icons?i=tailwind' },
        { name: 'HTML5', icon: 'html', iconUrl: 'https://skillicons.dev/icons?i=html' },
        { name: 'CSS3', icon: 'css', iconUrl: 'https://skillicons.dev/icons?i=css' },
      ],
    },
    {
      title: 'Backend Development',
      technologies: [
        { name: 'Node.js', icon: 'nodejs', iconUrl: 'https://skillicons.dev/icons?i=nodejs' },
        { name: 'Express.js', icon: 'express', iconUrl: 'https://skillicons.dev/icons?i=express' },
        { name: 'Spring Boot', icon: 'spring', iconUrl: 'https://skillicons.dev/icons?i=spring' },
      ],
    },
    {
      title: 'Databases',
      technologies: [
        { name: 'MongoDB', icon: 'mongodb', iconUrl: 'https://skillicons.dev/icons?i=mongodb' },
        { name: 'MySQL', icon: 'mysql', iconUrl: 'https://skillicons.dev/icons?i=mysql' },
        { name: 'PostgreSQL', icon: 'postgresql', iconUrl: 'https://skillicons.dev/icons?i=postgresql' },
        { name: 'Redis', icon: 'redis', iconUrl: 'https://skillicons.dev/icons?i=redis' },
      ],
    },
    {
      title: 'Tools & Software',
      technologies: [
        { name: 'Git', icon: 'git', iconUrl: 'https://skillicons.dev/icons?i=git' },
        { name: 'Postman', icon: 'postman', iconUrl: 'https://skillicons.dev/icons?i=postman' },
        { name: 'Figma', icon: 'figma', iconUrl: 'https://skillicons.dev/icons?i=figma' },
        { name: 'Linux', icon: 'linux', iconUrl: 'https://skillicons.dev/icons?i=linux' },
      ],
    },
  ];

  return (
    <section id="skills-tools" className="section-padding bg-dark-50 dark:bg-dark-800/50 pt-12 md:pt-16 lg:pt-24">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-12 md:space-y-16"
        >
          {/* Header */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-3 mb-8"
          >
            <Wrench className="text-primary-600 dark:text-primary-400" size={28} />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-800 dark:text-white">
              Skills & Tools
            </h2>
          </motion.div>

          {/* Technology Categories */}
          <div className="space-y-10 md:space-y-12">
            {techCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
                className="space-y-4"
              >
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-dark-700 dark:text-dark-300 mb-3 sm:mb-4">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
                  {category.technologies.map((tech, techIndex) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: categoryIndex * 0.1 + techIndex * 0.05,
                        duration: 0.4 
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="group relative"
                    >
                      <div className="flex items-center space-x-2 bg-white dark:bg-dark-800 px-2.5 sm:px-3 py-2 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-dark-100 dark:border-dark-700 cursor-pointer group/item">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center bg-white dark:bg-dark-700 p-1 sm:p-1.5 shadow-sm overflow-hidden flex-shrink-0">
                          <img 
                            src={tech.iconUrl} 
                            alt={tech.name}
                            className="w-full h-full object-contain"
                            loading="lazy"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              if (target.parentElement) {
                                target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center text-xs font-bold text-dark-600 dark:text-dark-300">${tech.name.charAt(0)}</div>`;
                              }
                            }}
                          />
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-dark-700 dark:text-dark-300 group-hover/item:text-primary-600 dark:group-hover/item:text-primary-400 transition-colors whitespace-nowrap">
                          {tech.name}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsTools;

