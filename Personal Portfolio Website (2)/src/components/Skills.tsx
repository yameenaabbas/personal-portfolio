import { motion } from 'motion/react';
import { Code2 } from 'lucide-react';

// Import tech icons
import { 
  SiCplusplus, 
  SiCss3, 
  SiPython, 
  SiHtml5, 
  SiJavascript, 
  SiReact, 
  SiThreedotjs, 
  SiTailwindcss, 
  SiFlask, 
  SiBootstrap, 
  SiFigma, 
  SiGithub, 
  SiGit, 
  SiTableau 
} from "react-icons/si";

// Additional icons from different packages
import { FaJava } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";

export function Skills() {
  const skillCategories = [
    {
      title: 'LANGUAGES',
      skills: [
        { name: 'Java', icon: <FaJava className="text-5xl text-red-500" />, color: '#f89820' },
        { name: 'C++', icon: <SiCplusplus className="text-5xl text-blue-600" />, color: '#00599C' },
        { name: 'CSS', icon: <SiCss3 className="text-5xl text-blue-500" />, color: '#1572B6' },
        { name: 'Python', icon: <SiPython className="text-5xl text-yellow-400" />, color: '#3776AB' },
        { name: 'HTML', icon: <SiHtml5 className="text-5xl text-orange-500" />, color: '#E34F26' },
        { name: 'JavaScript', icon: <SiJavascript className="text-5xl text-yellow-400" />, color: '#F7DF1E' },
      ]
    },
    {
      title: 'FRAMEWORKS & LIBRARIES',
      skills: [
        { name: 'React.js', icon: <SiReact className="text-5xl text-cyan-400" />, color: '#61DAFB' },
        { name: 'Three.js', icon: <SiThreedotjs className="text-5xl text-gray-800" />, color: '#000000' },
        { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-5xl text-cyan-500" />, color: '#06B6D4' },
        { name: 'Flask', icon: <SiFlask className="text-5xl text-gray-800" />, color: '#000000' },
        { name: 'Bootstrap', icon: <SiBootstrap className="text-5xl text-purple-600" />, color: '#7952B3' },
      ]
    },
    {
      title: 'TOOLS',
      skills: [
        { name: 'VS Code', icon: <VscCode className="text-5xl text-blue-500" />, color: '#007ACC' },
        { name: 'Figma', icon: <SiFigma className="text-5xl text-pink-500" />, color: '#F24E1E' },
        { name: 'GitHub', icon: <SiGithub className="text-5xl text-gray-800" />, color: '#181717' },
        { name: 'Git', icon: <SiGit className="text-5xl text-orange-600" />, color: '#F05032' },
        { name: 'Tableau', icon: <SiTableau className="text-5xl text-blue-700" />, color: '#E97627' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-section-background">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-stone-100 text-stone-600 rounded-full text-sm font-medium mb-6 shadow-sm border border-stone-200"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Code2 className="w-4 h-4" />
              </motion.div>
              Technical Skills
            </motion.div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-600">
              My Technical Arsenal
            </h2>
            <motion.p 
              className="text-lg text-gray-500 max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              From frontend frameworks to backend solutions, these are the technologies I leverage to build robust, scalable, and user-friendly applications
            </motion.p>
          </motion.div>

          {/* Skills Categories */}
          <div className="space-y-20">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
              >
                {/* Category Title */}
                <motion.h3
                  className="text-2xl md:text-3xl font-bold mb-12 text-gray-600 tracking-wider"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: categoryIndex * 0.1 + 0.2, duration: 0.5 }}
                >
                  {category.title}
                </motion.h3>

                {/* Skills Grid */}
                <div className="flex flex-wrap justify-center gap-12 md:gap-16 lg:gap-20">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      className="flex flex-col items-center group cursor-pointer"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        delay: categoryIndex * 0.1 + skillIndex * 0.05, 
                        duration: 0.4 
                      }}
                      whileHover={{ 
                        scale: 1.2, 
                        y: -10,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {/* Skill Icon */}
                      <motion.div
                        className="mb-6 filter drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-300"
                        whileHover={{ 
                          filter: `drop-shadow(0 0 20px ${skill.color}40)`,
                          transition: { duration: 0.2 }
                        }}
                      >
                        {skill.icon}
                      </motion.div>

                      {/* Skill Name */}
                      <motion.span
                        className="text-lg md:text-xl font-medium text-gray-700 group-hover:text-orange-600 transition-colors duration-300"
                        whileHover={{ 
                          scale: 1.1,
                          transition: { duration: 0.2 }
                        }}
                      >
                        {skill.name}
                      </motion.span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}