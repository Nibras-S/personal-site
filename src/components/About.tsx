import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Award, value: '99.5%', label: 'Uptime Achievement', color: 'text-green-600' },
    { icon: TrendingUp, value: '60%', label: 'Deployment Efficiency', color: 'text-blue-600' },
    { icon: Clock, value: '3+', label: 'Years Experience', color: 'text-purple-600' },
    { icon: Users, value: '5+', label: 'Projects Delivered', color: 'text-orange-600' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="about" className="section-padding bg-dark-50 dark:bg-dark-800/50 pt-12 md:pt-16 lg:pt-24">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
        >
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-dark-800 dark:text-white">
                About <span className="gradient-text">Me</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-blue-600 rounded-full"></div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6 text-dark-600 dark:text-dark-300 leading-relaxed">
              <p className="text-lg">
                <span className="font-semibold text-dark-800 dark:text-white">Software Engineer and Cloud/DevOps Engineer</span> with 
                hands-on expertise in building scalable applications and managing cloud-native infrastructure. 
                Skilled in AWS, Terraform, Kubernetes, and CI/CD automation, with proven success in reducing 
                deployment errors by 60% and achieving 99.5% uptime in production.
              </p>
              
              <p>
                Experienced in developing full-stack applications using React.js, Node.js, and MongoDB/MySQL, 
                with secure authentication (Firebase/JWT) and optimized APIs for high performance. 
                Adept at designing automated pipelines with Jenkins, GitHub Actions, and Helm.
              </p>

              <p>
                Strong Linux, scripting, and problem-solving skills, driving operational efficiency, 
                security, and cost optimization across development and production environments. 
                Passionate about continuous learning and staying updated with the latest cloud technologies.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-xl font-semibold text-dark-800 dark:text-white">Core Expertise</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'AWS Cloud Architecture',
                  'Kubernetes & Docker',
                  'CI/CD Automation',
                  'Infrastructure as Code',
                  'Full-Stack Development',
                  'DevOps Best Practices',
                ].map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-2"
                  >
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                    <span className="text-sm font-medium">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Content - Stats */}
          <motion.div variants={itemVariants} className="space-y-6 md:space-y-8 mt-8 lg:mt-0">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {stats.map(({ icon: Icon, value, label, color }, index) => (
                <motion.div
                  key={label}
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white dark:bg-dark-800 p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-dark-100 dark:border-dark-700"
                >
                  <div className="space-y-2 sm:space-y-3">
                    <div className={`${color} bg-opacity-10 p-2 sm:p-3 rounded-xl w-fit`}>
                      <Icon size={20} className={`${color} sm:w-6 sm:h-6 w-5 h-5`} />
                    </div>
                    <div>
                      <div className={`text-2xl sm:text-3xl font-bold ${color}`}>{value}</div>
                      <div className="text-xs sm:text-sm text-dark-500 dark:text-dark-400 font-medium">{label}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Freelancing CTA Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-primary-500 to-blue-600 p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl text-white shadow-xl w-full"
            >
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl sm:text-3xl">🚀</span>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">Available for Freelance Projects</h3>
                </div>
                <p className="text-primary-50 sm:text-primary-100 leading-relaxed text-xs sm:text-sm md:text-base">
                  Looking for a Cloud & DevOps Engineer or Full-Stack Developer for your next project? 
                  I'm available for freelance work and ready to help bring your ideas to life. Whether it's 
                  cloud infrastructure setup, CI/CD automation, or full-stack development, let's discuss how 
                  I can contribute to your success.
                </p>
                <div className="flex flex-col gap-3 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white text-primary-600 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full font-semibold hover:bg-primary-50 transition-colors duration-200 text-sm sm:text-base w-full shadow-lg"
                    onClick={() => {
                      const element = document.querySelector('#contact');
                      if (element) {
                        const headerOffset = 80;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                      }
                    }}
                  >
                    Contact Me
                  </motion.button>
                  <motion.a
                    href="mailto:connectnibras@gmail.com?subject=Freelance Project Inquiry&body=Hi Nibras,%0D%0A%0D%0AI'm interested in discussing a project with you.%0D%0A%0D%0AProject Details:%0D%0A-%0D%0A%0D%0ALooking forward to hearing from you!"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="border-2 border-white text-white px-5 py-3 sm:px-6 sm:py-3.5 rounded-full font-semibold hover:bg-white hover:text-primary-600 transition-all duration-200 text-center text-sm sm:text-base w-full shadow-lg"
                  >
                    Start a Project
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
