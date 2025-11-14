import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Building } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Cloud Engineer',
      company: 'Servoo',
      location: 'Abu Dhabi, UAE',
      period: 'July 2025 – Present',
      description: 'Architected secure cloud infrastructure for grocery e-commerce platform using private S3 buckets, CloudFront CDN, Route 53, ACM SSL certificates, and RDS PostgreSQL.',
      achievements: [
        'Implemented AWS WAF rules reducing security exposure by 40%',
        'Automated CI/CD pipelines reducing deployment time by 50%',
        'Deployed Python/Django backend on private EC2 instances',
      ],
      color: 'bg-blue-500',
    },
    {
      title: 'AWS Cloud & DevOps Engineer',
      company: 'B-Soft',
      location: 'Bangalore, India',
      period: 'Jul 2024 – Jun 2025',
      description: 'Designed and implemented secure AWS VPC architectures with public/private subnets, NAT gateways, IAM roles, and security groups.',
      achievements: [
        'Reduced security exposure by 40% through proper architecture',
        'Built CI/CD pipelines reducing deployment errors by 60%',
        'Achieved 99.5% uptime on AWS EKS and AKS workloads',
        'Optimized AWS infrastructure costs by 25%',
      ],
      color: 'bg-green-500',
    },
    {
      title: 'Full Stack Web Developer',
      company: 'Insite Pixels',
      location: 'Kannur, India',
      period: 'May 2022 – Jun 2024',
      description: 'Designed and developed responsive web applications for clients in the fitness and automotive sectors using React.js, Tailwind CSS, and JavaScript.',
      achievements: [
        'Built REST APIs with Node.js and Express.js',
        'Implemented secure Firebase Authentication (JWT)',
        'Optimized database queries reducing API response times by 30%',
        'Automated deployments with GitHub Actions CI/CD',
      ],
      color: 'bg-purple-500',
    },
  ];

  return (
    <section id="experience" className="section-padding bg-dark-50 dark:bg-dark-800/50 pb-12 md:pb-16 lg:pb-24 relative z-10">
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
              Work <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
              My professional journey in cloud engineering, DevOps, and full-stack development.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-blue-600 rounded-full mx-auto"></div>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 to-blue-600 hidden md:block"></div>

            <div className="space-y-8 md:space-y-10 lg:space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-6 w-4 h-4 ${exp.color} rounded-full border-4 border-white dark:border-dark-900 hidden md:block`}></div>

                  {/* Content */}
                  <div className="md:ml-20">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-white dark:bg-dark-800 p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-dark-100 dark:border-dark-700"
                    >
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-2">
                            <h3 className="text-2xl font-bold text-dark-800 dark:text-white">
                              {exp.title}
                            </h3>
                            <div className="flex items-center space-x-4 text-dark-600 dark:text-dark-300">
                              <div className="flex items-center space-x-2">
                                <Building size={16} />
                                <span className="font-medium">{exp.company}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <MapPin size={16} />
                                <span>{exp.location}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 bg-dark-100 dark:bg-dark-700 px-4 py-2 rounded-full">
                            <Calendar size={16} className="text-primary-600" />
                            <span className="text-sm font-medium text-dark-600 dark:text-dark-300">
                              {exp.period}
                            </span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                          {exp.description}
                        </p>

                        {/* Achievements */}
                        <div className="space-y-2">
                          <h4 className="font-semibold text-dark-800 dark:text-white">Key Achievements:</h4>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, achIndex) => (
                              <motion.li
                                key={achIndex}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.2 + achIndex * 0.1 }}
                                className="flex items-start space-x-3"
                              >
                                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed">
                                  {achievement}
                                </span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
