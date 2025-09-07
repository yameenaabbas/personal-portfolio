import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Mail, Code, Palette, Terminal, Lightbulb } from 'lucide-react';
import newProfileImage from 'figma:asset/63f703d5ecfca45c1b9f9f5f574d729dd1a7c83e.png';

export function Hero() {
  const [activeSection, setActiveSection] = useState<'designer' | 'coder' | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current && !isMobile) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        const centerX = 50;
        
        setMousePosition({ x, y });
        
        if (x < centerX) {
          setActiveSection('designer');
        } else {
          setActiveSection('coder');
        }
      }
    };

    const handleMouseLeave = () => {
      if (!isMobile) {
        setActiveSection(null);
        setMousePosition({ x: 50, y: 50 });
      }
    };

    const container = containerRef.current;
    if (container && !isMobile) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
      return () => {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [isMobile]);

  const handleMobileTouch = (section: 'designer' | 'coder') => {
    if (isMobile) {
      setActiveSection(activeSection === section ? null : section);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={containerRef}
      className={`min-h-screen flex items-center bg-background relative overflow-hidden ${!isMobile ? 'cursor-none' : ''}`}
    >
      {/* Custom Cursor - Desktop Only */}
      {!isMobile && (
        <motion.div
          className="fixed w-6 h-6 bg-white rounded-full pointer-events-none z-50 mix-blend-difference border-2 border-black"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
          animate={{
            scale: activeSection ? 1.5 : 1,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
        />
      )}

      {/* Optimized Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <div className="w-full h-full flex items-center justify-center">
          <img
            src={newProfileImage}
            alt="Yameena Abbas"
            className="w-auto h-full max-w-none object-cover object-center"
            style={{ 
              maxHeight: '100vh',
              width: 'auto',
              filter: 'contrast(1.1) brightness(1.05) saturate(1.1)'
            }}
          />
        </div>
        
        {/* Dynamic Color Overlays */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-gray-500/70 via-gray-600/60 to-transparent"
          style={{
            clipPath: `polygon(0 0, ${mousePosition.x}% 0, ${mousePosition.x}% 100%, 0 100%)`
          }}
          animate={{
            opacity: activeSection === 'designer' ? 0.8 : 0.3
          }}
          transition={{ duration: 0.3 }}
        />
        
        <motion.div
          className="absolute inset-0 bg-gradient-to-l from-gray-600/70 via-gray-700/60 to-transparent"
          style={{
            clipPath: `polygon(${mousePosition.x}% 0, 100% 0, 100% 100%, ${mousePosition.x}% 100%)`
          }}
          animate={{
            opacity: activeSection === 'coder' ? 0.8 : 0.3
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Base overlay for contrast */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Split Screen Content */}
      <div className="w-full h-full grid grid-cols-1 lg:grid-cols-2 relative z-10">
        
        {/* Designer Side */}
        <motion.div
          className={`flex items-center justify-center p-8 lg:p-16 transition-all duration-500`}
          onClick={() => handleMobileTouch('designer')}
        >
          <div className="max-w-md text-center lg:text-left space-y-6 lg:space-y-8">
            
            {/* Designer Icon */}
            <motion.div
              className="flex justify-center lg:justify-start"
              animate={{
                scale: activeSection === 'designer' ? 1.2 : 1,
                rotate: activeSection === 'designer' ? 5 : 0
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                <Palette className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
              </div>
            </motion.div>

            {/* Designer Content */}
            <motion.div
              animate={{
                y: activeSection === 'designer' ? -10 : 0,
                opacity: activeSection === 'designer' ? 1 : 0.8
              }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-medium tracking-tight mb-3 lg:mb-4 text-white">
                Designer
              </h2>
              <p className="text-base lg:text-lg text-white/90 leading-relaxed mb-4 lg:mb-6">
                I create beautiful, intuitive user experiences with a focus on 
                clean aesthetics and user-centered design principles.
              </p>
              
              {/* Designer Skills */}
              <AnimatePresence>
                {activeSection === 'designer' && (
                  <motion.div
                    className="space-y-2 lg:space-y-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: 0.1 }}
                  >
                    {['UI/UX Design', 'Prototyping', 'Visual Design', 'User Research'].map((skill, index) => (
                      <motion.div
                        key={skill}
                        className="flex items-center justify-center lg:justify-start gap-3 text-sm text-white/80"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                      >
                        <Lightbulb className="w-4 h-4 text-white" />
                        {skill}
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Designer CTA */}
            <motion.button
              onClick={() => scrollToSection('projects')}
              className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-6 lg:px-8 py-3 lg:py-4 text-sm lg:text-base font-medium hover:bg-white/30 transition-colors w-full lg:w-auto rounded-lg"
              animate={{
                scale: activeSection === 'designer' ? 1.05 : 1
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Design Work
            </motion.button>
          </div>
        </motion.div>

        {/* Coder Side */}
        <motion.div
          className={`flex items-center justify-center p-8 lg:p-16 transition-all duration-500`}
          onClick={() => handleMobileTouch('coder')}
        >
          <div className="max-w-md text-center lg:text-left space-y-6 lg:space-y-8">
            
            {/* Coder Icon */}
            <motion.div
              className="flex justify-center lg:justify-start"
              animate={{
                scale: activeSection === 'coder' ? 1.2 : 1,
                rotate: activeSection === 'coder' ? -5 : 0
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                <Terminal className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
              </div>
            </motion.div>

            {/* Coder Content */}
            <motion.div
              animate={{
                y: activeSection === 'coder' ? -10 : 0,
                opacity: activeSection === 'coder' ? 1 : 0.8
              }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-medium tracking-tight mb-3 lg:mb-4 text-white">
                Coder
              </h2>
              <p className="text-base lg:text-lg text-white/90 leading-relaxed mb-4 lg:mb-6">
                I build robust, scalable applications using modern technologies 
                and best practices to bring designs to life.
              </p>
              
              {/* Coder Skills */}
              <AnimatePresence>
                {activeSection === 'coder' && (
                  <motion.div
                    className="space-y-2 lg:space-y-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: 0.1 }}
                  >
                    {['React & JavaScript', 'Python & AI/ML', 'Node.js & APIs', 'Database Design'].map((skill, index) => (
                      <motion.div
                        key={skill}
                        className="flex items-center justify-center lg:justify-start gap-3 text-sm text-white/80"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                      >
                        <Code className="w-4 h-4 text-white" />
                        {skill}
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Coder CTA */}
            <motion.button
              onClick={() => scrollToSection('projects')}
              className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-6 lg:px-8 py-3 lg:py-4 text-sm lg:text-base font-medium hover:bg-white/30 transition-colors w-full lg:w-auto rounded-lg"
              animate={{
                scale: activeSection === 'coder' ? 1.05 : 1
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Code Projects
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Center Divider */}
      <motion.div
        className="absolute left-1/2 top-0 w-px h-full bg-white/30 transform -translate-x-1/2 hidden lg:block"
        animate={{
          scaleY: activeSection ? 0.8 : 1,
          opacity: activeSection ? 0.3 : 0.6
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Name and Title - Bottom Center */}
      <motion.div
        className="absolute bottom-32 left-1/2 transform -translate-x-1/2 text-center z-20"
        animate={{
          y: activeSection ? -20 : 0,
          opacity: activeSection ? 0.8 : 1
        }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl lg:text-3xl xl:text-4xl font-medium tracking-tight mb-2 text-white drop-shadow-lg">
          Yameena Abbas
        </h1>
        <p className="text-base lg:text-lg text-white/90 drop-shadow-md">
          {activeSection === 'designer' 
            ? 'UI/UX Designer' 
            : activeSection === 'coder' 
              ? 'Frontend Developer' 
              : 'Designer & Developer'
          }
        </p>
      </motion.div>

      {/* Social Links */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4 z-20"
        animate={{
          opacity: activeSection ? 0.7 : 1,
          y: activeSection ? 10 : 0
        }}
        transition={{ duration: 0.3 }}
      >
        {[
          { icon: Github, href: "https://github.com/yameenaabbas", label: "GitHub" },
          { icon: Linkedin, href: "https://www.linkedin.com/in/yameena-abbas-1a52b4306", label: "LinkedIn" },
          { icon: Code, href: "https://leetcode.com/yameena_abbas/", label: "LeetCode" },
          { icon: Mail, href: "mailto:yameenaabbas786@gmail.com", label: "Email" }
        ].map((social) => (
          <motion.a
            key={social.label}
            href={social.href}
            target={social.href.startsWith('mailto:') ? undefined : "_blank"}
            rel={social.href.startsWith('mailto:') ? undefined : "noopener noreferrer"}
            className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <social.icon size={16} />
          </motion.a>
        ))}
      </motion.div>

      {/* Mobile Instructions */}
      <motion.div
        className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center lg:hidden z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <p className="text-sm text-white/70 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full">
          Tap Designer or Coder to explore
        </p>
      </motion.div>

      {/* Desktop Instructions */}
      <motion.div
        className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center hidden lg:block z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <p className="text-sm text-white/70 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full">
          Move cursor to explore Designer & Coder
        </p>
      </motion.div>
    </section>
  );
}