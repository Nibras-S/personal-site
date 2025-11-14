import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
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
        duration: 0.5,
      },
    },
  };

  return (
    <section id="home" className="min-h-[85vh] md:min-h-screen flex items-center justify-center relative overflow-hidden pb-8 md:pb-0">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-blue-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 z-0"></div>
      <div className="absolute inset-0 opacity-30 dark:opacity-20 z-0">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container-custom section-padding relative z-10 pt-20 sm:pt-24 md:pt-32 pb-8 md:pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center min-h-[60vh] md:min-h-[70vh]"
        >
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center space-x-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-4 py-2 rounded-full text-sm font-medium"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Available for opportunities</span>
              </motion.div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span className="text-dark-800 dark:text-white">Hi, I'm </span>
                <span className="gradient-text">Nibras S</span>
              </h1>

              <div className="text-lg sm:text-xl md:text-2xl text-dark-600 dark:text-dark-300 space-y-2">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex items-center space-x-2"
                >
                  <span>Cloud & DevOps Engineer</span>
                  <span className="text-2xl">☁️</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.0 }}
                  className="flex items-center space-x-2"
                >
                  <span>Full-Stack Developer</span>
                  <span className="text-2xl">💻</span>
                </motion.div>
              </div>
            </motion.div>

              <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-dark-600 dark:text-dark-300 leading-relaxed max-w-2xl"
            >
              Passionate about building scalable cloud-native solutions and automating infrastructure. 
              Specialized in AWS, Kubernetes, and modern development practices with a proven track record 
              of <span className="font-semibold text-primary-600">99.5% uptime</span> and 
              <span className="font-semibold text-primary-600"> 60% deployment efficiency</span> improvements.
            </motion.p>

            <motion.div variants={itemVariants} className="flex items-center space-x-2 text-dark-500 dark:text-dark-400">
              <MapPin size={18} />
              <span>Dubai, UAE</span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector('#contact');
                  if (element) {
                    const headerOffset = 80;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                  }
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 sm:px-8 py-3 rounded-full font-medium transition-colors duration-200 shadow-lg hover:shadow-xl text-center text-sm sm:text-base"
              >
                Let's Connect
              </motion.a>
              
              <motion.a
                href="/Nibras_S_Cloud_DevOps_Engineer.pdf"
                download="Nibras_S_Cloud_DevOps_Engineer.pdf"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-6 sm:px-8 py-3 rounded-full font-medium transition-all duration-200 text-center text-sm sm:text-base"
              >
                View Resume
              </motion.a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex space-x-6">
              {[
                { icon: Github, href: 'https://github.com/Nibras-S', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/nibras-s2002', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:connectnibras@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => {
                const emailHref = label === 'Email' 
                  ? 'mailto:connectnibras@gmail.com?subject=Let\'s Connect&body=Hi Nibras,%0D%0A%0D%0AI\'d like to get in touch with you.%0D%0A%0D%0ABest regards'
                  : href;
                return (
                  <motion.a
                    key={label}
                    href={emailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 rounded-full hover:bg-primary-100 hover:text-primary-600 dark:hover:bg-primary-900/30 dark:hover:text-primary-400 transition-all duration-200"
                    aria-label={label}
                  >
                    <Icon size={24} />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Content - Professional Image */}
          <motion.div
            variants={itemVariants}
            className="relative flex justify-center lg:justify-end mt-8 lg:mt-0"
          >
            <div className="relative">
              {/* Background Decorations */}
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -top-4 -right-4 w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 border-2 border-primary-200 dark:border-primary-800 rounded-full opacity-30"
              ></motion.div>
              
              <motion.div
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -bottom-4 -left-4 w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64 border-2 border-blue-200 dark:border-blue-800 rounded-full opacity-20"
              ></motion.div>

              {/* Professional Image */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="relative z-10"
              >
                <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl bg-gradient-to-br from-primary-100 to-blue-100 dark:from-primary-900/20 dark:to-blue-900/20 ring-4 ring-primary-200 dark:ring-primary-800">
                  <img
                    src="/nibras-professional.jpg"
                    alt="Nibras S - Cloud & DevOps Engineer"
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                    onError={(e) => {
                      // Fallback if image doesn't load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      if (target.parentElement) {
                        target.parentElement.innerHTML = `
                          <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-500 to-blue-600 text-white">
                            <div class="text-center">
                              <div class="text-6xl font-bold mb-4">NS</div>
                              <div class="text-lg">Nibras S</div>
                              <div class="text-sm opacity-90">Cloud & DevOps Engineer</div>
                            </div>
                          </div>
                        `;
                      }
                    }}
                  />
                </div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 -left-4 sm:top-8 sm:-left-8 bg-white dark:bg-dark-800 p-3 sm:p-4 rounded-xl shadow-lg"
              >
                <div className="text-xl sm:text-2xl">☁️</div>
                <div className="text-xs font-medium text-dark-600 dark:text-dark-300">AWS</div>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-4 -right-4 sm:bottom-8 sm:-right-8 bg-white dark:bg-dark-800 p-3 sm:p-4 rounded-xl shadow-lg"
              >
                <div className="text-xl sm:text-2xl">⚙️</div>
                <div className="text-xs font-medium text-dark-600 dark:text-dark-300">K8s</div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center space-y-2 text-dark-400 dark:text-dark-500"
          >
            <span className="text-sm font-medium">Scroll to explore</span>
            <ArrowDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
