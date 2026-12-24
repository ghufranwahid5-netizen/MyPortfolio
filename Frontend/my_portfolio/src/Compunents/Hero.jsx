import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  // Skills list including your 3 years experience
  const skills = [
    "Full Stack Developer",
    "3 Years Experience",
    "Java",
    "JavaFX",
    "React",
    "Tailwind CSS",
    "React Native",
    "Cyber Security"
  ];

  // Typing Animation Logic
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 100;
    const skill = skills[currentSkillIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        setCurrentText(skill.substring(0, currentText.length + 1));
        if (currentText === skill) {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        // Deleting
        setCurrentText(skill.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentSkillIndex((prev) => (prev + 1) % skills.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentSkillIndex, skills]);

  return (
    <section className="relative min-h-screen bg-gray-950 flex items-center justify-center overflow-hidden px-6 lg:px-20 pt-20 font-sans">
      
      {/* Background Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* LEFT SIDE: Text & Skills */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center order-2 lg:order-1"
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-blue-400 font-semibold tracking-wide uppercase mb-4"
          >
            Hello, I'm
          </motion.p>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Ghufran <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Wahid</span>
          </h1>

          <div className="text-2xl md:text-3xl font-medium text-gray-300 mb-8 h-10 flex items-center">
            I am a <span className="text-white ml-2 border-r-2 border-blue-400 pr-1 animate-pulse">{currentText}</span>
          </div>

          <p className="text-gray-400 text-lg mb-10 max-w-lg leading-relaxed">
            A passionate developer with 3 years of experience dedicated to building secure, scalable, and beautiful digital experiences. From backend logic in Java to stunning user interfaces in React.
          </p>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact" 
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              Contact Me
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects" 
              className="px-8 py-3 bg-transparent border border-gray-600 text-white hover:border-gray-400 font-semibold rounded-full transition-colors duration-300"
            >
              View Projects
            </motion.a>
          </div>
        </motion.div>

        {/* RIGHT SIDE: Image (Original Color) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex justify-center lg:justify-end order-1 lg:order-2"
        >
          <div className="relative w-72 h-80 md:w-96 md:h-[500px] group">
            {/* Animated Gradient Border behind image */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-[2rem] blur opacity-30 group-hover:opacity-70 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            
            {/* Image Container */}
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden flex items-center justify-center">
              <img 
                src="portfiol.jpeg" 
                alt="Ghufran Wahid" 
                className="w-full h-full object-cover object-center drop-shadow-2xl transition-all duration-500"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;