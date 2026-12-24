import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaJava, FaPython, FaReact, FaHtml5, FaCss3Alt, FaMobileAlt, FaShieldAlt, FaDatabase, FaNodeJs 
} from 'react-icons/fa';
import { 
  SiCplusplus, SiTailwindcss, SiJavascript, SiSpringboot, SiMysql 
} from 'react-icons/si';

const Skill = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Detailed skills data
  const skills = [
    { name: "Java", category: "Backend", icon: <FaJava />, color: "text-red-500", bgGlow: "bg-red-500/10", borderHover: "hover:border-red-500/50" },
    { name: "C++", category: "System", icon: <SiCplusplus />, color: "text-blue-500", bgGlow: "bg-blue-500/10", borderHover: "hover:border-blue-500/50" },
    { name: "Python", category: "Backend", icon: <FaPython />, color: "text-yellow-500", bgGlow: "bg-yellow-500/10", borderHover: "hover:border-yellow-500/50" },
    { name: "React", category: "Frontend", icon: <FaReact />, color: "text-cyan-400", bgGlow: "bg-cyan-500/10", borderHover: "hover:border-cyan-500/50" },
    { name: "JavaScript", category: "Frontend", icon: <SiJavascript />, color: "text-yellow-400", bgGlow: "bg-yellow-400/10", borderHover: "hover:border-yellow-400/50" },
    { name: "Tailwind CSS", category: "Frontend", icon: <SiTailwindcss />, color: "text-teal-400", bgGlow: "bg-teal-500/10", borderHover: "hover:border-teal-500/50" },
    { name: "React Native", category: "Mobile", icon: <FaMobileAlt />, color: "text-purple-400", bgGlow: "bg-purple-500/10", borderHover: "hover:border-purple-500/50" },
    { name: "Spring Boot", category: "Backend", icon: <SiSpringboot />, color: "text-green-500", bgGlow: "bg-green-500/10", borderHover: "hover:border-green-500/50" },
    { name: "Node.js", category: "Backend", icon: <FaNodeJs />, color: "text-green-400", bgGlow: "bg-green-400/10", borderHover: "hover:border-green-400/50" },
    { name: "JavaFX", category: "Desktop", icon: <FaJava />, color: "text-orange-400", bgGlow: "bg-orange-500/10", borderHover: "hover:border-orange-500/50" },
    { name: "MySQL", category: "Database", icon: <SiMysql />, color: "text-blue-400", bgGlow: "bg-blue-400/10", borderHover: "hover:border-blue-400/50" },
    { name: "Cyber Security", category: "Security", icon: <FaShieldAlt />, color: "text-red-400", bgGlow: "bg-red-400/10", borderHover: "hover:border-red-400/50" },
    { name: "HTML5", category: "Frontend", icon: <FaHtml5 />, color: "text-orange-500", bgGlow: "bg-orange-500/10", borderHover: "hover:border-orange-500/50" },
    { name: "CSS3", category: "Frontend", icon: <FaCss3Alt />, color: "text-blue-500", bgGlow: "bg-blue-500/10", borderHover: "hover:border-blue-500/50" },
  ];

  const categories = ["All", "Frontend", "Backend", "Mobile", "Desktop", "Database", "Security", "System"];

  const filteredSkills = activeCategory === "All" 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" }
    },
    exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.2 } }
  };

  return (
    <section id="skills" className="relative py-24 bg-gray-950 overflow-hidden font-sans">
      
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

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
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Full-Stack Web & Java Developer — building scalable, secure, and responsive digital solutions end-to-end.
          </p>
        </motion.div>

        {/* Category Filter Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/30"
                  : "bg-gray-900/40 text-gray-400 border-gray-800 hover:border-blue-500/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ y: -8, scale: 1.03 }}
                className={`relative group bg-gray-900/40 border border-gray-800 p-6 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all duration-300 ${skill.borderHover}`}
              >
                {/* Background Glow on Hover */}
                <div className={`absolute inset-0 rounded-2xl ${skill.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md`}></div>
                
                {/* Icon Container */}
                <div className={`relative z-10 text-4xl md:text-5xl ${skill.color} transform group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]`}>
                  {skill.icon}
                </div>
                
                {/* Text Container */}
                <div className="relative z-10 text-center">
                  <h3 className="text-white font-semibold text-lg mb-1">{skill.name}</h3>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider bg-gray-800/50 px-3 py-1 rounded-full">
                    {skill.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Additional Skills / Tools Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-gray-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
              <FaDatabase className="text-2xl" />
            </div>
            <div>
              <h4 className="text-white font-bold text-lg">Always Learning</h4>
              <p className="text-gray-400 text-sm">Currently exploring advanced cloud architectures and AI integrations.</p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            {["Git", "Docker", "AWS", "Linux", "Postman", "Vite"].map((tool, i) => (
              <span key={i} className="px-4 py-2 bg-gray-950 border border-gray-700 text-gray-300 text-sm rounded-lg hover:border-blue-500 hover:text-white transition-colors cursor-default">
                {tool}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Skill;