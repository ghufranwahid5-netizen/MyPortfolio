import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, FaExternalLinkAlt, FaReact, FaJava, FaNodeJs, FaDatabase, FaMobileAlt, FaShieldAlt 
} from 'react-icons/fa';
import { 
  SiSpringboot, SiTailwindcss, SiMysql, SiJavascript, SiMongodb, SiFirebase 
} from 'react-icons/si';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  // Projects data — replace with your own
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce web app with product catalog, cart, authentication, and admin dashboard. Built with Spring Boot backend and React frontend.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      category: "Web",
      tech: [
        { name: "React", icon: <FaReact /> },
        { name: "Spring Boot", icon: <SiSpringboot /> },
        { name: "MySQL", icon: <SiMysql /> },
        { name: "Tailwind", icon: <SiTailwindcss /> },
      ],
      github: "https://github.com/yourusername/ecommerce",
      live: "https://your-ecommerce-demo.com",
      featured: true,
    },
    {
      title: "JavaFX Inventory Manager",
      description: "Desktop inventory management system built with JavaFX. Features CRUD operations, real-time stock tracking, and PDF report generation.",
      image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
      category: "Desktop",
      tech: [
        { name: "Java", icon: <FaJava /> },
        { name: "JavaFX", icon: <FaJava /> },
        { name: "MySQL", icon: <SiMysql /> },
      ],
      github: "https://github.com/yourusername/inventory-javafx",
      live: null,
      featured: true,
    },
    {
      title: "Task Management API",
      description: "RESTful API for task management with JWT authentication, role-based access control, and MongoDB persistence.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      category: "Backend",
      tech: [
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "JavaScript", icon: <SiJavascript /> },
      ],
      github: "https://github.com/yourusername/task-api",
      live: null,
      featured: false,
    },
    {
      title: "Fitness Tracker Mobile App",
      description: "Cross-platform mobile app for tracking workouts, calories, and progress with Firebase sync and offline support.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
      category: "Mobile",
      tech: [
        { name: "React Native", icon: <FaMobileAlt /> },
        { name: "Firebase", icon: <SiFirebase /> },
      ],
      github: "https://github.com/yourusername/fitness-app",
      live: "https://your-fitness-demo.com",
      featured: false,
    },
    {
      title: "SecureAuth System",
      description: "Authentication microservice with OAuth2, rate limiting, encrypted credentials, and security audit logging.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
      category: "Security",
      tech: [
        { name: "Spring Boot", icon: <SiSpringboot /> },
        { name: "Java", icon: <FaJava /> },
        { name: "MySQL", icon: <SiMysql /> },
      ],
      github: "https://github.com/yourusername/secure-auth",
      live: null,
      featured: false,
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio built with React, Tailwind CSS, and Framer Motion featuring smooth animations and responsive design.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
      category: "Web",
      tech: [
        { name: "React", icon: <FaReact /> },
        { name: "Tailwind", icon: <SiTailwindcss /> },
        { name: "JavaScript", icon: <SiJavascript /> },
      ],
      github: "https://github.com/yourusername/portfolio",
      live: "https://your-portfolio.com",
      featured: false,
    },
  ];

  const filters = ["All", "Web", "Backend", "Mobile", "Desktop", "Security"];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
  };

  return (
    <section id="projects" className="relative py-24 bg-gray-950 overflow-hidden font-sans">
      
      {/* Background Glow Effects */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-20 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my work — from full-stack web apps to desktop tools and mobile experiences.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeFilter === filter
                  ? "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/30"
                  : "bg-gray-900/40 text-gray-400 border-gray-800 hover:border-blue-500/50 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ y: -8 }}
                className="relative group bg-gray-900/40 border border-gray-800 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent"></div>
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <span className="absolute top-4 left-4 px-3 py-1 bg-blue-500/90 text-white text-xs font-bold rounded-full backdrop-blur-sm">
                      ⭐ Featured
                    </span>
                  )}

                  {/* Category Badge */}
                  <span className="absolute top-4 right-4 px-3 py-1 bg-gray-950/80 backdrop-blur-sm text-gray-300 text-xs font-medium rounded-full border border-gray-700">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-white font-bold text-xl mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t, i) => (
                      <span 
                        key={i}
                        className="flex items-center gap-1.5 px-3 py-1 bg-gray-800/60 border border-gray-700/50 text-gray-300 text-xs rounded-full"
                      >
                        <span className="text-blue-400">{t.icon}</span>
                        {t.name}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        <FaGithub className="text-lg" />
                        Code
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        <FaExternalLinkAlt className="text-sm" />
                        Live Demo
                      </a>
                    )}
                    {!project.live && project.github && (
                      <div className="flex-1 flex items-center justify-center px-4 py-2 bg-gray-800/40 border border-gray-700/50 text-gray-500 text-sm font-medium rounded-lg cursor-default">
                        Code Only
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-gray-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
              <FaGithub className="text-2xl" />
            </div>
            <div>
              <h4 className="text-white font-bold text-lg">Want to see more?</h4>
              <p className="text-gray-400 text-sm">Explore all my projects and contributions on GitHub.</p>
            </div>
          </div>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl transition-all hover:scale-105 shadow-lg shadow-blue-500/30"
          >
            <FaGithub className="text-xl" />
            Visit GitHub
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;