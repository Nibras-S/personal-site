import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'ServoO Mart',
      category: 'E-Commerce Platform',
      description: 'A modern, fast, and fully cloud-powered e-commerce platform focused on grocery and household essentials in the UAE. Features include product browsing, cart management, order placement, KYC document upload for credit buyers, admin controls, vendor management, delivery OTP verification, and a mobile-first shopping interface. Designed for speed, scalability, and reliability.',
      tech: ['React (TypeScript)', 'Vite', 'React Router', 'Axios', 'Django REST Framework', 'JWT Authentication', 'PostgreSQL', 'AWS S3', 'AWS CloudFront', 'AWS RDS', 'AWS EC2', 'Nginx', 'Gunicorn', 'Route 53', 'ACM SSL', 'GitHub Actions'],
      image: '/api/placeholder/400/300',
      github: null,
      live: 'https://test.servoomart.ae',
      showLiveOnly: true,
    },
    {
      title: 'GitOps CI/CD Pipeline on AWS EKS',
      category: 'Cloud & DevOps',
      description: 'Provisioned EKS infrastructure using Terraform with reusable modules, reducing setup time by 70%. Implemented CI/CD pipeline with GitHub Actions for automated testing, linting, and Helm releases.',
      tech: ['AWS EKS', 'Terraform', 'GitHub Actions', 'Helm', 'Prometheus', 'Grafana'],
      image: '/api/placeholder/400/300',
      github: 'https://github.com/Nibras-S',
      live: null,
      showLiveOnly: false,
    },
    {
      title: 'Gym Task Management System',
      category: 'Full-Stack Web App',
      description: 'Developed using React, Express.js, MongoDB, and Tailwind CSS. Implemented membership lifecycle tracking with automatic status updates and WhatsApp Business API integration.',
      tech: ['React', 'Express.js', 'MongoDB', 'Tailwind CSS', 'WhatsApp API'],
      image: '/api/placeholder/400/300',
      github: 'https://github.com/Nibras-S',
      live: null,
      showLiveOnly: false,
    },
    {
      title: 'Easy Tank Mobile App',
      category: 'Mobile Application',
      description: 'Flutter application for immediate and scheduled fuel delivery services. Built backend with Python and MySQL database, integrated PayPal API for secure payments.',
      tech: ['Flutter', 'Python', 'MySQL', 'PayPal API'],
      image: '/api/placeholder/400/300',
      github: 'https://github.com/Nibras-S',
      live: null,
      showLiveOnly: false,
    },
    {
      title: 'AWS Auto Scaling & Monitoring',
      category: 'Infrastructure',
      description: 'Architected high-availability setup using EC2, ALB, and Auto Scaling groups with AWS WAF and Cloudflare integration. Configured CloudWatch alarms and SNS for alerts.',
      tech: ['AWS EC2', 'ALB', 'Auto Scaling', 'CloudWatch', 'SNS', 'WAF'],
      image: '/api/placeholder/400/300',
      github: 'https://github.com/Nibras-S',
      live: null,
      showLiveOnly: false,
    },
  ];

  return (
    <section id="projects" className="section-padding pt-12 md:pt-16 lg:pt-24 relative z-10">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          className="space-y-8 md:space-y-12 lg:space-y-16"
        >
          {/* Header */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-dark-800 dark:text-white">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
              A showcase of my work in cloud infrastructure, full-stack development, and DevOps automation.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-blue-600 rounded-full mx-auto"></div>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-dark-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-dark-100 dark:border-dark-700"
              >
                {/* Project Image */}
                <div className="h-48 bg-gradient-to-br from-primary-100 to-blue-100 dark:from-primary-900/20 dark:to-blue-900/20 flex items-center justify-center">
                  <div className="text-6xl opacity-50">
                    {project.category.includes('E-Commerce') || project.title.includes('ServoO') ? '🛒' :
                     project.category.includes('Cloud') ? '☁️' : 
                     project.category.includes('Mobile') ? '📱' : 
                     project.category.includes('Infrastructure') ? '⚙️' : '💻'}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900/30 px-3 py-1 rounded-full">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-dark-800 dark:text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="text-xs bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 px-2 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex space-x-4 pt-4">
                    {project.showLiveOnly && project.live ? (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 shadow-md hover:shadow-lg"
                      >
                        <ExternalLink size={18} />
                        <span>Visit Live Site</span>
                      </motion.a>
                    ) : (
                      <>
                        {project.github && (
                          <motion.a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-2 text-dark-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                          >
                            <Github size={18} />
                            <span className="text-sm font-medium">Code</span>
                          </motion.a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="text-center mt-8 md:mt-12"
          >
            <motion.a
              href="https://github.com/Nibras-S"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full font-medium transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              <Github size={20} />
              <span>View More Projects</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
