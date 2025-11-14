import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'connectnibras@gmail.com',
      href: 'mailto:connectnibras@gmail.com',
      color: 'text-red-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+971 564342364',
      href: 'tel:+971564342364',
      color: 'text-green-500',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Dubai, UAE',
      href: '#',
      color: 'text-blue-500',
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nibras-s2002',
      color: 'hover:text-blue-600',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/Nibras-S',
      color: 'hover:text-gray-600',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-dark-50 dark:bg-dark-800/50 pt-12 md:pt-16 lg:pt-24">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-8 md:space-y-12 lg:space-y-16"
        >
          {/* Header */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-dark-800 dark:text-white">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
              Ready to collaborate on your next project? Let's discuss how I can help bring your ideas to life.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-blue-600 rounded-full mx-auto"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Contact Info */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6 md:space-y-8"
            >
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-dark-800 dark:text-white">
                  Let's Connect
                </h3>
                <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                  I'm always interested in hearing about new opportunities, 
                  whether it's a full-time position, freelance project, or just a chat about technology.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-4 p-4 bg-white dark:bg-dark-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-dark-100 dark:border-dark-700"
                  >
                    <div className={`p-3 rounded-full bg-opacity-10 ${info.color.replace('text-', 'bg-')}`}>
                      <info.icon size={24} className={info.color} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-dark-500 dark:text-dark-400">
                        {info.label}
                      </div>
                      <div className="text-dark-800 dark:text-white font-semibold">
                        {info.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-dark-800 dark:text-white">
                  Follow Me
                </h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-3 bg-white dark:bg-dark-800 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-dark-600 dark:text-dark-300 ${social.color} border border-dark-100 dark:border-dark-700`}
                      aria-label={social.label}
                    >
                      <social.icon size={24} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6 md:space-y-8 mt-8 lg:mt-0"
            >
              <div className="bg-gradient-to-br from-primary-500 to-blue-600 p-6 md:p-8 rounded-2xl text-white shadow-2xl">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold">Ready to Start?</h3>
                    <p className="text-primary-100 leading-relaxed">
                      I'm currently available for new opportunities and exciting projects. 
                      Let's discuss how we can work together to achieve your goals.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Available for opportunities</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-sm font-medium">Remote & On-site work</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-sm font-medium">Full-time & Contract</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.a
                      href="mailto:connectnibras@gmail.com?subject=Let's Connect&body=Hi Nibras,%0D%0A%0D%0AI'd like to get in touch with you.%0D%0A%0D%0ABest regards"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center space-x-2 bg-white text-primary-600 px-6 py-3 rounded-full font-medium hover:bg-primary-50 transition-colors duration-200"
                    >
                      <Mail size={18} />
                      <span>Send Email</span>
                    </motion.a>
                    <motion.a
                      href="/Nibras_S_Cloud_DevOps_Engineer.pdf"
                      download="Nibras_S_Cloud_DevOps_Engineer.pdf"
                      target="_blank"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center space-x-2 border-2 border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-primary-600 transition-all duration-200"
                    >
                      <span>Download Resume</span>
                    </motion.a>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="bg-white dark:bg-dark-800 p-4 md:p-6 rounded-xl shadow-md border border-dark-100 dark:border-dark-700 text-center">
                  <div className="text-xl md:text-2xl font-bold text-primary-600">24h</div>
                  <div className="text-xs md:text-sm text-dark-600 dark:text-dark-300">Response Time</div>
                </div>
                <div className="bg-white dark:bg-dark-800 p-4 md:p-6 rounded-xl shadow-md border border-dark-100 dark:border-dark-700 text-center">
                  <div className="text-xl md:text-2xl font-bold text-green-600">100%</div>
                  <div className="text-xs md:text-sm text-dark-600 dark:text-dark-300">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
