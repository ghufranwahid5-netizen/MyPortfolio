import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaJava, FaPython, FaReact, FaHtml5, FaCss3Alt, FaMobileAlt, FaShieldAlt 
} from 'react-icons/fa';
import { 
  SiCplusplus, SiTailwindcss, SiJavascript, SiSpringboot, SiMysql 
} from 'react-icons/si';

const Howami = () => {
  // Expanded Skills Array with Icons and Categories
  const skills = [
    { name: "Java", category: "Backend", icon: <FaJava />, color: "text-red-500" },
    { name: "C++", category: "System", icon: <SiCplusplus />, color: "text-blue-500" },
    { name: "Python", category: "Backend/AI", icon: <FaPython />, color: "text-yellow-500" },
    { name: "React", category: "Frontend", icon: <FaReact />, color: "text-cyan-400" },
    { name: "JavaScript", category: "Frontend", icon: <SiJavascript />, color: "text-yellow-400" },
    { name: "Tailwind CSS", category: "Frontend", icon: <SiTailwindcss />, color: "text-teal-400" },
    { name: "React Native", category: "Mobile", icon: <FaMobileAlt />, color: "text-purple-400" },
    { name: "Spring Boot", category: "Backend", icon: <SiSpringboot />, color: "text-green-500" },
    { name: "MySQL", category: "Database", icon: <SiMysql />, color: "text-blue-400" },
    { name: "Cyber Security", category: "Security", icon: <FaShieldAlt />, color: "text-red-400" },
    { name: "HTML5 & CSS3", category: "Frontend", icon: <FaHtml5 />, color: "text-orange-500" },
  ];

  return (
    <section id="about" className="relative py-24 bg-gray-950 overflow-hidden font-sans">
      
      {/* Background Glow Effects */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-20 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Me</span>
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE: Project / Portfolio Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center lg:justify-start order-2 lg:order-1"
          >
            <div className="relative w-full max-w-lg group">
              {/* Animated Gradient Border behind image */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-1000 group-hover:duration-200"></div>
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden border border-gray-800 bg-gray-900">
                <img 
                  src="images (1).jfif" 
                  alt="Ghufran Wahid Project" 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Bio, Experience & Skills */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col justify-center order-1 lg:order-2"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              I'm a <span className="text-blue-400">Software Engineer</span> at Crown Software House
            </h3>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              With <strong className="text-white">3 years of professional experience</strong>, I specialize in building robust, high-performance applications. My passion lies in solving complex problems and delivering secure, user-friendly digital solutions that make an impact.
            </p>

            {/* Highlights / Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl">
                <h4 className="text-2xl font-bold text-white">3+</h4>
                <p className="text-gray-400 text-sm">Years Experience</p>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl">
                <h4 className="text-2xl font-bold text-white">Crown</h4>
                <p className="text-gray-400 text-sm">Software House</p>
              </div>
            </div>

            {/* ================= EXPANDED SKILLS GRID ================= */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-xl flex items-center gap-2">
                My Core Skills
              </h4>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="flex items-center gap-3 bg-gray-900/40 border border-gray-800 p-3 rounded-xl hover:bg-gray-800/60 hover:border-blue-500/40 transition-all duration-300 cursor-default group"
                  >
                    {/* Skill Icon */}
                    <div className={`text-2xl ${skill.color} group-hover:scale-110 transition-transform duration-300`}>
                      {skill.icon}
                    </div>
                    
                    {/* Skill Text */}
                    <div className="flex flex-col">
                      <span className="text-gray-200 font-medium text-sm">{skill.name}</span>
                      <span className="text-gray-500 text-xs">{skill.category}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Howami;